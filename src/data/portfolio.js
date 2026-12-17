/*
 * ============================================================================
 *  PORTFOLIO CONTENT — single source of truth
 * ============================================================================
 *  Edit this file to change anything shown on the site. Components only
 *  render what is here; you should not need to touch them for content edits.
 *
 *  Placeholders:
 *    TODO_LINK  -> a URL that still needs to be filled in. Any link whose value
 *                  starts with "TODO" is NOT rendered at all.
 *    PRIVATE    -> the repo exists but is private; the site shows a
 *                  "Private repository" label with no link.
 *    TODO: ...  -> text that still needs your input (dates, role titles, etc.).
 *  Search this file for "TODO" to find everything that needs your attention.
 * ============================================================================
 */

export const isPlaceholder = (value) =>
  !value || (typeof value === 'string' && value.trim().toUpperCase().startsWith('TODO'));

// ---------------------------------------------------------------------------
// Personal / contact
// ---------------------------------------------------------------------------
export const profile = {
  name: 'Srikar Dhanpal',
  firstName: 'Srikar',
  lastName: 'Dhanpal',
  headline: 'AI & Data Engineer',
  location: 'Hyderabad, India',
  email: 'srikardhanpal0108@gmail.com',
  phoneDisplay: '+91 91103 63793',
  phoneHref: 'tel:+919110363793',
  website: 'https://srikardhanpal.dev',
  websiteLabel: 'srikardhanpal.dev',
  resumePdf: './assets/Srikar_Dhanpal_Resume.pdf',
  resumeDownloadName: 'Srikar_Dhanpal_Resume.pdf',
  photo: {
    webp: './assets/srikar-portrait.webp',
    jpg: './assets/srikar-portrait.jpg',
    alt: 'Portrait of Srikar Dhanpal',
  },
  availability: 'Open to AI, data & software engineering roles',
  roles: [
    'real-time streaming pipelines with Kafka & dbt',
    'data pipelines with Apache Airflow',
    'RAG systems that stay up to date',
    'agentic AI with LangGraph',
    'AI workflow automation with n8n',
    'full-stack apps with .NET, Angular & React',
  ],
  summary:
    'Software engineer working across data engineering, applied AI and full-stack development. I build real-time streaming pipelines with Kafka, dbt and FastAPI, Apache Airflow pipelines that keep RAG knowledge bases fresh, agentic LLM applications with LangGraph and FastAPI, and n8n automations that connect LLMs, APIs and databases. Backed by enterprise experience at Cognizant and a strong .NET, Angular and React foundation.',
  highlights: [
    { icon: 'fa-solid fa-wind', title: 'Apache Airflow', text: 'Data orchestration' },
    { icon: 'fa-solid fa-briefcase', title: 'Cognizant', text: 'Enterprise software intern' },
  ],
};

export const socials = [
  { label: 'LinkedIn', href: 'https://linkedin.com/in/srikar-dhanpal', icon: 'fa-brands fa-linkedin-in' },
  { label: 'GitHub', href: 'https://github.com/SrikarDhanpal', icon: 'fa-brands fa-github' },
  { label: 'LeetCode', href: 'https://leetcode.com/Srikar_Dhanpal', icon: 'fa-solid fa-code' },
];

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#resume', label: 'Resume' },
  { href: '#education', label: 'Education' },
];

// ---------------------------------------------------------------------------
// About
// ---------------------------------------------------------------------------
export const about = {
  paragraphs: [
    'I am a software engineer who enjoys the plumbing behind AI products: getting the right data into the right place, on schedule, and making LLM applications reliable enough to trust.',
    'My latest project is a real-time streaming pipeline for Indian flight, train and bus delays: Kafka producers and a stream processor feed PostgreSQL, dbt and Airflow turn the history into analytics, and FastAPI and React serve a live map and dashboard.',
    'I have also focused on data engineering with Apache Airflow — designing DAGs, scheduling, dynamic task mapping, pools and Docker Compose deployments. My RAG Knowledge Base Ingestion Pipeline pulls an arXiv corpus on a schedule, chunks and embeds it, and upserts it into Qdrant, with a separate evaluation DAG that checks retrieval quality.',
    'Before that I built agentic tools with LangGraph and DeepSeek tool calling, AI automations in n8n, and enterprise web features with C#, ASP.NET Core and Angular during my internship at Cognizant. I hold a B.Tech in Information Technology (CGPA 8.6/10).',
  ],
  focus: [
    { icon: 'fa-solid fa-wind', title: 'Data orchestration', text: 'Airflow DAGs, scheduling, dynamic task mapping, pools' },
    { icon: 'fa-solid fa-magnifying-glass-chart', title: 'RAG & retrieval', text: 'Chunking, embeddings, vector search, retrieval evaluation' },
    { icon: 'fa-solid fa-robot', title: 'Agentic AI', text: 'LangGraph, tool calling, structured outputs' },
    { icon: 'fa-solid fa-layer-group', title: 'Full-stack', text: '.NET, Angular, React, FastAPI, SQL' },
  ],
};

