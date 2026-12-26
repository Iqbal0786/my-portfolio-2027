"use client";

import { useEffect } from "react";

function trackExperience() {
  const entries = Array.from(document.querySelectorAll<HTMLElement>("#experience li"));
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
      const length = dots[index + 1] - dots[index];
      const next = distance < 0 ? -1 : length > 0 ? Math.min(1, distance / length) : 1;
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
}

export default function ScrollReveals() {
  useEffect(() => {
    const stopTracking = trackExperience();
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (!target.matches(":focus-within")) {
          target.setAttribute("data-reveal", "entered");
        }
      }
    });

    for (const element of document.querySelectorAll("[data-reveal]")) {
      if (element.getBoundingClientRect().top >= window.innerHeight) {
        observer.observe(element);
      }
    }
    function showFocusedContent(event: FocusEvent) {
      if (event.target instanceof Element) {
        event.target.closest("[data-reveal]")?.setAttribute("data-reveal", "visible");
      }
    }

    document.addEventListener("focusin", showFocusedContent);
    return () => {
      stopTracking();
      observer.disconnect();
      document.removeEventListener("focusin", showFocusedContent);
    };
  }, []);

  return null;
}
