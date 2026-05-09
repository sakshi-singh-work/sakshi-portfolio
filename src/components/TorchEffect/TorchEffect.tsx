import { useEffect, useRef, useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import styles from "./TorchEffect.module.scss";

function spotlightSupported() {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Cursor-following spotlight (mousemove), similar in spirit to
 * https://brittanychiang.com/ — soft radial glow that tracks the pointer.
 */
export function TorchEffect() {
  const { theme } = useTheme();
  const layerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const pending = useRef({ x: 0, y: 0 });
  const scheduled = useRef(false);

  const [enabled] = useState(spotlightSupported);

  useEffect(() => {
    if (!enabled) return;

    const layer = layerRef.current;
    if (!layer) return;

    const flush = () => {
      scheduled.current = false;
      layer.style.setProperty("--spotlight-x", `${pending.current.x}px`);
      layer.style.setProperty("--spotlight-y", `${pending.current.y}px`);
    };

    const onMove = (e: PointerEvent) => {
      pending.current = { x: e.clientX, y: e.clientY };
      if (scheduled.current) return;
      scheduled.current = true;
      rafRef.current = requestAnimationFrame(flush);
    };

    pending.current = {
      x: window.innerWidth / 2,
      y: window.innerHeight * 0.35,
    };
    flush();

    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      scheduled.current = false;
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={layerRef}
      className={`${styles.spotlight} ${theme === "light" ? styles.light : styles.dark}`}
      aria-hidden
    />
  );
}
