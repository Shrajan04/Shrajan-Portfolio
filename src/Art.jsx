import { loadPortrait } from "./portraitData";
import React, { useEffect, useRef } from "react";
function field(canvas, mobile) {
  const ctx = canvas.getContext("2d");
  const size = (canvas.width = canvas.height = mobile ? 720 : 1200);
  const scale = size / 2.6;
  ctx.setTransform(scale, 0, 0, scale, size / 2, size / 2);
  let seed = 95;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  for (let i = 0; i < (mobile ? 900 : 2300); i++) {
    ctx.fillStyle = "rgba(255,67,89," + random() * 0.92 + ")";
    const s = 0.002 + random() ** 3 * 0.006;
    ctx.fillRect(random() * 2.6 - 1.3, random() * 2.6 - 1.3, s, s);
  }
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.lineWidth = 0.0025;
    ctx.strokeStyle = "#d94a6260";
    ctx.setLineDash(i % 2 ? [0.005, 0.02] : []);
    ctx.ellipse(
      0,
      0,
      1.06 + i * 0.015,
      0.69 + i * 0.055,
      -0.7 + i * 0.29,
      i * 0.9,
      i * 0.9 + 4.3,
    );
    ctx.stroke();
  }
}
// Six bytes per sample: x and y in sixteenths, estimated depth and brightness.
function portrait(canvas, buffer, mobile, assembled) {
  const data = new DataView(buffer);
  const ctx = canvas.getContext("2d");
  const size = (canvas.width = canvas.height = mobile ? 640 : 1024);
  const scale = size / 640;
  const count = Math.floor(buffer.byteLength / (mobile ? 12 : 6));
  const points = new Float32Array(count * 9);
  const pixels = ctx.createImageData(size, size);
  const rgba = new Uint32Array(pixels.data.buffer);
  const power = new Float32Array(size * size);
  const colors = new Uint32Array(1024);
  for (let i = 0; i < colors.length; i++) {
    const t = i / 255;
    const red = Math.min(255, 46 + t * 247),
      green = Math.min(234, 6 + t * t * 109);
    const blue = Math.min(221, 24 + t * t * 84);
    colors[i] =
      (Math.min(255, Math.round(700 * t)) << 24) |
      (blue << 16) |
      (green << 8) |
      red;
  }
  for (let i = 0; i < count; i++) {
    const k = i * 6;
    points.set(
      [
        data.getUint16(k, true) / 16 - 320,
        data.getUint16(k + 2, true) / 16 - 320,
        data.getUint8(k + 4) - 60,
        data.getUint8(k + 5),
        Math.random() * 2 - 1,
        Math.random() * 2 - 1,
        Math.random(),
        0,
        0,
      ],
      i * 9,
    );
  }
  return (time, pointer, still) => {
    power.fill(0);
    const angle = still
      ? 0
      : Math.sin(time * 0.00078) * 0.068 + pointer.turn * 0.045;
    const cos = Math.cos(angle),
      sin = Math.sin(angle);
    const bob = still ? 0 : Math.sin(time * 0.0013) * 4;
    const intro = still || assembled ? 1 : Math.min(1, time / 1800);
    for (let k = 0; k < points.length; k += 9) {
      const seed = points[k + 6],
        y = points[k + 1];
      const turnWeight = Math.min(1, Math.max(0.08, (217 - y) / 96));
      const remaining = intro < 1 ? Math.max(0, 1 - intro * (1.5 - 0.5 * seed)) : 0;
      const spread = remaining * remaining * remaining;
      let x0 =
        320 +
        points[k] * (1 + (cos - 1) * turnWeight) +
        points[k + 2] * sin * turnWeight +
        points[k + 4] * spread * 510;
      let y0 = 320 + y + bob + points[k + 5] * spread * 520;
      let tx = 0,
        ty = 0;
      if (pointer.active && !still) {
        const dx = x0 - pointer.x,
          dy = y0 - pointer.y,
          squared = dx * dx + dy * dy;
        if (squared < 76 * 76) {
          const dist = Math.sqrt(squared);
          const force = ((76 - dist) * (0.86 + seed * 1.55)) / (dist || 1);
          tx = dx * force + points[k + 4] * force * 3;
          ty = dy * force + points[k + 5] * force * 3;
        }
      }
      const ease = still ? 1 : tx || ty ? 0.32 : 0.135;
      points[k + 7] += (tx - points[k + 7]) * ease;
      points[k + 8] += (ty - points[k + 8]) * ease;
      const X = (x0 + points[k + 7]) * scale,
        Y = (y0 + points[k + 8]) * scale;
      if (X < 0 || Y < 0 || X >= size - 2 || Y >= size - 2) continue;
      const ix = X | 0,
        iy = Y | 0,
        pos = ix + iy * size;
      const v = points[k + 3] * (mobile ? 2.35 : 3.05) * (1 - 0.64 * spread);
      const u = X - ix,
        w = Y - iy;
      power[pos] += v * (1 - u) * (1 - w);
      power[pos + 1] += v * u * (1 - w);
      power[pos + size] += v * (1 - u) * w;
      power[pos + size + 1] += v * u * w;
    }
    // Blend nearby samples to preserve facial shading between the bright points.
    for (let i = size + 1; i < power.length - size - 1; i++) {
      const sides =
        power[i - 1] + power[i + 1] + power[i - size] + power[i + size];
      const corners =
        power[i - size - 1] +
        power[i - size + 1] +
        power[i + size - 1] +
        power[i + size + 1];
      const intensity = power[i] * 0.38 + sides * 0.105 + corners * 0.05;
      rgba[i] = colors[Math.min(1023, intensity | 0)];
    }
    ctx.putImageData(pixels, 0, 0);
  };
}