// ---------------------------------------------------------------------------
// Projects
//   featured: true  -> shown large at the top of the Projects section
//   flow            -> steps rendered as an architecture/flow diagram
//   github          -> use 'TODO_LINK' until the repo is public
// ---------------------------------------------------------------------------
export const projects = [
  {
    id: 'india-transport-delays',
    featured: true,
    sticker: { icon: 'fa-solid fa-train', label: 'Streaming' },
    title: 'India Transport Delays — Real-Time Streaming Pipeline',
    category: 'Data Engineering · Streaming · Full-Stack',
    summary:
      'A streaming data pipeline that tracks delays on Indian flights, trains and Delhi buses as they happen, models the history with dbt and Airflow, and serves it through a FastAPI backend and a live React dashboard you can ask questions in plain English.',
    problem:
      'Delay information for Indian trains, flights and buses is scattered and mostly shows only the current trip. There is no single place to watch delays live and also see patterns over time, such as which routes are chronically late or how fog and weekends change things.',
    flow: [
      { label: 'Produce', detail: 'Python producers poll flight, train and bus feeds every 15 s (OpenSky API or simulator)', icon: 'fa-solid fa-satellite-dish' },
      { label: 'Stream', detail: 'Kafka (Redpanda) raw topics per mode', icon: 'fa-solid fa-water' },
      { label: 'Process', detail: 'Normalise, enrich, raise alerts; at-least-once with idempotent writes', icon: 'fa-solid fa-gears' },
      { label: 'Store & model', detail: 'PostgreSQL 16 + dbt marts, orchestrated by Airflow', icon: 'fa-solid fa-database' },
      { label: 'Serve', detail: 'FastAPI REST + WebSocket → React (Vite) live map & dashboard', icon: 'fa-solid fa-display' },
    ],
    evalFlow: { label: 'Airflow DAGs', detail: 'dbt build every 15 min, data quality checks every 10 min, on-demand history backfill', icon: 'fa-solid fa-wind' },
    bullets: [
      'Built Python Kafka producers that publish live flight, train and bus updates to per-mode Redpanda topics; flights can come from the OpenSky Network API, while trains and Delhi buses come from a realistic simulator for now because no free live API exists.',
      'Wrote a stream processor that normalises three raw formats into one delay-event schema, enriches it with reference data and raises alerts, saving to PostgreSQL in one transaction before committing Kafka offsets (at-least-once with idempotent writes and a dead-letter topic).',
      'Modelled the history with dbt (staging and marts for route reliability, delay by hour and weekday) with schema and custom tests, orchestrated by Apache Airflow DAGs for dbt builds, data quality checks and backfills.',
      'Served the data through FastAPI REST endpoints, a WebSocket live feed and an /ask endpoint that answers plain-English questions from retrieved facts (optionally phrased by an LLM), shown in a React (Vite) dashboard with a Leaflet live map and a delay heatmap.',
      'Ran the whole stack with Docker Compose and covered the pipeline and API with pytest unit tests.',
    ],
    tech: ['Python', 'Apache Kafka', 'Redpanda', 'Stream Processing', 'PostgreSQL 16', 'dbt', 'Apache Airflow', 'FastAPI', 'WebSockets', 'React', 'Vite', 'Leaflet', 'OpenSky API', 'Docker Compose', 'pytest'],
    github: 'https://github.com/SrikarDhanpal/india-transport-delays', // private repo for now; linked at Srikar's request
  },
  {
    id: 'rag-ingestion-pipeline',
    featured: true,
    sticker: { icon: 'fa-solid fa-wind', label: 'Airflow' },
    title: 'RAG Knowledge Base Ingestion Pipeline',
    category: 'Data Engineering · Apache Airflow',
    summary:
      'An Apache Airflow pipeline that keeps a RAG system’s knowledge base up to date — from scheduled document pulls to vector upserts — with a separate DAG that evaluates retrieval quality.',
    problem:
      'A RAG assistant is only as good as its knowledge base. Without automation, new documents have to be fetched, chunked, embedded and re-indexed by hand, so the vector store quietly goes stale and nobody knows whether retrieval is still good.',
    flow: [
      { label: 'Scheduled pull', detail: 'arXiv cs.CL corpus', icon: 'fa-solid fa-clock' },
      { label: 'Store raw', detail: 'Raw documents persisted', icon: 'fa-solid fa-box-archive' },
      { label: 'Chunk', detail: 'Split into passages', icon: 'fa-solid fa-scissors' },
      { label: 'Embed', detail: 'fastembed · bge-small, dynamic task mapping + pool', icon: 'fa-solid fa-microchip' },
      { label: 'Upsert', detail: 'Qdrant vector DB', icon: 'fa-solid fa-database' },
    ],
    evalFlow: { label: 'Evaluation DAG', detail: 'Separate DAG that checks retrieval quality against the Qdrant collection', icon: 'fa-solid fa-clipboard-check' },
    bullets: [
      'Designed an ingestion DAG that pulls the arXiv cs.CL corpus on a schedule, stores raw documents, chunks them, embeds the chunks and upserts them into a Qdrant vector database.',
      'Parallelised embedding with Airflow dynamic task mapping (fastembed, bge-small) and used an Airflow pool to cap concurrent embedding tasks.',
      'Built a separate evaluation DAG to check retrieval quality so regressions in the knowledge base are visible.',
      'Deployed Airflow and its services with Docker Compose.',
    ],
    tech: ['Apache Airflow', 'Python', 'Dynamic Task Mapping', 'Pools', 'fastembed', 'bge-small', 'Qdrant', 'Docker Compose', 'arXiv cs.CL'],
    github: 'TODO_LINK',
  },
  {
    id: 'deepseek-engineering-agent',
    sticker: { icon: 'fa-solid fa-terminal', label: 'Code agent' },
    title: 'DeepSeek Engineering Agent',
    category: 'Agentic AI · Developer Tools',
    summary:
      'A local-first AI coding assistant that investigates codebases from natural-language tasks using read-only repository tools.',
    bullets: [
      'Built a local-first agent that investigates codebases using DeepSeek tool calling (OpenAI-compatible SDK) in a bounded agent loop with read-only repository tools: file listing, code search, file reading, Git status checks and optional pytest runs.',
      'Added SQLite keyword-based task memory, FastAPI endpoints with Pydantic validation, and evidence-based response scoring.',
    ],
    tech: ['Python', 'FastAPI', 'DeepSeek API', 'Tool Calling', 'SQLite', 'Pydantic'],
    github: 'https://github.com/SrikarDhanpal/Copilot_AI/tree/main/deepseek-engineer-agent',
  },
  {
    id: 'support-triage',
    sticker: { icon: 'fa-solid fa-headset', label: 'Triage' },
    title: 'Real-Time AI Support Triage & Escalation',
    category: 'AI Workflow Automation · n8n',
    summary:
      'Event-driven n8n workflows that classify incoming support requests with an LLM, route them by priority and escalate urgent ones to Slack.',
    flowSimple: ['Webhook trigger', 'Classify with LLM', 'Priority routing', 'Slack + digest'],
    bullets: [
      'Built event-driven n8n workflows triggered by webhooks that ingest support requests from web forms and email with no manual hand-off.',
      'Used the Claude API with structured JSON output to classify intent, urgency and sentiment and draft a suggested reply; routed tickets through IF/Switch branches.',
      'Pushed high-priority tickets to Slack, logged every ticket to PostgreSQL and sent a scheduled daily digest.',
      'Added retries, an Error Trigger workflow with failure alerts and secured credentials; self-hosted n8n with Docker.',
    ],
    tech: ['n8n', 'Claude API', 'Webhooks', 'PostgreSQL', 'Slack', 'Docker'],
    github: 'TODO_LINK',
  },
  {
    id: 'lead-qualification',
    sticker: { icon: 'fa-solid fa-bullseye', label: 'Lead scoring' },
    title: 'AI Lead Qualification & Routing Engine',
    category: 'AI Workflow Automation · n8n',
    summary:
      'An n8n lead pipeline that validates, deduplicates, enriches and scores inbound leads with Gemini, then routes them into hot, warm or cold tiers.',
    flowSimple: ['Webhook intake', 'Validate & dedupe', 'LLM enrichment', 'Score & route'],
    bullets: [
      'Built an end-to-end n8n lead pipeline with input validation, clear HTTP error responses and idempotent deduplication.',
      'Enriched company profiles through website fetches and Gemini structured extraction, with retries and graceful error handling.',
      'Combined LLM fit and intent scores with rules-based signals to assign hot, warm or cold tiers; stored score reasoning for auditability.',
    ],
    tech: ['n8n', 'Gemini', 'Google Sheets', 'REST APIs', 'Webhooks'],
    github: 'TODO_LINK',
  },
];

