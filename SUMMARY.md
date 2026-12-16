# Portfolio update: summary

Live branch: `main` (auto-deploys). CI/CD and deployment settings untouched.
The build passes (`npm run build`, no warnings), the smoke tests pass (`npm test`), and the built site loads with **no console errors** on desktop (1440px) and mobile (iPhone 13). It has no horizontal overflow, and the mobile menu, project details toggles and "More projects" all work.

The reasoning behind each choice is in **DECISIONS.md**.

---

## 1. Projects chosen

### Resume (4 projects)
| # | Project | Why it's on the resume |
|---|---------|------------------------|
| 1 | **RAG Knowledge Base Ingestion Pipeline** (Airflow) | Your newest, most differentiated work: real data engineering (scheduling, dynamic task mapping, pools, vector DB, eval DAG, Docker Compose). |
| 2 | **AI Workflow Automation Platform** (FastAPI, React/TS, Celery/Redis, LangGraph) | The broadest engineering: a full-stack product with a distributed task queue and AI orchestration. |
| 3 | **DeepSeek Engineering Agent** (FastAPI, DeepSeek API, SQLite) | A working agent with a public repo, tool calling, memory and evidence scoring. |
| 4 | **Real-Time AI Support Triage & Escalation** (n8n, Claude API) | Best-documented automation project, with production safeguards. |

The Engineering Knowledge Assistant and the Incident Root-Cause Analysis Agent were removed from the resume and the site at your request.

### Portfolio (5 main + 8 in "More projects")
Main: **RAG Ingestion Pipeline (featured)**, AI Workflow Automation Platform, DeepSeek Engineering Agent, Real-Time Support Triage, AI Lead Qualification Engine. Each has its own "sticker" badge.
**More projects** (open by default, each with its own icon): MediCore (moved here, no image), Invoice Processing HITL, PV Case Co-Pilot, Skytrax pipeline, Script to Screen, ReAct agent, Leave Management, Wanderlust.

---

## 2. What changed

**Resume**
- New `resume/resume.html` (editable source) and `resume/Srikar_Dhanpal_Resume.pdf`: one A4 page, ATS-friendly single column, real selectable text.
- `resume/build-pdf.js` regenerates the PDF and copies it to `public/assets/Srikar_Dhanpal_Resume.pdf`.
- `resume/old-resume.pdf` is an unchanged copy of the resume you uploaded.
- New summary led by Airflow and data engineering, and a new *Data Engineering* skills line (Airflow with DAG design, scheduling, dynamic task mapping and pools, plus Docker Compose and more). RAG, Qdrant, fastembed and LangGraph were added to AI skills. The Cognizant entry, education, certifications and the LeetCode achievement are kept word-for-word.

**Website**
- All content is now in **`src/data/portfolio.js`**. Edit that one file; search it for `TODO`.
- New About section. Skills are regrouped into 6 categories with *Data Engineering & Orchestration* first. Experience is a timeline (Cognizant). The Resume section is a card with **Download resume** and **View PDF**, both pointing at the new PDF; the hero also has a Download button.
- **Neumorphic redesign** (keeps the coral accent): soft raised and pressed surfaces for cards, buttons, chips, inputs, nav and timeline. Each project has a tilted, floating "sticker" badge that wiggles on hover.
- **Animations**: scroll-reveal with stagger, a rotating gradient ring around the photo, floating stat cards and drifting background orbs, a shimmering name, an animated button gradient and shine, data "flowing" down the pipeline connectors, a pulsing timeline dot and growing section underlines. All of it switches off with the OS "reduce motion" setting.
- Accessibility: visible keyboard focus (previously removed globally), skip link, ARIA on toggles, Escape closes the menu, reduced-motion support, screen-reader-friendly typewriter.
- Performance: hero photo 4.3 MB → 19 KB WebP (with a 40 KB JPEG fallback); Font Awesome self-hosted (no render-blocking CDN); proper Poppins weights.
- Fixes: a 404 `index.css` link, missing favicon and PWA icons, the "Create React App Sample" manifest, an outdated title and meta description (".NET Full Stack Developer"), a duplicated achievement line, the unencoded Gmail recipient, and inline styles. Added Open Graph tags.
- Dependencies: React and react-dom 19.1 → 19.3.1, and Testing Library updated within its major version. Added `@fortawesome/fontawesome-free`. Added smoke tests in `src/App.test.js`.
- README now explains how to edit content and regenerate the resume.

