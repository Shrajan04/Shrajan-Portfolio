import React, { useEffect, useRef } from "react";
import "./intro.css";
import logo from "./logo.svg?raw";
import { loadPortrait } from "./portraitData";

const duration = 5000;
const smooth = (x) => {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
};

export default function Intro({ finish, reveal }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const start = performance.now();
    const close = () => finish(false);
    const key = (e) => {
      if (e.key === "Escape") close();
    };
    const timer = setTimeout(close, duration);
    const revealTimer = setTimeout(() => reveal(true), duration - 720);
    window.addEventListener("keydown", key);
    motion.addEventListener("change", close);

    // Sample the filled logo so both diagonal gaps stay open.
    const mark = new DOMParser().parseFromString(logo, "image/svg+xml").querySelector("path");
    const path = new Path2D(mark.getAttribute("d"));
    const random = Math.random;
    const points = Array.from(
      { length: innerWidth < 700 ? 4600 : 9400 },
      (_, i) => {
        let x, y;
        do {
          x = random() * 200 - 100;
          y = random() * 200 - 100;
        } while (!ctx.isPointInPath(path, x + 130, y + 115));
        const angle = random() * Math.PI * 2;
        const radius = 0.08 + random() * 0.55;
        return {
          x: x / 6.5,
          y: y / 6.5,
          dx: Math.cos(angle) * radius,
          dy: Math.sin(angle) * radius,
          seed: random(),
          size: 0.65 + random() ** 3 * 1.65,
          index: i,
        };
      },
    );
    let width, height, unit, box, frame, cloud;
    loadPortrait()
      .then((bytes) => {
        if (bytes.byteLength >= points.length * 6) cloud = new DataView(bytes);
      })
      .catch(() => {}); // The scatter still clears if the portrait is unavailable.
    function resize() {
      const ratio = Math.min(devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      unit = Math.min(6, width / 78, height / 96);
      box = document.querySelector(".art").getBoundingClientRect();
    }
    resize();
    window.addEventListener("resize", resize);
    function draw(now) {
      const t = now - start;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = mark.getAttribute("fill");
      for (const p of points) {
        const gather = smooth((t - p.seed * 590) / 1170);
        const burst = smooth((t - 2800 - p.seed * 480) / 1000);
        const land = cloud ? smooth((t - 3320 - p.seed * 430) / 1120) : 0;
        const spread = (1 - gather + burst) * Math.max(width, height);
        let x = width * 0.5 + p.x * unit + p.dx * spread;
        let y = height * 0.45 + p.y * unit + p.dy * spread;
        if (land) {
          const k = p.index * 6;
          x +=
            (box.left + (cloud.getUint16(k, true) * box.width) / 10240 - x) *
            land;
          y +=
            (box.top +
              (cloud.getUint16(k + 2, true) * box.height) / 10240 -
              y) *
            land;
        }
        ctx.globalAlpha =
          (0.28 + 0.56 * p.seed) *
          (0.4 + 0.6 * gather) *
          (1 - smooth((t - 4330) / 640));
        ctx.fillRect(x, y, p.size, p.size);
      }
      if (t < duration) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => {
      clearTimeout(revealTimer);
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("keydown", key);
      motion.removeEventListener("change", close);
    };
  }, [finish, reveal]);
  return (
    <div className="opening" style={{ "--runtime": duration + "ms" }}>
      <canvas ref={ref} aria-hidden="true" />
      <strong>Portfolio</strong>
      <button onClick={() => finish(false)}>
        Skip intro <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
