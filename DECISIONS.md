# Decisions log

Decisions made while updating the portfolio and resume without being able to ask you. Each one is easy to reverse.

## Stack and structure

- **Kept the existing stack**: React 19 with Create React App (`react-scripts` 5), plain CSS in `src/index.css`, and the original component layout. CRA is deprecated, but it builds cleanly. Moving to Vite would change the build output and scripts your CI/CD relies on, so I left it alone (see Next improvements in SUMMARY.md).
- **One content file**: before this change, text was hard-coded across 8 components, and the resume section duplicated it a third time. Everything now lives in `src/data/portfolio.js`, and the components only render it.
- **Split `About.js`**: the old `About.js` actually rendered *Education*. It is now `Education.js`, and `About.js` is a real About section. I also added `SectionHeader.js` and `Footer.js` to remove repeated markup. I deleted the empty `src/components/projects.css` (0 bytes, never imported).
- **Section order**: Hero → About → Projects → Skills → Experience → Resume → Education → Contact. Projects come early because they are the strongest signal. The old nav had a "Summary" link and a "Home" link; I replaced them with "About", and the logo returns you to the top.
- **Font Awesome is self-hosted** through the `@fortawesome/fontawesome-free` npm package instead of the cdnjs stylesheet. This removes a render-blocking third-party request, and the icons keep working if the CDN is blocked. It costs about 21 KB of gzipped CSS.

## Resume (resume/)

- **Format**: an HTML source (`resume/resume.html`) rendered to PDF with headless Chromium (`resume/build-pdf.js`). HTML gave precise control over keeping it to one page. The layout is a single column with real text and standard headings, with no tables, columns or graphics for content, so it parses well in ATS. It uses the Carlito font (metric-compatible with Calibri) and falls back to Arial.
- **Old resume**: the uploaded PDF was not in the repo, so I saved an unchanged copy as `resume/old-resume.pdf`. It is byte-identical to `public/assets/Srikar_Dhanpal_Resume_Updated.pdf`, which I also kept.
- **Projects chosen (5)**:
  1. **RAG Knowledge Base Ingestion Pipeline (Airflow)**: required, and your strongest new skill. It is the only project that shows production-style data engineering: scheduling, dynamic task mapping, pools, a vector DB, a separate evaluation DAG and Docker Compose.
  2. **Engineering Knowledge Assistant**: agentic, self-corrective RAG with LangGraph. It is the natural "consumer" of the pipeline, so together they tell one end-to-end RAG story, from data in to answers out.
  3. **AI Workflow Automation Platform**: the broadest engineering project. It covers a full-stack React/TypeScript and FastAPI product, a distributed task queue (Celery/Redis) and LangGraph. It also shows product-building beyond scripts.
  4. **Incident Root-Cause Analysis Agent**: the injected-fault evaluation harness shows you *measure* agent quality rather than just demo it. Recruiters for AI roles value that, and few junior candidates show it.
  5. **Real-Time AI Support Triage & Escalation (n8n)**: the best-documented project in the old resume. It shows production safeguards (retries, error workflows, alerts, Docker self-hosting) and keeps your AI-automation/n8n positioning.
- **Projects left off the resume (kept on the website)**:
  - *DeepSeek Engineering Agent*: strong, but it overlaps with the RCA agent and the Knowledge Assistant (all three are agents). The RCA agent's eval harness differentiates you more.
  - *AI Lead Qualification* and *Invoice HITL*: both are n8n workflows. One n8n project (Support Triage) is enough on a one-page resume.
  - *Medicore*: a solid full-stack project, but the Cognizant internship already proves .NET/Angular, and the Workflow Platform covers full-stack.
  - *PV Case Co-Pilot*: the old resume describes it as designed or planned rather than built, so it is weaker than the shipped projects.
  - *Skytrax (Databricks)*: Airflow now carries the data-engineering story. Databricks, Spark and Delta Lake stay in Skills.
  - *ReAct agent, Script to Screen, Wanderlust, Leave Management*: older projects, superseded by the newer agent and full-stack work.
- **No invented facts**: I used numbers only where your old resume had them (CGPA 8.6, 250+ LeetCode, about 62K reviews, 15-day tracker). Anything I don't know is marked `TODO` and highlighted yellow in the HTML/PDF: the RCA agent's tech stack, a specific for the Knowledge Assistant, and all GitHub links.
- **Experience**: Cognizant only, as in your old resume. A HashedIn by Deloitte entry was added in an earlier version because the original request listed it; you confirmed you never worked there, so it has been removed everywhere.
- **Bullets for the new projects** use only what you told me (stack plus a one-line description), phrased with action verbs. For example, "self-corrective" is described only as "checks and corrects its own retrieval". I did not claim specific techniques such as document grading or query rewriting.
- **Skills**: I added a *Data Engineering* line first (Airflow with DAG design, scheduling, dynamic task mapping and pools, plus Docker Compose, ETL, Databricks, Spark, Delta Lake and pandas). The *AI & LLMs* line now includes RAG, fastembed/bge-small, Qdrant and LangGraph. I trimmed a few low-signal items (Swagger, Vite, Tailwind, Redux, "Microservices-ready design") to keep one page; they are still on the website.
- **Certifications and achievements** are merged into one line to save space.

## Portfolio content