export default function Art({ opening }) {
  const holder = useRef(null);
  const intro = useRef(opening);
  useEffect(() => {
    intro.current = opening;
  }, [opening]);
  useEffect(() => {
    const el = holder.current;
    const mobile = matchMedia("(max-width: 800px)"),
      reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { active: false, x: 0, y: 0, turn: 0 };
    let draw,
      frame,
      start,
      last = 0,
      visible = true,
      buffer,
      target = 0;
    const controller = new AbortController();
    function tick(now) {
      if (intro.current) {
        frame = requestAnimationFrame(tick);
        return;
      }
      if (now - last >= 30) {
        // Start from the pose already visible under the fading intro.
        start ??= now;
        pointer.turn += (target - pointer.turn) * 0.08;
        draw(now - start, pointer, false);
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }
    function play() {
      cancelAnimationFrame(frame);
      if (!draw || !visible) return;
      if (reduce.matches) draw(0, pointer, true);
      else frame = requestAnimationFrame(tick);
    }
    function setup() {
      field(el.firstChild, mobile.matches);
      if (buffer) {
        draw = portrait(el.lastChild, buffer, mobile.matches, opening);
        if (intro.current) draw(0, pointer, true);
      }
      play();
    }
    function move(e) {
      const rect = el.getBoundingClientRect();
      pointer.x = (640 * (e.clientX - rect.left)) / rect.width;
      pointer.y = (640 * (e.clientY - rect.top)) / rect.height;
      pointer.active = true;
      target = pointer.x / 320 - 1;
    }
    function reset() {
      pointer.active = false;
      target = 0;
    }
    function release(e) {
      if (e.pointerType !== "mouse") reset();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) reset();
      play();
    });
    observer.observe(el);
    const options = { signal: controller.signal };
    el.addEventListener("pointermove", move, options);
    el.addEventListener("pointerdown", move, options);
    el.addEventListener("pointerleave", reset, options);
    el.addEventListener("pointercancel", reset, options);
    el.addEventListener("pointerup", release, options);
    mobile.addEventListener("change", setup, options);
    reduce.addEventListener("change", play, options);
    loadPortrait()
      .then((bytes) => {
        if (!controller.signal.aborted) {
          buffer = bytes;
          setup();
        }
      })
      .catch((error) => {
        if (!controller.signal.aborted) console.error(error);
      });
    return () => {
      controller.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div
      className="art"
      role="img"
      aria-label="Particle portrait of Shrajan"
      ref={holder}
    >
      <canvas />
      <canvas />
    </div>
  );
}
