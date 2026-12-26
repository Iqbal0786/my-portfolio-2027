"use client";

import { useEffect } from "react";

export default function ScrollReveals() {
  useEffect(() => {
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
      observer.disconnect();
      document.removeEventListener("focusin", showFocusedContent);
    };
  }, []);

  return null;
}