// Smaller projects kept from the previous site / resumes, shown in a compact list.
export const moreProjects = [
  {
    title: 'MediCore — Hospital Management System',
    sticker: { icon: 'fa-solid fa-hospital', label: 'Healthcare' },
    tech: ['ASP.NET Core', 'Angular', 'SQL Server', 'EF Core', 'JWT Auth'],
    text: 'Full-stack healthcare management app with JWT-secured ASP.NET Core REST APIs, an Angular front end and Entity Framework Core CRUD on SQL Server.',
    github: 'https://github.com/SrikarDhanpal/MediCore',
  },
  {
    title: 'Invoice Processing with Human-in-the-Loop Approval',
    sticker: { icon: 'fa-solid fa-file-invoice-dollar', label: 'Invoices' },
    tech: ['n8n', 'LLMs'],
    text: 'n8n workflow that processes invoices with LLMs and pauses for manager approval before continuing.',
    github: 'TODO_LINK',
  },
  {
    title: 'PV Case Co-Pilot — Pharmacovigilance AI',
    sticker: { icon: 'fa-solid fa-capsules', label: 'Pharma' },
    tech: ['Python', 'FastAPI', 'Claude API', 'React', 'PostgreSQL'],
    text: 'HU Spark Innovation Challenge: designed an AI co-pilot for ICSR case processing — LLM-based extraction, planned MedDRA coding suggestions, narrative generation and a 15-day deadline tracker.',
    github: 'TODO_LINK',
  },
  {
    title: 'Skytrax Aviation Reviews Data Pipeline',
    sticker: { icon: 'fa-solid fa-plane-departure', label: 'Aviation' },
    tech: ['Databricks', 'Apache Spark', 'Delta Lake', 'SQL'],
    text: 'Medallion-architecture pipeline across seven notebooks over ~62K airline reviews: ingestion, profiling, validation, aggregation, Delta time travel.',
    github: 'TODO_LINK',
  },
  {
    title: 'Script to Screen — Article to Video Generator',
    sticker: { icon: 'fa-solid fa-clapperboard', label: 'Video' },
    tech: ['Python', 'LangChain', 'OpenAI API', 'Streamlit'],
    text: 'Turns articles into summarized, narrated videos using prompt-engineered LangChain pipelines.',
    github: 'TODO_LINK', // was github.com/SrikarDhanpal/Script-to-Screen (not a public repo)
  },
  {
    title: 'Leave Management System',
    sticker: { icon: 'fa-solid fa-calendar-check', label: 'HR' },
    tech: ['ASP.NET Core', 'Angular', 'SQL Server'],
    text: 'Employee leave approval system with an Angular frontend on ASP.NET Core Web APIs.',
    github: 'TODO_LINK', // was github.com/SrikarDhanpal/Leave-Management-System (not a public repo)
  },
  {
    title: 'Wanderlust — Hotel Booking Platform',
    sticker: { icon: 'fa-solid fa-hotel', label: 'Travel' },
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
    text: 'Hotel listing and booking platform with RESTful Node/Express APIs and a responsive React UI.',
    github: 'https://github.com/SrikarDhanpal/Wanderlust',
  },
];

