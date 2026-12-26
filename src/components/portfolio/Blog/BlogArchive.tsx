"use client";

import { useState, type ReactNode } from "react";
import styles from "./Blog.module.css";

export default function BlogArchive({ children, hasOlderPosts }: {
  children: ReactNode;
  hasOlderPosts: boolean;
}) {
  const [showAll, setShowAll] = useState(false);

  return (
    <>
      <div className={styles.blogIntro} data-reveal>
        <span className={styles.blogLabel}>Blog</span>
        <h2>Notes on <em>engineering</em></h2>
        <div>
          <p>Technical notes on web development, software architecture and engineering practices.</p>
          {hasOlderPosts && (
            <button type="button" aria-expanded={showAll} aria-controls="older-posts"
              onClick={() => setShowAll(!showAll)}>
              {showAll ? "Show recent posts" : "View all posts"}
            </button>
          )}
        </div>
      </div>
      <div className={styles.blogGrid} data-expanded={showAll}>
        {children}
      </div>
    </>
  );
}
