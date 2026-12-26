const outlines: Record<string, React.ReactNode> = {
  api: <path d="M2 7h20l-4-4m4 4-4 4M22 17H2l4-4m-4 4 4 4" />,
  database: <><ellipse cx="12" cy="5" rx="9" ry="3.5" />
    <path d="M3 5v14c0 4.5 18 4.5 18 0V5M3 12c0 4.5 18 4.5 18 0" /></>,
  react: <>
    <circle cx="12" cy="12" r="1.6" />
    {[0, 60, 120].map(angle => (
      <ellipse key={angle} cx="12" cy="12" rx="11" ry="4.3" transform={`rotate(${angle} 12 12)`} />
    ))}
  </>,
  next: <><circle cx="12" cy="12" r="10.8" /><path d="M7.5 17V7L18 21 M16.5 7V14" /></>,
  ts: <><rect x="1.5" y="1.5" width="21" height="21" rx="3" />
    <path d="M5 9h6m-3 0v9m10-8c-1-2-5-1-5 1.5s5 2 5 4.5-4 3-5.5 1" /></>,
  javascript: <><rect x="1.5" y="1.5" width="21" height="21" rx="2" />
    <path d="M10 9v6.5c0 3-4 3-5 1m13-6.5c-1-2-5-1-5 1.5s5 2 5 4.5-4 3-5.5 1" /></>,
  mongo: <path d="M12 1C10 5 5 8 5 13q0 5 7 8 7-3 7-8c0-5-5-8-7-12Zm0 9v13" />,
  docker: <path d="M2 12h15q0-3 2-4l1 3h3q-1 3-4 3-2 7-10 7-7 0-7-9ZM4 9V7h2v2Zm4 0V7h2v2Zm4 0V7h2v2ZM8 5V3h2v2Zm4 0V3h2v2Z" />,
  node: <path d="M12 1 22 6.5v11L12 23 2 17.5v-11ZM10 8v6q0 3-4 1m12-6c-1-2-5-1-5 1s5 2 5 4-4 3-5 1" />,
  git: <><path d="M12 1 23 12 12 23 1 12ZM7 6l9 9m-5-5v6" />
    <circle cx="11" cy="10" r="1.3" /><circle cx="11" cy="16" r="1.3" /><circle cx="16" cy="15" r="1.3" /></>,
  html5: <path d="M3 2h18l-1.5 17L12 22l-7.5-3ZM16.5 6H7l.5 4h9l-.5 6-4 1.5L8 16l-.2-2" />,
  css3: <path d="M3 2h18l-1.5 17L12 22l-7.5-3ZM7 6h10l-1 10-4 1.5L8 16l-.2-2M8 11h8" />,
  bootstrap: <path d="M4 5q0-3 3-3h10q3 0 3 3 0 6 3 7-3 1-3 7 0 3-3 3H7q-3 0-3-3 0-6-3-7 3-1 3-7ZM9 7v10h4q5 0 3-4-1-1-3-1H9m4 0q5-4 0-5H9" />,
  prisma: <path d="M13 1 22 19 7 23 2 16ZM13 1 7 23" />,
  googlechrome: <><circle cx="12" cy="12" r="10.5" /><circle cx="12" cy="12" r="4.5" />
    <path d="M12 7.5h9.5M8 14 3 5.5M16 14 11 22" /></>,
  strapi: <g fill="currentColor" stroke="none">
    <path d="M7.5 2H22v14.5h-7v-6.4a.75.75 0 0 0-.75-.75H7.5Z" />
    <path d="M6.5 3v6.35H.15ZM7.5 10.35H14v6.5H7.5ZM15 17.5h6.35L15 23.85Z" />
  </g>,
  vite: <path d="M2 5 12 22 22 5l-5 1M9 4l7-2-2 7 4-1-8 10 2-7-5 1Z" />,
  postman: <><circle cx="12" cy="12" r="10.5" /><path d="m5 17 10-10 2 2-8 8H5Zm10-10 2-2 2 2-2 2M9 13l2 2" /></>,
};

export default function SkillIcon({ name }: { name: string }) {
  const outline = outlines[name];
  if (!outline) {
    return <span aria-hidden="true" style={{ maskImage: `url(/skills/${name}.svg)` }} />;
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      {outline}
    </svg>
  );
}
