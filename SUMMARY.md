# Portfolio update: summary

Branch: `portfolio-update` (not merged; `main`, CI/CD and deployment settings untouched).
The build passes (`npm run build`, no warnings), the smoke tests pass (`npm test`), and the built site loads with **no console errors** on desktop (1440px) and mobile (iPhone 13). It has no horizontal overflow, and the mobile menu, project details toggles and "More projects" all work.

The reasoning behind each choice is in **DECISIONS.md**.

---

## 1. Projects chosen

### Resume (5 projects)
| # | Project | Why it's on the resume |
|---|---------|------------------------|
| 1 | **RAG Knowledge Base Ingestion Pipeline** (Airflow) | Required. Your newest and most differentiated work, showing real data engineering (scheduling, dynamic task mapping, pools, vector DB, eval DAG, Docker Compose). |
| 2 | **Engineering Knowledge Assistant** (LangGraph, FastAPI) | Agentic, self-corrective RAG. Paired with #1, it shows a full RAG system from ingestion to answers. |
| 3 | **AI Workflow Automation Platform** (FastAPI, React/TS, Celery/Redis, LangGraph) | The broadest engineering: a full-stack product with a distributed task queue and AI orchestration. |
| 4 | **Incident Root-Cause Analysis Agent** | The injected-fault eval harness shows you measure agent quality, which is rare for junior candidates. |
| 5 | **Real-Time AI Support Triage & Escalation** (n8n, Claude API) | The best-documented project, with production safeguards. Keeps the AI-automation angle. |

Left off the resume: DeepSeek Agent (overlaps with the other agents), Lead Qualification and Invoice HITL (a second and third n8n project), Medicore (Cognizant already covers .NET/Angular), PV Co-Pilot (designed or planned rather than built), Skytrax (Airflow now carries the data story), and the ReAct agent, Script to Screen, Wanderlust and Leave Management (older work).

### Portfolio (8 main + 7 in "More projects")
Main: **RAG Ingestion Pipeline (featured)**, Engineering Knowledge Assistant, AI Workflow Automation Platform, Incident RCA Agent, DeepSeek Engineering Agent, Real-Time Support Triage, AI Lead Qualification Engine, MediCore.
These give the widest mix of data, agentic AI, automation and full-stack, newest work first. The featured card shows the problem, a 5-step architecture flow plus the evaluation DAG, what you built, the tech stack and a GitHub button.
**More projects** (collapsible, so nothing was removed): Invoice Processing HITL, PV Case Co-Pilot, Skytrax pipeline, Script to Screen, ReAct agent, Leave Management, Wanderlust.

---

## 2. What changed

**Resume**
- New `resume/resume.html` (editable source) and `resume/Srikar_Dhanpal_Resume.pdf`: one A4 page, ATS-friendly single column, real selectable text.
- `resume/build-pdf.js` regenerates the PDF and copies it to `public/assets/Srikar_Dhanpal_Resume.pdf`.
- `resume/old-resume.pdf` is an unchanged copy of the resume you uploaded.
- New summary led by Airflow and data engineering, and a new *Data Engineering* skills line (Airflow with DAG design, scheduling, dynamic task mapping and pools, plus Docker Compose and more). RAG, Qdrant, fastembed and LangGraph were added to AI skills. HashedIn by Deloitte was added as an experience entry. The Cognizant entry, education, certifications and the LeetCode achievement are kept word-for-word.

