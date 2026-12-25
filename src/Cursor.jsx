import React, { useEffect, useRef } from "react";
import "./cursor.css";

const controls = "a[href],button,summary,[role=button]";
const native = "input,textarea,select,[contenteditable=true],iframe";

export default function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    const cursor = ref.current;
    const root = document.documentElement;
    const mode = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) and (forced-colors: none)");
    const sparks = cursor.querySelectorAll("i");
    let last, index = 0;
    function hide() {
      root.classList.remove("custom-pointer");
      last = null;
    }
    function spark(x, y, angle, distance) {
      const dot = sparks[index++ % sparks.length];
      dot.getAnimations().forEach(animation => animation.cancel());
      const start = `translate3d(${x}px,${y}px,0) rotate(${angle}rad)`;
      dot.animate([
        { transform: start, opacity: 1 },
        { transform: start + ` translateX(${distance}px) scale(0)`, opacity: 0 },
      ], { duration: 320, easing: "ease-out" });
    }
    function move(e) {
      if (!mode.matches || e.pointerType !== "mouse" || e.target.closest(native)) return hide();
      const { clientX: x, clientY: y } = e;
      cursor.firstElementChild.style.transform = `translate3d(${x}px,${y}px,0)`;
      cursor.classList.toggle("locked", !!e.target.closest(controls));
      if (!last) {
        root.classList.add("custom-pointer");
        last = { x, y };
      } else if (Math.hypot(x - last.x, y - last.y) > 8) {
        spark(last.x, last.y, Math.random() * Math.PI * 2, 12);
        last = { x, y };
      }
    }
    function burst(e) {
      move(e);
      if (!last || e.button !== 0) return;
      for (let i = 0; i < 10; i++)
        spark(e.clientX, e.clientY, i * Math.PI / 5, 32 + (i % 2) * 14);
    }
    const events = new AbortController();
    const options = { signal: events.signal, passive: true };
    document.addEventListener("pointermove", move, options);
    document.addEventListener("pointerdown", burst, options);
    document.addEventListener("pointerleave", hide, options);
    document.addEventListener("pointercancel", hide, options);
    window.addEventListener("blur", hide, options);
    mode.addEventListener("change", hide, options);
    return () => {
      events.abort();
      hide();
    };
  }, []);
  return (
    <div className="ember-pointer" ref={ref} aria-hidden="true">
      <div className="ember-core" />
      {Array.from({ length: 24 }, (_, i) => <i key={i} />)}
    </div>
  );
}
