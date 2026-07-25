"use client";

import { cn } from "@/lib/utils";
import { useEffect, useId, useRef } from "react";

type Props = {
  /** Fades the glass in and out; the filter stays mounted so it is ready. */
  visible: boolean;
  /** Corner radius in px, must match the parent's rounded corners. */
  radius: number;
  /** Width in px of the edge band that refracts the backdrop. */
  bezel?: number;
  /** Peak sampling offset in px at the very edge. */
  strength?: number;
  className?: string;
};

/**
 * Builds a displacement map for a rounded rectangle: neutral grey inside,
 * and along the edge a vector pointing inward that fades out smoothly. That
 * is what makes content behind the edge look pulled in, like a thick lens.
 * R/G encode x/y with 128 as "no displacement".
 */
function buildMap(w: number, h: number, r: number, bezel: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const img = ctx.createImageData(w, h);
  const hx = w / 2 - r;
  const hy = h / 2 - r;

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const px = x + 0.5 - w / 2;
      const py = y + 0.5 - h / 2;
      const qx = Math.abs(px) - hx;
      const qy = Math.abs(py) - hy;

      // Signed distance to the rounded rect and its outward normal.
      const outside = Math.hypot(Math.max(qx, 0), Math.max(qy, 0));
      const sd = outside + Math.min(Math.max(qx, qy), 0) - r;
      let nx = 0;
      let ny = 0;
      if (qx > 0 && qy > 0) {
        nx = (qx / outside) * Math.sign(px);
        ny = (qy / outside) * Math.sign(py);
      } else if (qx > qy) {
        nx = Math.sign(px);
      } else {
        ny = Math.sign(py);
      }

      const t = Math.min(Math.max(-sd / bezel, 0), 1);
      const mag = (1 - t) * (1 - t);

      const i = (y * w + x) * 4;
      img.data[i] = 128 - nx * mag * 127;
      img.data[i + 1] = 128 - ny * mag * 127;
      img.data[i + 2] = 128;
      img.data[i + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL();
}

export function LiquidGlass({
  visible,
  radius,
  bezel = 16,
  strength = 22,
  className,
}: Props) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const layerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<SVGFEImageElement>(null);
  const filterRef = useRef<SVGFilterElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    const image = imageRef.current;
    const filter = filterRef.current;
    if (!layer || !image || !filter) return;

    // `url()` inside backdrop-filter is only implemented by Chromium. Elsewhere
    // the plain blur from the class list stays in place as the fallback.
    if (!/Chrome|Chromium|Edg\//.test(navigator.userAgent)) return;

    const update = () => {
      const { width, height } = layer.getBoundingClientRect();
      const w = Math.round(width);
      const h = Math.round(height);
      if (!w || !h) return;

      const href = buildMap(w, h, Math.min(radius, h / 2), bezel);
      if (!href) return;

      filter.setAttribute("width", String(w));
      filter.setAttribute("height", String(h));
      image.setAttribute("width", String(w));
      image.setAttribute("height", String(h));
      image.setAttribute("href", href);
      layer.style.backdropFilter = `url(#${id}) blur(2px) saturate(1.5)`;
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(layer);
    return () => observer.disconnect();
  }, [id, radius, bezel]);

  return (
    <>
      <div
        ref={layerRef}
        aria-hidden
        style={{ borderRadius: radius }}
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 transition-opacity duration-500",
          "backdrop-blur-xl backdrop-saturate-150",
          // Tint follows the theme.
          "bg-[color-mix(in_srgb,var(--bg)_40%,transparent)] dark:bg-black/45",
          "shadow-[0_10px_30px_-12px_rgb(0_0_0/0.35)]",
          visible ? "opacity-100" : "opacity-0",
          className,
        )}
      />
      <svg
        aria-hidden
        width="0"
        height="0"
        className="pointer-events-none absolute"
      >
        <filter
          ref={filterRef}
          id={id}
          filterUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="1"
          height="1"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            ref={imageRef}
            x="0"
            y="0"
            width="1"
            height="1"
            preserveAspectRatio="none"
            result="map"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="map"
            scale={strength * 2}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
    </>
  );
}
