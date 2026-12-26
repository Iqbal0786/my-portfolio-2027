"use client";

import { animate } from "motion/mini";
import { useEffect, useRef } from "react";
import styles from "./About.module.css";

export default function Arches() {
  const rings = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!rings.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ripple = animate(
      Array.from(rings.current.children),
      { transform: ["scale(.88)", "scale(1)"] },
      { duration: 0.85, delay: (index) => index * 0.055, ease: [0.16, 1, 0.3, 1] }
    );
    return () => ripple.cancel();
  }, []);

  return (
    <div className={styles.rings} ref={rings} aria-hidden="true">
      {[0, 13, 24, 34, 42, 49, 56, 64].map((inset, index) => (
        <span key={inset} style={{ inset: (3 + index * 11.7) / 5.12 + "% " + inset / 4.9 + "% 0" }} />
      ))}
    </div>
  );
}