// ---------------------------------------------------------------------------
// Skills
// ---------------------------------------------------------------------------
export const skillCategories = [
  {
    category: 'Data Engineering & Orchestration',
    icon: 'fa-solid fa-wind',
    skills: [
      'Apache Kafka', 'Redpanda', 'Stream Processing', 'dbt', 'Apache Airflow', 'DAG Design',
      'Scheduling', 'Dynamic Task Mapping', 'Pools', 'Data Quality Checks', 'Docker Compose', 'ETL / ELT Pipelines', 'Databricks', 'Apache Spark', 'Delta Lake',
      'pandas', 'Data Profiling & Validation', 'SQL Analytics',
    ],
  },
  {
    category: 'AI, LLMs & RAG',
    icon: 'fa-solid fa-wand-magic-sparkles',
    skills: [
      'RAG', 'Embeddings (fastembed, bge-small)', 'Qdrant', 'LangGraph', 'LangChain',
      'Agentic Workflows', 'Claude API', 'OpenAI API', 'DeepSeek API', 'Gemini',
      'Tool / Function Calling', 'Structured JSON Output', 'Prompt Engineering', 'Retrieval Evaluation',
    ],
  },
  {
    category: 'Automation & Integrations',
    icon: 'fa-solid fa-diagram-project',
    skills: [
      'n8n', 'Webhook & Schedule Triggers', 'Celery', 'Redis', 'REST APIs', 'Slack',
      'Google Sheets', 'Retries & Error Handling', 'Human-in-the-Loop',
    ],
  },
  {
    category: 'Software Engineering',
    icon: 'fa-solid fa-code',
    skills: [
      'Python', 'C#', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'FastAPI', 'WebSockets', 'ASP.NET Core',
      'ASP.NET MVC / Web API', 'Entity Framework Core', 'LINQ', 'JWT Auth', 'Node.js', 'Express.js',
      'React', 'Leaflet', 'Redux Toolkit', 'Angular', 'HTML / CSS', 'Tailwind CSS', 'Bootstrap',
    ],
  },
  {
    category: 'Databases, Cloud & Tools',
    icon: 'fa-solid fa-database',
    skills: [
      'PostgreSQL / Supabase', 'SQL Server', 'MySQL', 'MongoDB', 'SQLite', 'Qdrant', 'Docker',
      'Git & GitHub', 'Azure DevOps', 'Postman', 'Swagger', 'pytest', 'npm', 'Vite',
    ],
  },
  {
    category: 'Foundations',
    icon: 'fa-solid fa-graduation-cap',
    skills: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'Clean Architecture'],
  },
];

