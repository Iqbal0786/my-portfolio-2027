"use client";

import { useLayoutEffect, useRef } from "react";
import type { Skill } from "@/content/skills";
import SkillIcon from "./SkillIcon";
import styles from "./Skills.module.css";

// The same cubic curve drives the borders and the position of every label.
const curves = [
  [0.32, -1.94, 1.88, -0.18],
  [0.29, -1.76, 1.72, -0.24],
];

export default function Ribbon({ label, skills, index }: { label: string; skills: Skill[]; index: number }) {
  const track = useRef<HTMLDivElement>(null);
  const [a, b, c, d] = curves[index];
  const path = `M0 ${a * 100} C100 ${b * 100} 200 ${c * 100} 300 ${d * 100}`;

  useLayoutEffect(() => {
    const element = track.current!;
    const items = Array.from(element.querySelectorAll("li"));
    const middle = element.children[1] as HTMLElement;
    let bounds: { item: HTMLElement; start: number; end: number }[] = [];
    let width = 0;
    let amplitude = 0;
    let period = 0;
    let frame = 0;
    let lastTime = 0;
    let remainder = 0;
    let visible = false;
    let hovering = false;
    let touching = false;
    let lastOffset = 0;
    let resumeTimer = 0;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

    function curve(t: number) {
      const u = 1 - t;
      return a * u ** 3 + 3 * b * u ** 2 * t + 3 * c * u * t ** 2 + d * t ** 3;
    }

    function position() {
      const offset = element.scrollLeft;
      for (const bound of bounds) {
        const left = bound.start - offset;
        const right = bound.end - offset;
        if (right < -20 || left > width + 20) continue;
        // Fit the label to the visible arc, including when it crosses an edge.
        const start = Math.max(0, Math.min(width - 1, left));
        const end = Math.min(width, Math.max(start + 1, right));
        const y1 = curve(start / width) * amplitude;
        const y2 = curve(end / width) * amplitude;
        const angle = Math.atan2(y2 - y1, end - start);
        const center = (left + right) / 2;
        const y = (y1 + y2) / 2 + (center - (start + end) / 2) * Math.sin(angle);
        bound.item.style.transform = `translateY(${y}px) rotate(${angle}rad)`;
      }
    }

    function resize() {
      const progress = period ? (element.scrollLeft % period) / period : 0;
      width = element.clientWidth;
      amplitude = element.clientHeight * 0.3125;
      bounds = items.map(item => ({
        item,
        start: item.offsetLeft,
        end: item.offsetLeft + item.offsetWidth,
      }));
      period = middle.offsetLeft;
      element.scrollLeft = period * (1 + progress);
      lastOffset = element.scrollLeft;
      position();
    }

    function recenter() {
      if (element.scrollLeft < period / 2) element.scrollLeft += period;
      if (element.scrollLeft >= period * 1.5) element.scrollLeft -= period;
    }

    function animate(time: number) {
      const elapsed = Math.max(0, Math.min(time - lastTime, 50));
      lastTime = time;
      // Keep subpixel progress between frames because scrollLeft can round to integers.
      const distance = remainder + elapsed * 0.036;
      const pixels = Math.floor(distance);
      remainder = distance - pixels;
      if (pixels) {
        element.scrollLeft += pixels;
        recenter();
        lastOffset = element.scrollLeft;
        position();
      }
      frame = requestAnimationFrame(animate);
    }

    function updatePlayback() {
      const paused = !visible || hovering || touching || resumeTimer !== 0 ||
        reducedMotion.matches || element.matches(":focus-visible");
      if (paused) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else if (!frame) {
        lastTime = performance.now();
        frame = requestAnimationFrame(animate);
      }
    }

    function enter(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      hovering = true;
      updatePlayback();
    }

    function leave() {
      hovering = false;
      updatePlayback();
    }

    function touchStart() {
      touching = true;
      updatePlayback();
    }

    function touchEnd() {
      touching = false;
      updatePlayback();
    }

    function scroll() {
      if (element.scrollLeft === lastOffset) return;
      if (element.scrollLeft < width || element.scrollLeft > element.scrollWidth - 2 * width) {
        recenter();
      }
      lastOffset = element.scrollLeft;
      position();
      // Allow touch momentum and trackpad gestures to finish before resuming.
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        recenter();
        lastOffset = element.scrollLeft;
        position();
        resumeTimer = 0;
        updatePlayback();
      }, 180);
      updatePlayback();
    }

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePlayback();
    });
    visibility.observe(element);
    const listeners = new AbortController();
    const options = { signal: listeners.signal, passive: true };
    element.addEventListener("pointerenter", enter, options);
    element.addEventListener("pointerleave", leave, options);
    element.addEventListener("touchstart", touchStart, options);
    element.addEventListener("touchend", touchEnd, options);
    element.addEventListener("touchcancel", touchEnd, options);
    element.addEventListener("focus", updatePlayback, options);
    element.addEventListener("blur", updatePlayback, options);
    reducedMotion.addEventListener("change", updatePlayback, options);
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    observer.observe(middle);
    element.addEventListener("scroll", scroll);
    resize();
    return () => {
      observer.disconnect();
      visibility.disconnect();
      listeners.abort();
      element.removeEventListener("scroll", scroll);
      window.clearTimeout(resumeTimer);
      cancelAnimationFrame(frame);
    };
  }, [a, b, c, d]);

  function move(direction: number) {
    const element = track.current;
    if (!element) return;
    element.scrollBy({
      left: direction * element.clientWidth * .75,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <div className={styles.ribbon}>
      <svg viewBox="0 -160 300 320" preserveAspectRatio="none" aria-hidden="true">
        <path d={path} transform="translate(0 -97)" />
        <path d={path} transform="translate(0 97)" />
      </svg>
      <div ref={track} className={styles.track} tabIndex={0} role="group"
        aria-label={label}
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        {[0, 1, 2].map(copy => (
          <ul key={copy} className={styles.group} aria-hidden={copy !== 1}>
            {skills.map(([name, icon]) => (
              <li key={name}>
                <SkillIcon name={icon} />
                {name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
