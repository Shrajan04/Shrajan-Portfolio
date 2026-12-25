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
  const size = mobile ? 640 : 1024;
  // Filter the particle texture once at display resolution before it moves.
  const source = document.createElement("canvas");
  source.width = source.height = size;
  const raster = source.getContext("2d");
  function present() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  }
  function resize() {
    const width = Math.round(canvas.getBoundingClientRect().width * window.devicePixelRatio);
    const target = Math.max(1, Math.min(width, size * 2));
    if (canvas.width === target && canvas.height === target) return;
    canvas.width = canvas.height = target;
    ctx.imageSmoothingQuality = "high";
    present();
  }
  resize();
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
  let settled = false;
  function draw(time, pointer, still) {
    const intro = still || assembled ? 1 : Math.min(1, time / 1800);
    const scattering = pointer.active && !still;
    // Follow the independently animated canvas even when the mouse is stationary.
    const rect = scattering && canvas.getBoundingClientRect();
    const pointerY = scattering ? (640 * (pointer.y - rect.top)) / rect.height : 0;
    if (settled && intro === 1 && !scattering) return;
    settled = intro === 1 && !scattering;
    power.fill(0);
    for (let k = 0; k < points.length; k += 9) {
      const seed = points[k + 6],
        y = points[k + 1];
      const remaining = intro < 1 ? Math.max(0, 1 - intro * (1.5 - 0.5 * seed)) : 0;
      const spread = remaining * remaining * remaining;
      const x0 = 320 + points[k] + points[k + 4] * spread * 510;
      const y0 = 320 + y + points[k + 5] * spread * 520;
      let tx = 0,
        ty = 0;
      if (scattering) {
        const dx = x0 - pointer.x,
          dy = y0 - pointerY,
          squared = dx * dx + dy * dy;
        if (squared < 76 * 76) {
          const dist = Math.sqrt(squared);
          const force = ((76 - dist) * (0.86 + seed * 1.55)) / Math.max(dist, 3);
          tx = dx * force + points[k + 4] * force * 3;
          ty = dy * force + points[k + 5] * force * 3;
        }
      }
      const ease = still ? 1 : tx || ty ? 0.32 : 0.135;
      points[k + 7] += (tx - points[k + 7]) * ease;
      points[k + 8] += (ty - points[k + 8]) * ease;
      if (!scattering) {
        if (Math.abs(points[k + 7]) + Math.abs(points[k + 8]) < 0.01)
          points[k + 7] = points[k + 8] = 0;
        else settled = false;
      }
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
      if (i % size === 0 || i % size === size - 1) continue;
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
    raster.putImageData(pixels, 0, 0);
    present();
  }
  draw.resize = resize;
  return draw;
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
    const pointer = { active: false, x: 0, y: 0 };
    let draw,
      frame,
      start,
      last = 0,
      visible = true,
      buffer;
    const controller = new AbortController();
    function tick(now) {
      if (intro.current) {
        frame = requestAnimationFrame(tick);
        return;
      }
      if (now - last >= 30) {
        // Start from the pose already visible under the fading intro.
        start ??= now;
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
      pointer.y = e.clientY;
      pointer.active = true;
    }
    function reset() {
      pointer.active = false;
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
    window.addEventListener("resize", () => draw?.resize(), options);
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
      <canvas className={opening ? undefined : "portrait-float"} />
    </div>
  );
}
