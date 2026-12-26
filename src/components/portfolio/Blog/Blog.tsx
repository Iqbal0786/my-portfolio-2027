import { posts, type Post } from "@/content/posts";
import BlogArchive from "./BlogArchive";
import styles from "./Blog.module.css";

export default function Blog() {
  const [latest, ...recent] = posts.slice(0, 5);
  const older = posts.slice(5);

  return (
    <section id="blog" className={styles.blog}>
      <BlogArchive hasOlderPosts={older.length > 0}>
        <details className={styles.latestNote} data-reveal>
          <summary>
            <span className={styles.cover}>
              <img src={latest.cover} width="1254" height="627" loading="lazy" alt="" />
              <span>Latest</span>
            </span>
            <span className={styles.noteMeta}>
              <span className={styles.noteTopic}>{latest.topic}</span>
              <span>1 min read</span>
            </span>
            <span className={styles.noteTitle}>{latest.title}</span>
            <span className={styles.excerpt}>{latest.excerpt}</span>
            <span className={styles.readNote}>Read post</span>
          </summary>
          <p>{latest.text}</p>
        </details>
        <div className={styles.noteList} data-reveal>
          <h3>Recent posts</h3>
          {recent.map(note => <PostRow key={note.title} note={note} />)}
        </div>
        {older.length > 0 && (
          <div className={styles.archive} id="older-posts">
            <h3>More posts</h3>
            {older.map(note => <PostRow key={note.title} note={note} />)}
          </div>
        )}
      </BlogArchive>
    </section>
  );
}

function PostRow({ note }: { note: Post }) {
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