**Website**
- All content is now in **`src/data/portfolio.js`**. Edit that one file; search it for `TODO`.
- New About section. Skills are regrouped into 6 categories with *Data Engineering & Orchestration* first. Experience is a timeline with HashedIn and Cognizant. The Resume section is a card with **Download resume** and **View PDF**, both pointing at the new PDF; the hero also has a Download button.
- Refreshed design that keeps your dark and coral identity: sticky nav with active-section highlight, featured-project pipeline diagram, timeline, chip skills, footer and an "SD" favicon.
- Accessibility: visible keyboard focus (previously removed globally), skip link, ARIA on toggles, Escape closes the menu, reduced-motion support, screen-reader-friendly typewriter.
- Performance: hero photo 4.3 MB → 19 KB WebP (with a 40 KB JPEG fallback); MediCore image 1 MB → 35 KB WebP, lazy-loaded; Font Awesome self-hosted (no render-blocking CDN); proper Poppins weights.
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
- ⚠️ **Phone number mismatch**: the old site said `+91 9103633793`, but your resume says `91-9110363793`. I used the resume number everywhere (`profile.phoneDisplay` / `phoneHref`). Verify which is right.
- ⚠️ **HashedIn by Deloitte**: neither the old resume nor the old site had any details, so the entry is all TODOs except the company name. I placed it *above* Cognizant on the assumption that it's more recent.
- **"Autonomous ReAct-Based AI Agent" (Groq)**: this appeared on the old site's resume section and in `Srikar_Dhanpal_Resume_final_ai.docx`, but not in your latest PDF or your list. I kept it in "More projects" without a link.
- **Unused assets kept** in `public/assets/`: `srikar.jpg` (4.3 MB original; it's no longer loaded but is still copied into the build), `mypic.jpg`, `MediCoreImage.png`, `project1/2/3.png`, `mail.png`, `icons8-linkedin.svg`, `link_white.svg`, `Srikar_Dhanpal_Resume_Updated.pdf` (old PDF, kept so existing links keep working) and `Srikar_Dhanpal_Resume_final_ai.docx`. Also `src/logo.svg` (the CRA default, unused). Delete them if you don't need them; `srikar.jpg` alone would save 4.3 MB of deploy size.
- **Existing GitHub links not verified**: Medicore, Script-to-Screen, Leave-Management-System and Wanderlust are kept exactly as they were. I couldn't check them from this environment.
- **Contact form** still uses your Getform endpoint as the backup delivery and opens a Gmail draft as before. Check that the Getform form is still active.
- **`npm audit`** reports about 97 issues, almost all in `react-scripts`' build-time dependency tree. They can't be fixed without leaving CRA (see next improvements).

---

## 4. TODOs for you to fill in

In **`src/data/portfolio.js`** (search `TODO`):
- [ ] HashedIn by Deloitte: `role`, `duration`, `location`, 2–3 `highlights` bullets, `tech` list
- [ ] Engineering Knowledge Assistant: 1–2 specifics (how self-correction works, data sources, evaluation)
- [ ] Incident RCA Agent: real tech stack (currently generic tags) and any results you can share
- [ ] `TODO_LINK` GitHub links for: RAG Ingestion Pipeline, Engineering Knowledge Assistant, AI Workflow Automation Platform, Incident RCA Agent, DeepSeek Engineering Agent, Support Triage, Lead Qualification, Invoice HITL, PV Co-Pilot, Skytrax, ReAct agent
- [ ] Confirm the phone number (`phoneDisplay` and `phoneHref`)
- [ ] Optional: the Airflow pipeline's schedule frequency and where raw documents are stored, if you'd like them shown in the flow diagram

In **`resume/resume.html`** (highlighted yellow in the PDF; then run `node resume/build-pdf.js`):
- [ ] HashedIn by Deloitte: role title, start–end dates, location, 2–3 bullets
- [ ] Engineering Knowledge Assistant: one concrete specific
- [ ] Incident RCA Agent: tech stack
- [ ] GitHub `TODO_LINK`s for projects 1–4 (or delete the "GitHub:" labels)
- [ ] Check that it is still one page after adding the HashedIn bullets (about 3 lines of space remain)

> ⚠️ The PDF currently linked from the site contains these yellow TODO markers. Fill them in and regenerate before merging to `main`, because merging deploys to production.

---

## 5. Suggested next improvements

1. **Publish the Airflow repo** with a README diagram, a screenshot of the Airflow UI or graph view, and the eval DAG's output. Then link it from the featured card. If you have real retrieval metrics (e.g. recall@k from the eval DAG), add them to the resume; that would be your strongest bullet.
2. **Add screenshots or short GIFs** for the Workflow Platform (the drag-and-drop canvas) and the Knowledge Assistant; the `project.image` field is already supported.
3. **Migrate from Create React App to Vite**. CRA is deprecated, and this clears most `npm audit` findings and speeds up builds. Do it in a separate PR and update the deploy output directory (`build` → `dist`, or set `build.outDir: 'build'`).
4. Delete the unused assets listed above, especially `srikar.jpg` (4.3 MB).
5. Add a short blog-style write-up of the RAG pipeline (design decisions, pools vs. concurrency, the evaluation approach). These do well with recruiters and in interviews.
6. Consider replacing the Gmail-compose contact flow with a direct Getform/Formspree submit plus a success message. That would be simpler for visitors who aren't signed into Gmail.
