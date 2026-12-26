# Mohammad Iqbal's developer portfolio

Read this file and inspect the live page before editing. This is a personal portfolio for clients and hiring teams. Show what Mohammad built, his role and the outcome. Prioritize responsive layouts, fast loading, SEO and smooth interactions.

## Git workflow for every task

- Start each feature, fix or other task on a new branch from local `main`. Check the working tree first and preserve unrelated changes. Run `git pull --ff-only origin main` on `main` before branching. If the remote is unavailable, work on the task branch and retry before merging.
- Make and test changes on the task branch. Leave all edits unstaged and uncommitted unless Mohammad explicitly requests staging or a commit. Stage only the files he authorizes. Write commit subjects that describe the implemented feature or the specific bug fixed. Keep unrelated changes separate.
- Share the preview, changes and test results with Mohammad for review. Stay on the task branch until he explicitly approves merging the reviewed changes. Approval to merge does not authorize staging or committing. Repeat review and obtain fresh approval after any changes to the reviewed work.
- Only after final approval, switch back to `main` and run a fresh `git pull --ff-only origin main` immediately before merging the approved task branch locally.
- Verify the merged result, then run another fresh `git pull --ff-only origin main` before `git push origin main`. If the pull updates the code, verify again. Resolve conflicts on the task branch and repeat the checks. If a required pull fails, pause the merge or push until it succeeds.

## Run locally

- Node 22, npm, Next.js 16 App Router, React 19, TypeScript, CSS Modules and Motion. Use the versions in package-lock.json.
- Run `npm ci` on a fresh checkout with registry access. The original Windows workspace used local packages because registry access was restricted.
- Run `npm run dev` and open http://localhost:3000. Use `npm run typecheck` and `npm run build` to verify changes. Use `npm.cmd` in PowerShell if necessary.
- Keep the homepage statically rendered. Use client components only where interaction requires them. Keep assets local where practical. Fonts currently load from Google Fonts in app/layout.tsx.

## Current implementation

Below the fold, headings and content groups fade in and rise 24px once on entry. Adjacent items stagger by 90ms up to 180ms. Reduced motion and keyboard focus show content immediately.

The Experience timeline fills down to 65% of the viewport height. Each dot activates as the line reaches it. The timeline retains its furthest progress until refresh. Reduced motion shows the completed timeline.

The hero uses a one-time CSS entrance for the headline, artwork and actions. Respect reduced motion and keep the headline readable throughout.

The homepage is the only route. Its order is Hero, Selected Work, About, Work Experience, Technical Skills, Blog and Contact. Navigation uses section anchors. Keep the existing order unless asked to change it.

- app/page.tsx renders the homepage route. src/components/portfolio/Portfolio.tsx assembles the server sections. Keep the app directory for routing, layout and global styles. Use @/ for imports from src. Each section owns its CSS Module and browser interactions. src/content/portfolio.json holds project, experience and contact data. src/content/posts.ts and src/content/skills.ts hold the blog and ribbon content. Use those facts for copy. Do not invent metrics, employers or project links. Education was explicitly removed.
- app/globals.css and the section CSS Modules define the warm ivory, near-black and burnt orange theme. Use Bricolage Grotesque for bold headlines and italic DM Serif Display for emphasis. Keep the existing layout and responsive sizing as the starting point.
- [Hero layout reference](docs/reference.png). Use the current wording, “Full Stack Developer · From UI to API” and “I build web apps that feel fast from the first click.” The owner selected public/full-stack.webp for the hero. The reference predates the wording and artwork changes. src/components/portfolio/About/Arches.tsx handles the About ripple.
- Selected Work uses two full-width cards with illustrated placeholders above the stories on phones and to their left on wider screens. Each story shows the outcome, implementation and main technologies. View live project links use the project's liveUrl when available. About uses the CodeVyasa publishing example. The owner approved the current About section and deferred other concepts to a possible separate page.
- [Skills reference](docs/marquee.png). src/components/portfolio/Skills/Ribbon.tsx and Skills.module.css implement two continuous curved ribbons. Both travel at 36 px/s, pause on hover and resume in place. Preserve touch scrolling, keyboard controls, reduced motion and the shared curve geometry. The latest design uses orange line icons and black labels. src/components/portfolio/Skills/SkillIcon.tsx contains custom marks and uses public/skills for other icons.
- Contact uses CONTACT_EMAIL when configured and falls back to the portfolio email. Both Download CV buttons are disabled until the owner supplies a link.

## Handoff and verification

Match docs/reference.png for the header layout and typography. Keep the navigation links clear of the artwork. Contact and Explore work use the approved Full stack buttons with ivory faces, orange middle layers and black bases. Keep Contact outlined at rest, on hover and while scrolling.

The sticky header blends into the hero at the top and gains an ivory background on scroll. The navigation monogram uses CSS shapes. The header height in app/globals.css sets the clearance for section anchors and the sticky Experience heading. Keep Work, About and Blog on one row. Shared body, control and story sizes live in src/components/portfolio/Portfolio.module.css.

The header logo uses a 3.75cqw monogram above 720px. Preserve the diagonal gap in the left stroke of the M from docs/reference.png. Blog shows the latest note beside four recent posts on desktop and stacks them on smaller screens. View all posts expands the list inline. The first two notes are drafts and the remaining five are demo content. Treat separate About and Blog pages as future possibilities pending direction.

Check desktop and mobile at 1366px and 390px, plus a tablet width. Verify readable text, no page overflow and anchor navigation. For skills changes, check long labels at both curve edges, seamless looping, pause and resume, and reduced motion. Update this handoff when a design decision or project status changes.
