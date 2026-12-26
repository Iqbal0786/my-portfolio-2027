"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Experience.module.css";

export default function Timeline({ children }: { children: ReactNode }) {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (!list.current) return;
    const entries = Array.from(list.current.querySelectorAll("li"));
    const progress = entries.map(() => -Infinity);
    let frame = 0;

    function update() {
      frame = 0;
      const trigger = window.innerHeight * 0.65;
      const dots = entries.map(entry => {
        const bounds = entry.getBoundingClientRect();
        return bounds.top + parseFloat(getComputedStyle(entry).fontSize) * 0.7;
      });
      entries.forEach((entry, index) => {
        const distance = trigger - dots[index];
        const length = index === dots.length - 1 ? 0 : dots[index + 1] - dots[index];
        let next = 1;
        if (distance < 0) next = -1;
        else if (length > 0) next = Math.min(1, distance / length);
        if (next <= progress[index]) return;
        progress[index] = next;
        entry.dataset.progress = next < 0 ? "pending" : "active";
        entry.style.setProperty("--progress", `${Math.max(0, next) * 100}%`);
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    const resize = new ResizeObserver(schedule);
    entries.forEach(entry => resize.observe(entry));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return <ol ref={list} className={styles.timeline}>{children}</ol>;
}
