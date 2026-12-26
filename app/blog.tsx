"use client";

import { useState } from "react";
import styles from "./page.module.css";

type Note = { topic: string; title: string; text: string };

export default function Blog({ notes }: { notes: Note[] }) {
  const [showAll, setShowAll] = useState(false);
  const [latest, ...recent] = notes.slice(0, 5);

  return (
    <>
      <div className={styles.blogIntro} data-reveal>
        <span className={styles.blogLabel}>Blog</span>
        <h2>Notes on <em>engineering</em></h2>
        <div>
          <p>Technical notes on web development, software architecture and engineering practices.</p>
          {notes.length > 5 && (
            <button type="button" aria-expanded={showAll} aria-controls="blog-posts"
              onClick={() => setShowAll(!showAll)}>
              {showAll ? "Show recent posts" : "View all posts"}
            </button>
          )}
        </div>
      </div>
      <div className={styles.blogGrid} id="blog-posts">
        <details className={styles.latestNote} data-reveal>
          <summary>
            <span className={styles.cover}>
              <img src="/webpatriot.webp" width="1254" height="627" loading="lazy" alt="" />
              <span>Latest</span>
            </span>
            <span className={styles.noteMeta}>
              <span className={styles.noteTopic}>{latest.topic}</span>
              <span>1 min read</span>
            </span>
            <span className={styles.noteTitle}>{latest.title}</span>
            <span className={styles.excerpt}>How Redis caching and Gzip reduced API latency and response size.</span>
            <span className={styles.readNote}>Read post</span>
          </summary>
          <p>{latest.text}</p>
        </details>
        <div className={styles.noteList} data-reveal>
          <h3>Recent posts</h3>
          {recent.map(note => <PostRow key={note.title} note={note} />)}
        </div>
        {showAll && (
          <div className={styles.noteList}>
            <h3>More posts</h3>
            {notes.slice(5).map(note => <PostRow key={note.title} note={note} />)}
          </div>
        )}
      </div>
    </>
  );
}

function PostRow({ note }: { note: Note }) {
  return (
    <details>
      <summary>
        <span className={styles.noteTopic}>{note.topic}</span>
        <span className={styles.noteTitle}>{note.title}</span>
        <span className={styles.readTime}>1 min read</span>
      </summary>
      <p>{note.text}</p>
    </details>
  );
}
