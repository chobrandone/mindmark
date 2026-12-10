"use client";

import { useCallback, useRef, useState } from "react";
import Script from "next/script";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const MIN_FILL_MS = 3200; // just above the server's minimum

type Turnstile = {
  render: (el: HTMLElement, o: Record<string, unknown>) => string;
  reset: (id: string) => void;
  getResponse: (id: string) => string | undefined;
};
const turnstile = () => (window as unknown as { turnstile?: Turnstile }).turnstile;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Spam protection shared by every public form.
 *  - put `arm` on the form's onFocus: fetches the one-time token when the visitor starts typing
 *  - render `shield` inside the form: the Cloudflare Turnstile box (nothing unless it is configured)
 *  - send with `submit`
 */
export function useFormGuard() {
  const token = useRef<Promise<{ value: string; at: number } | null> | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const [armed, setArmed] = useState(false);

  const fetchToken = useCallback(() => {
    token.current = fetch("/api/form-token", { cache: "no-store" })
      .then(async (r) => (r.ok ? { value: (await r.json()).token as string, at: Date.now() } : null))
      .catch(() => null);
    return token.current;
  }, []);

  const arm = useCallback(() => {
    if (token.current) return;
    setArmed(true);
    fetchToken();
  }, [fetchToken]);

  const renderWidget = useCallback(() => {
    if (!SITE_KEY || !box.current || widget.current) return;
    widget.current = turnstile()?.render(box.current, { sitekey: SITE_KEY, appearance: "interaction-only" }) ?? null;
  }, []);

  const humanToken = useCallback(async () => {
    if (!SITE_KEY) return undefined;
    for (let i = 0; i < 40; i++) {
      const value = widget.current ? turnstile()?.getResponse(widget.current) : undefined;
      if (value) return value;
      await wait(250);
    }
    return undefined;
  }, []);

  const submit = useCallback(async (url: string, payload: Record<string, unknown>): Promise<Response | null> => {
    const send = async () => {
      const t = (await token.current) ?? (await fetchToken());
      if (!t) return null;
      // Browser autofill can complete a form in under a second; wait instead of failing a real person.
      await wait(Math.max(0, MIN_FILL_MS - (Date.now() - t.at)));
      return fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, formToken: t.value, turnstileToken: await humanToken() }),
      }).catch(() => null);
    };
    setArmed(true);
    let res = await send();
    // 403: the token expired (page left open) or was already used. Get a new one and retry once.
    if (res?.status === 403) {
      if (widget.current) turnstile()?.reset(widget.current);
      fetchToken();
      res = await send();
    }
    if (res && !res.ok) {
      if (widget.current) turnstile()?.reset(widget.current);
      if (res.status !== 422) token.current = null;
    }
    return res;
  }, [fetchToken, humanToken]);

  const shield = SITE_KEY && armed ? (
    <>
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={renderWidget} />
      <div ref={box} />
    </>
  ) : null;

  return { arm, submit, shield };
}