- **8 main projects**: the featured Airflow pipeline, plus the Engineering Knowledge Assistant, AI Workflow Automation Platform, Incident RCA Agent, DeepSeek Engineering Agent, Support Triage, Lead Qualification and Medicore. This mixes data, agentic AI, automation and full-stack, with the newest work first.
- **Nothing removed**: the other 7 projects (Invoice HITL, PV Co-Pilot, Skytrax, Script to Screen, ReAct agent, Leave Management, Wanderlust) are in a collapsible "More projects" list, so no existing content was deleted.
- **Featured project layout**: a problem statement, a 5-step architecture diagram (scheduled pull → store raw → chunk → embed → upsert) with the evaluation DAG shown as a separate dashed box, "What I built" bullets, the tech stack and a GitHub button.
- **Placeholder links**: any link starting with `TODO` renders as "Repo link coming soon" instead of a dead link. The existing real GitHub links (Medicore, Script-to-Screen, Leave-Management-System, Wanderlust) are kept as they were.
- **Resume section**: the old site re-typed the whole resume as HTML, which had already drifted from the PDF (it listed different projects and skills). I replaced it with a card that has *Download resume* and *View PDF* buttons pointing at the new PDF, so there is one source of truth.
- **Phone number**: the old site showed `+91 9103633793`; you confirmed the correct number is `9110363793`, which is now used everywhere.
- **Removed duplicate text**: the Achievements list contained "Solved 250+ coding problems on LeetCode" twice. I kept one.
- **Hero stat cards** now show "Apache Airflow" and "Cognizant" instead of "n8n + LLMs" and "Cognizant", to reflect your latest focus.

## Design

- **Kept your identity**: the dark `#0d1117` background, the coral `#FF6B6B` → orange gradient accent, Poppins, the circular gradient-ringed photo, floating stat cards, the typewriter line and glass cards.
- **What's more modern**: a cleaner type scale, a sticky nav that highlights the current section, an "SD" logo mark, more whitespace, a featured-project "bento" card with a pipeline diagram, an experience timeline, chip-style skills grouped into 6 categories, a resume card and a proper footer.
- **Accessibility**: the old CSS had `* { outline: none }`, which removed keyboard focus indicators. There are now visible `:focus-visible` rings, a skip link, labelled nav/landmarks, `aria-expanded` on toggles, Escape to close the mobile menu, a screen-reader-friendly typewriter (full text in a hidden span), `prefers-reduced-motion` support, and AA-contrast muted text.
- **Performance**: the hero photo was a 6720×4480, 4.3 MB JPEG. It is now a cropped 720×720 WebP (19 KB) with a JPEG fallback (40 KB), and it is preloaded. The MediCore image went from a 1 MB PNG to a 35 KB WebP and is lazy-loaded. Poppins now loads the 400/500/600/700 weights; before, only 400 loaded, so bold text was synthesised.

## Bugs fixed

- `public/index.html` linked a non-existent `index.css` (404 on every page load).
- `favicon.ico`, `logo192.png` and `logo512.png` were referenced but missing (404s). I added an "SD" favicon (ICO + SVG), PWA icons and an Apple touch icon.
- `manifest.json` still said "Create React App Sample". The page title and meta description described a ".NET Full Stack Developer", which is now outdated.
- The contact form's Gmail URL didn't encode the recipient, and the background submit wrote `console.log` on failure. Inline styles in the success panel moved to CSS.
- The hero image `onError` fallback to `mypic.jpg` was replaced by a `<picture>` element with WebP and JPEG sources.

## Things I deliberately did not do

- I did not touch CI/CD, deployment settings or `main`.
- I did not upgrade majors such as `react-scripts` → Vite, `web-vitals` 2 → 5 or `user-event` 13 → 14. `npm audit` reports issues that mostly sit in `react-scripts`' build-time dependency tree, and `npm audit fix --force` would break the build. React, react-dom and Testing Library were updated within their current major versions.
- I did not delete unused assets (see SUMMARY.md).

## Update: neumorphic redesign and project changes (your request)

- **Removed** the Engineering Knowledge Assistant and the Incident Root-Cause Analysis Agent from the site *and* the resume, to match how HashedIn was handled. The resume now lists 4 projects; the DeepSeek Engineering Agent took one of the freed slots because it now has a public repo.
- **MediCore** moved to "More projects" without its screenshot. "More projects" now opens by default, since only 5 main projects remain.
- **DeepSeek repo**: no repo is named "deepseek". `Copilot_AI` contains the `deepseek-engineer-agent` folder, and its README matches the project, so the link points at that folder. I also linked the ReAct agent to `Basic_AI_Agent`, whose README describes it.
- **Dead links**: `Script-to-Screen` and `Leave-Management-System` aren't public repos on your account, so they're now placeholders.
- **Stickers**: each project has a Font Awesome icon in a tilted neumorphic badge, chosen to match the project (wind for Airflow, terminal for the code agent, headset for triage, hospital for MediCore, and so on).
- **Neumorphism**: a mid-dark base (`#1d2129`) instead of near-black, because neumorphic shadows need a light side to show. Raised surfaces are for things you click or read; pressed (inset) surfaces are for chips, inputs and the pipeline. I added a faint edge highlight and kept text at AA contrast, because pure neumorphism is often too low-contrast.
- **Animations** are pure CSS plus one small IntersectionObserver hook (`src/components/useReveal.js`). Content stays visible without JavaScript, and every animation turns off under `prefers-reduced-motion`.

