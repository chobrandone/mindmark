"use client";

import { useEffect, useRef } from "react";
import { geoContains, geoDistance, geoInterpolate, geoOrthographic, geoPath, type GeoPermissibleObjects } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import landTopo from "world-atlas/land-110m.json";

export type GlobeNode = { name: string; coords: [number, number] };

export const globeNodes: GlobeNode[] = [
  { name: "United States", coords: [-77.04, 38.9] },
  { name: "Toronto", coords: [-79.38, 43.65] },
  { name: "São Paulo", coords: [-46.63, -23.55] },
  { name: "Paris", coords: [2.35, 48.86] },
  { name: "London", coords: [-0.13, 51.51] },
  { name: "Brussels", coords: [4.35, 50.85] },
  { name: "Douala, Cameroon", coords: [9.7, 4.05] },
  { name: "Yaoundé, Cameroon", coords: [11.5, 3.87] },
  { name: "Lagos", coords: [3.38, 6.52] },
  { name: "Nairobi", coords: [36.82, -1.29] },
  { name: "Johannesburg", coords: [28.05, -26.2] },
];

const links: [number, number][] = [
  [0, 6], [0, 3], [0, 2], [1, 4], [3, 6], [5, 7], [6, 8], [6, 9], [3, 10], [2, 8], [4, 0], [9, 3],
];

let dotsCache: [number, number][] | null = null;
function landDots(): [number, number][] {
  if (dotsCache) return dotsCache;
  const topo = landTopo as unknown as Topology<{ land: GeometryCollection }>;
  const land = feature(topo, topo.objects.land) as unknown as GeoPermissibleObjects;
  const dots: [number, number][] = [];
  const step = 2.2;
  for (let lat = -56; lat <= 78; lat += step) {
    const lonStep = step / Math.max(Math.cos((lat * Math.PI) / 180), 0.25);
    for (let lon = -180; lon < 180; lon += lonStep) {
      if (geoContains(land, [lon, lat])) dots.push([lon, lat]);
    }
  }
  dotsCache = dots;
  return dots;
}

/** Dotted orthographic globe with animated green connection arcs. `focus` rotates the globe toward a [lon, lat]. */
export function Globe({ focus, className, label }: { focus?: [number, number]; className?: string; label: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const focusRef = useRef<[number, number]>(focus ?? [-25, 18]);
  focusRef.current = focus ?? [-25, 18];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let dots: [number, number][] = [];
    let raf = 0;
    let visible = true;
    let size = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const projection = geoOrthographic().clipAngle(90).precision(0.5);
    const path = geoPath(projection, ctx);
    const rot: [number, number] = [-focusRef.current[0], -focusRef.current[1]];
    let t = 0;

    const resize = () => {
      size = canvas.clientWidth;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      projection.translate([size / 2, size / 2]).scale(size / 2 - 6);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: "100px" });
    io.observe(canvas);

    // Compute dots after first paint to keep the main thread responsive.
    const idle = (window.requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 50))) as (cb: () => void) => number;
    idle(() => { dots = landDots(); });

    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!visible || !size) return;
      t += reduce ? 0 : 1;

      // Ease toward the focus point with a gentle drift.
      const target = focusRef.current;
      const drift = reduce ? 0 : Math.sin(t / 240) * 8;
      rot[0] += (-(target[0] + drift) - rot[0]) * 0.035;
      rot[1] += (-target[1] * 0.6 - rot[1]) * 0.035;
      projection.rotate([rot[0], rot[1], 0]);
      const center: [number, number] = [-rot[0], -rot[1]];

      ctx.clearRect(0, 0, size, size);

      // Sphere glow + body
      const r = size / 2 - 6;
      const g = ctx.createRadialGradient(size * 0.38, size * 0.32, r * 0.1, size / 2, size / 2, r);
      g.addColorStop(0, "rgba(27,125,75,0.55)");
      g.addColorStop(1, "rgba(7,42,26,0.9)");
      ctx.beginPath(); ctx.arc(size / 2, size / 2, r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
      ctx.lineWidth = 1; ctx.strokeStyle = "rgba(110,231,183,0.25)"; ctx.stroke();

      // Land dots
      ctx.fillStyle = "rgba(167,243,208,0.55)";
      const dr = Math.max(size / 520, 0.9);
      for (const d of dots) {
        if (geoDistance(d, center) > 1.52) continue;
        const p = projection(d);
        if (!p) continue;
        ctx.beginPath(); ctx.arc(p[0], p[1], dr, 0, Math.PI * 2); ctx.fill();
      }

      // Arcs (great circles lifted slightly) with travelling highlight
      links.forEach(([a, b], i) => {
        const A = globeNodes[a].coords, B = globeNodes[b].coords;
        const interp = geoInterpolate(A, B);
        const coords: [number, number][] = [];
        for (let k = 0; k <= 40; k++) coords.push(interp(k / 40));
        ctx.beginPath();
        path({ type: "LineString", coordinates: coords });
        ctx.strokeStyle = "rgba(52,211,153,0.35)"; ctx.lineWidth = 1.2; ctx.stroke();

        const phase = ((t / 140 + i * 0.17) % 1);
        const seg: [number, number][] = [];
        for (let k = 0; k <= 8; k++) seg.push(interp(Math.min(phase + k * 0.012, 1)));
        ctx.beginPath();
        path({ type: "LineString", coordinates: seg });
        ctx.strokeStyle = "rgba(110,231,183,0.95)"; ctx.lineWidth = 2.2; ctx.stroke();
      });

      // Nodes
      globeNodes.forEach((n, i) => {
        if (geoDistance(n.coords, center) > 1.5) return;
        const p = projection(n.coords);
        if (!p) return;
        const pulse = (Math.sin(t / 22 + i) + 1) / 2;
        ctx.beginPath(); ctx.arc(p[0], p[1], 4 + pulse * 7, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(16,185,129,${0.25 - pulse * 0.2})`; ctx.fill();
        ctx.beginPath(); ctx.arc(p[0], p[1], 3.2, 0, Math.PI * 2);
        ctx.fillStyle = "#34d399"; ctx.fill();
        ctx.lineWidth = 1.5; ctx.strokeStyle = "#04170e"; ctx.stroke();
      });
    };
    draw();

    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  return <canvas ref={canvasRef} className={className} style={{ width: "100%", aspectRatio: "1 / 1" }} role="img" aria-label={label} />;
}
