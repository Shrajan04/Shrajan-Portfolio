import React, {
  Children,
  cloneElement,
  useEffect,
  useRef,
  useState,
} from "react";

function lengthOf(node) {
  if (typeof node === "string") return node.length;
  return Children.toArray(node.props.children).reduce(
    (sum, child) => sum + lengthOf(child),
    0,
  );
}

export default function Typewriter({
  children,
  speed,
  delay = 0,
  firstLine = false,
  paused = false,
}) {
  const container = useRef(null);
  const [count, setCount] = useState(0);
  const blocks = Children.toArray(children);
  const total = blocks.reduce((sum, block) => sum + lengthOf(block), 0);
  const lead = firstLine ? lengthOf(blocks[0]) : 0;

  useEffect(() => {
    if (paused) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) {
      setCount(total);
      return;
    }
    // The hero is already visible during the fade. Start immediately instead
    // of waiting for a new intersection event and a subsequent paint.
    if (firstLine) {
      const start = performance.now();
      const titleTime = lead * speed;
      let timer;
      function type() {
        const elapsed = performance.now() - start;
        const index = elapsed < titleTime
          ? Math.floor(elapsed / speed)
          : lead + Math.floor((elapsed - titleTime) / 22);
        setCount(Math.min(total, index + 1));
        if (index + 1 < total) {
          const due = index < lead
            ? (index + 1) * speed
            : titleTime + (index + 1 - lead) * 22;
          timer = setTimeout(type, Math.ceil(due - elapsed));
        }
      }
      type();
      return () => clearTimeout(timer);
    }
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now() + delay;
        function tick(now) {
          const elapsed = Math.max(0, now - start);
          const next = Math.floor(elapsed / speed);
          setCount(Math.min(total, next));
          if (next < total) frame = requestAnimationFrame(tick);
        }
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.1 },
    );
    observer.observe(container.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [delay, lead, speed, total, paused, firstLine]);

  // Keep the untyped suffix in the layout so lines never jump as words appear.
  let offset = 0;
  function reveal(node) {
    if (typeof node !== "string") {
      return cloneElement(node, {}, Children.map(node.props.children, reveal));
    }
    const visible = count - offset;
    offset += node.length;
    if (visible >= node.length) return node;
    return (
      <>
        {visible > 0 && node.slice(0, visible)}
        {visible >= 0 && <span className="typing-cursor" aria-hidden="true" />}
        <span className="type-pending">{node.slice(Math.max(0, visible))}</span>
      </>
    );
  }
  return (
    <div ref={container}>{count === total ? children : blocks.map(reveal)}</div>
  );
}
