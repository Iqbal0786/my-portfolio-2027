"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Header.module.css";

export default function StickyHeader({ children }: { children: ReactNode }) {
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = header.current;
    if (!element) return;

    function update() {
      element?.toggleAttribute("data-scrolled", window.scrollY > 0);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <header ref={header} className={styles.header}>{children}</header>;
}