// ---------------------------------------------------------------------------
// Experience (most recent first)
// ---------------------------------------------------------------------------
export const experience = [
  {
    company: 'Cognizant Technology Solutions',
    role: 'Intern — .NET Full Stack (Angular)',
    duration: 'Jan 2026 – Jun 2026',
    location: 'Hyderabad, India',
    highlights: [
      'Built and enhanced web application features using C#, ASP.NET Core, Angular, SQL Server and Entity Framework Core.',
      'Designed REST APIs and collaborated with mentors using Git and Azure DevOps in an Agile, enterprise environment.',
    ],
    tech: ['C#', 'ASP.NET Core', 'Angular', 'SQL Server', 'Entity Framework Core', 'REST APIs', 'Git', 'Azure DevOps', 'Agile'],
  },
];

// ---------------------------------------------------------------------------
// Education, certifications, achievements
// ---------------------------------------------------------------------------
export const education = {
  institution: 'Sreenidhi Institute of Science & Technology',
  location: 'Hyderabad, India',
  degree: 'Bachelor of Technology — Information Technology',
  duration: '2022 – 2026',
  cgpa: '8.6 / 10',
  description:
    'Coursework and practice across software engineering, OOP, data structures, algorithms, DBMS, operating systems, computer networks and web development.',
};

export const certifications = [
  { title: '.NET Full Stack Development', icon: 'fa-brands fa-microsoft' },
  { title: 'SQL Certification', icon: 'fa-solid fa-database' },
  { title: 'Data Structures & Algorithms', icon: 'fa-solid fa-code' },
  { title: 'Web Development Certification', icon: 'fa-solid fa-laptop-code' },
];

export const achievements = [
  'Solved 250+ coding problems on LeetCode.',
  'Built and shipped data pipelines, agentic AI applications, workflow automations and full-stack web apps.',
  'Brings enterprise full-stack experience to reliable AI and data engineering.',
];

// ---------------------------------------------------------------------------
// Contact form
// ---------------------------------------------------------------------------
export const contact = {
  lead: 'I’m open to AI, data engineering and software engineering roles. The quickest way to reach me is email — or use the form, which opens a pre-filled Gmail draft.',
  getformEndpoint: 'https://getform.io/f/akkymkka',
};