---

## 3. Removed or flagged

**Removed**
- `src/components/projects.css`: an empty file that was never imported.
- The duplicate "Solved 250+ coding problems on LeetCode." in Achievements.
- The inline HTML copy of the resume on the site. It had drifted from the PDF and is replaced by the PDF card. Its content still lives in the resume and data file.
- The site's "Summary" nav link (the summary is now in the hero and About section).

**Kept but flagged. Please review:**
- **Phone number**: fixed. The old site showed `+91 9103633793`; the confirmed number `9110363793` is now used everywhere.
- **HashedIn by Deloitte**: removed from the site, resume and PDF. It was added only because the original request named it; you confirmed you never worked there.
- **"Autonomous ReAct-Based AI Agent" (Groq)**: not in your latest PDF or your list, but its repo exists (`Basic_AI_Agent`), so it stays in "More projects" with that link.
- **Unused assets kept** in `public/assets/`: `srikar.jpg` (4.3 MB original; it's no longer loaded but is still copied into the build), `mypic.jpg`, `MediCoreImage.png`, `project1/2/3.png`, `mail.png`, `icons8-linkedin.svg`, `link_white.svg`, `Srikar_Dhanpal_Resume_Updated.pdf` (old PDF, kept so existing links keep working) and `Srikar_Dhanpal_Resume_final_ai.docx`. Also `src/logo.svg` (the CRA default, unused). Delete them if you don't need them; `srikar.jpg` alone would save 4.3 MB of deploy size.
- **GitHub links checked**: MediCore and Wanderlust exist. `Script-to-Screen` and `Leave-Management-System` don't exist as public repos (the old links were 404s), so they now show "Repo link coming soon". DeepSeek Engineering Agent now links to `Copilot_AI/deepseek-engineer-agent`, and the ReAct agent links to `Basic_AI_Agent`.
- **Contact form** still uses your Getform endpoint as the backup delivery and opens a Gmail draft as before. Check that the Getform form is still active.
- **`npm audit`** reports about 97 issues, almost all in `react-scripts`' build-time dependency tree. They can't be fixed without leaving CRA (see next improvements).

---

## 4. TODOs for you to fill in

In **`src/data/portfolio.js`** (search `TODO`):
- [ ] `TODO_LINK` GitHub links for: RAG Ingestion Pipeline, AI Workflow Automation Platform, Support Triage, Lead Qualification, Invoice HITL, PV Co-Pilot, Skytrax, Script to Screen, Leave Management
- [ ] Optional: the Airflow pipeline's schedule frequency and where raw documents are stored, to show in the flow diagram

In **`resume/resume.html`** (highlighted yellow in the PDF; then run `node resume/build-pdf.js`):
- [ ] GitHub `TODO_LINK`s for the Airflow pipeline and the Workflow Platform (or delete those "GitHub:" labels)

> The only TODO markers left in the live resume PDF are those two "GitHub: TODO_LINK" labels.

---

## 5. Suggested next improvements

1. **Publish the Airflow repo** with a README diagram, a screenshot of the Airflow UI or graph view, and the eval DAG's output. Then link it from the featured card. If you have real retrieval metrics (e.g. recall@k from the eval DAG), add them to the resume; that would be your strongest bullet.
2. **Add screenshots or short GIFs** for the Workflow Platform (the drag-and-drop canvas); the `project.image` field is already supported.
3. **Migrate from Create React App to Vite**. CRA is deprecated, and this clears most `npm audit` findings and speeds up builds. Do it in a separate PR and update the deploy output directory (`build` → `dist`, or set `build.outDir: 'build'`).
4. Delete the unused assets listed above, especially `srikar.jpg` (4.3 MB) and the now-unused `medicore.webp`.
5. Add a short blog-style write-up of the RAG pipeline (design decisions, pools vs. concurrency, the evaluation approach). These do well with recruiters and in interviews.
6. Consider replacing the Gmail-compose contact flow with a direct Getform/Formspree submit plus a success message. That would be simpler for visitors who aren't signed into Gmail.
