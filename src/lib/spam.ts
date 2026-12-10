// Content scoring. A message scoring SPAM_THRESHOLD or more is kept in the admin Spam folder and triggers no email.
// Nothing is deleted automatically, so a real client caught by mistake can be recovered with "Not spam".
export const SPAM_THRESHOLD = 3;

const LINK = /(?:https?:\/\/|www\.)\S+/gi;
const LINK_IN_NAME = /https?:|www\.|\.(?:com|net|org|ru|xyz|top|info|biz|shop|online|site)\b|[<>[\]{}]/i;
const MARKUP = /<a\s|<script|<iframe|\[url[=\]]|\[link[=\]]/i;

// Typical unsolicited-pitch and scam wording. Deliberately narrow: marketing, SEO, investment and crypto
// can all be genuine topics for Mind Mark, so ordinary mentions of them are not penalised.
const PHRASES: [RegExp, number][] = [
  [/\b(?:viagra|cialis|porn|xxx|escorts?|sex\s?cam|online casino|slot gacor|judi|betting tips)\b/i, 3],
  [/\b(?:buy|cheap|quality|dofollow|high[- ]da)\s+(?:seo\s+)?back-?links?\b/i, 3],
  [/\b(?:guest|sponsored) post(?:s|ing)? on your (?:site|website|blog)\b/i, 3],
  [/\b(?:first|1st) page (?:of|on) google\b|\brank (?:your (?:site|website)|#?1)\b/i, 2],
  [/\b(?:double|triple) your (?:bitcoin|btc|crypto|money|investment)\b|\bguaranteed (?:profit|returns?)\b/i, 3],
  [/\b(?:million (?:visitors|emails|leads)|email (?:list|database) for sale|bulk email)\b/i, 2],
  [/\b(?:you have won|claim your prize|next of kin|unsecured loan|loan offer)\b/i, 3],
  [/\bcontact ?forms? (?:blast|submission|marketing)\b|\bmessage (?:sent )?through your contact form\b/i, 2],
];

const DISPOSABLE = new Set([
  "mailinator.com", "guerrillamail.com", "guerrillamail.net", "sharklasers.com", "10minutemail.com", "tempmail.com", "temp-mail.org",
  "yopmail.com", "throwawaymail.com", "trashmail.com", "getnada.com", "dispostable.com", "maildrop.cc", "fakeinbox.com", "mailnesia.com", "moakt.com",
]);

/** Random strings such as "XqKzRtPwLmVb" that bots type into every field. */
function looksRandom(s: string) {
  const word = s.trim();
  if (!/^[A-Za-z]{10,}$/.test(word)) return false;
  return (word.match(/[a-z][A-Z]/g) ?? []).length >= 3;
}

export function scoreMessage(m: { name: string; email: string; text: string; company?: string | null; honeypot?: string; duplicates?: number; flags?: string[] }) {
  let score = 0;
  const reasons: string[] = [];
  const add = (points: number, reason: string) => { score += points; reasons.push(reason); };

  if (m.honeypot) add(5, "filled the hidden trap field");
  if (m.flags?.length) add(5, m.flags.join(", "));
  if (LINK_IN_NAME.test(m.name)) add(4, "link or code in the name");
  if (m.company && /https?:|www\./i.test(m.company) && LINK_IN_NAME.test(m.name)) add(1, "link in the company");
  if (MARKUP.test(m.text)) add(4, "link code in the message");

  const links = (m.text.match(LINK) ?? []).length;
  if (links >= 3) add(3, `${links} links`);
  else if (links === 2) add(1, "2 links");

  for (const [re, points] of PHRASES) if (re.test(m.text) || re.test(m.name)) add(points, `typical spam wording: "${(m.text.match(re) ?? m.name.match(re))![0].slice(0, 40)}"`);

  if (looksRandom(m.name)) add(3, "random letters as the name");
  if (looksRandom(m.text)) add(3, "random letters as the message");
  if (DISPOSABLE.has(m.email.split("@")[1] ?? "")) add(2, "disposable email address");
  if ((m.duplicates ?? 0) >= 2) add(3, "same message sent repeatedly");

  return { isSpam: score >= SPAM_THRESHOLD, reason: reasons.join("; ").slice(0, 400) || null };
}
