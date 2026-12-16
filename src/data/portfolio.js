/*
 * ============================================================================
 *  PORTFOLIO CONTENT — single source of truth
 * ============================================================================
 *  Edit this file to change anything shown on the site. Components only
 *  render what is here; you should not need to touch them for content edits.
 *
 *  Placeholders:
 *    TODO_LINK  -> a URL that still needs to be filled in. Any link whose value
 *                  starts with "TODO" is NOT rendered as a clickable link; the
 *                  site shows a "Repo link coming soon" label instead.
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
  // NOTE: the old site used +91 9103633793 while the resume uses 91-9110363793.
  // The resume number is used everywhere now. Verify which is correct.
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
    'data pipelines with Apache Airflow',
    'RAG systems that stay up to date',
    'agentic AI with LangGraph',
    'AI workflow automation with n8n',
    'full-stack apps with .NET, Angular & React',
  ],
  summary:
    'Software engineer working across data engineering, applied AI and full-stack development. I build Apache Airflow pipelines that keep RAG knowledge bases fresh, agentic LLM applications with LangGraph and FastAPI, and n8n automations that connect LLMs, APIs and databases. Backed by enterprise experience at HashedIn by Deloitte and Cognizant and a strong .NET, Angular and React foundation.',
  highlights: [
    { icon: 'fa-solid fa-wind', title: 'Apache Airflow', text: 'Data orchestration' },
    { icon: 'fa-solid fa-briefcase', title: 'HashedIn by Deloitte', text: 'Experience' },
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
    'Most recently I have focused on data engineering with Apache Airflow — designing DAGs, scheduling, dynamic task mapping, pools and Docker Compose deployments. My RAG Knowledge Base Ingestion Pipeline pulls an arXiv corpus on a schedule, chunks and embeds it, and upserts it into Qdrant, with a separate evaluation DAG that checks retrieval quality.',
    'Before that I built agentic RAG systems with LangGraph, AI workflow automations in n8n, and enterprise web features with C#, ASP.NET Core and Angular during my internship at Cognizant. I hold a B.Tech in Information Technology (CGPA 8.6/10).',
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
    id: 'rag-ingestion-pipeline',
    featured: true,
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
    id: 'engineering-knowledge-assistant',
    title: 'Engineering Knowledge Assistant',
    category: 'Agentic AI · RAG',
    summary:
      'An agentic, self-corrective RAG assistant that answers engineering questions over a knowledge base, built as a LangGraph graph behind a FastAPI service.',
    bullets: [
      'Built an agentic RAG workflow in LangGraph that checks and corrects its own retrieval before answering.',
      'Exposed the assistant through a FastAPI service.',
      // TODO: add 1–2 specifics (e.g. how self-correction works, data sources, evaluation)
    ],
    tech: ['Python', 'LangGraph', 'FastAPI', 'RAG'],
    github: 'TODO_LINK',
  },
  {
    id: 'ai-workflow-automation-platform',
    title: 'AI Workflow Automation Platform',
    category: 'Full-Stack · Agentic AI',
    summary:
      'A drag-and-drop workflow builder: compose AI and automation steps visually in a React/TypeScript canvas and run them on a FastAPI backend with Celery workers.',
    bullets: [
      'Built a drag-and-drop workflow builder in React and TypeScript.',
      'Implemented the FastAPI backend with Celery and Redis for asynchronous workflow execution.',
      'Used LangGraph to orchestrate AI steps inside workflows.',
    ],
    tech: ['FastAPI', 'React', 'TypeScript', 'Celery', 'Redis', 'LangGraph'],
    github: 'TODO_LINK',
  },
  {
    id: 'incident-rca-agent',
    title: 'Incident Root-Cause Analysis Agent',
    category: 'Agentic AI · Evaluation',
    summary:
      'An AI agent that investigates incidents to find their root cause, measured with an evaluation harness that injects known faults.',
    bullets: [
      'Built an agent that analyses incidents to identify likely root causes.',
      'Created an injected-fault evaluation harness: known faults are injected so the agent’s diagnosis can be checked against ground truth.',
      // TODO: add tech stack and any results you are comfortable sharing
    ],
    tech: ['AI Agents', 'Fault Injection', 'Evaluation Harness'], // TODO: add the actual tech stack (language, LLM, frameworks)
    github: 'TODO_LINK',
  },
  {
    id: 'deepseek-engineering-agent',
    title: 'DeepSeek Engineering Agent',
    category: 'Agentic AI · Developer Tools',
    summary:
      'A local-first AI coding assistant that investigates codebases from natural-language tasks using read-only repository tools.',
    bullets: [
      'Built a local-first agent that investigates codebases using DeepSeek tool calling (OpenAI-compatible SDK) in a bounded agent loop with read-only repository tools: file listing, code search, file reading, Git status checks and optional pytest runs.',
      'Added SQLite keyword-based task memory, FastAPI endpoints with Pydantic validation, and evidence-based response scoring.',
    ],
    tech: ['Python', 'FastAPI', 'DeepSeek API', 'Tool Calling', 'SQLite', 'Pydantic'],
    github: 'TODO_LINK',
  },
  {
    id: 'support-triage',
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
  {
    id: 'medicore',
    title: 'MediCore — Hospital Management System',
    category: 'Full-Stack · .NET & Angular',
    summary: 'A full-stack healthcare management application with JWT-secured REST APIs.',
    image: './assets/medicore.webp',
    bullets: [
      'Built a full-stack healthcare management application with ASP.NET Core and Angular.',
      'Designed secure REST APIs with JWT authentication.',
      'Implemented CRUD operations using Entity Framework Core and SQL Server.',
    ],
    tech: ['ASP.NET Core', 'Angular', 'SQL Server', 'EF Core', 'JWT Auth'],
    github: 'https://github.com/SrikarDhanpal/Medicore',
  },
];

// Smaller projects kept from the previous site / resumes, shown in a compact list.
export const moreProjects = [
  {
    title: 'Invoice Processing with Human-in-the-Loop Approval',
    tech: ['n8n', 'LLMs'],
    text: 'n8n workflow that processes invoices with LLMs and pauses for manager approval before continuing.',
    github: 'TODO_LINK',
  },
  {
    title: 'PV Case Co-Pilot — Pharmacovigilance AI',
    tech: ['Python', 'FastAPI', 'Claude API', 'React', 'PostgreSQL'],
    text: 'HU Spark Innovation Challenge: designed an AI co-pilot for ICSR case processing — LLM-based extraction, planned MedDRA coding suggestions, narrative generation and a 15-day deadline tracker.',
    github: 'TODO_LINK',
  },
  {
    title: 'Skytrax Aviation Reviews Data Pipeline',
    tech: ['Databricks', 'Apache Spark', 'Delta Lake', 'SQL'],
    text: 'Medallion-architecture pipeline across seven notebooks over ~62K airline reviews: ingestion, profiling, validation, aggregation, Delta time travel.',
    github: 'TODO_LINK',
  },
  {
    title: 'Script to Screen — Article to Video Generator',
    tech: ['Python', 'LangChain', 'OpenAI API', 'Streamlit'],
    text: 'Turns articles into summarized, narrated videos using prompt-engineered LangChain pipelines.',
    github: 'https://github.com/SrikarDhanpal/Script-to-Screen',
  },
  {
    title: 'Autonomous ReAct-Based AI Agent',
    tech: ['Python', 'Groq API', 'ReAct'],
    text: 'Agent with custom file-system and shell tools that decomposes goals in a reasoning loop and refines its approach from feedback.',
    github: 'TODO_LINK',
  },
  {
    title: 'Leave Management System',
    tech: ['ASP.NET Core', 'Angular', 'SQL Server'],
    text: 'Employee leave approval system with an Angular frontend on ASP.NET Core Web APIs.',
    github: 'https://github.com/SrikarDhanpal/Leave-Management-System',
  },
  {
    title: 'Wanderlust — Hotel Booking Platform',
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
      'Apache Airflow', 'DAG Design', 'Scheduling', 'Dynamic Task Mapping', 'Pools',
      'Docker Compose', 'ETL / ELT Pipelines', 'Databricks', 'Apache Spark', 'Delta Lake',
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
      'Python', 'C#', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'FastAPI', 'ASP.NET Core',
      'ASP.NET MVC / Web API', 'Entity Framework Core', 'LINQ', 'JWT Auth', 'Node.js', 'Express.js',
      'React', 'Redux Toolkit', 'Angular', 'HTML / CSS', 'Tailwind CSS', 'Bootstrap',
    ],
  },
  {
    category: 'Databases, Cloud & Tools',
    icon: 'fa-solid fa-database',
    skills: [
      'PostgreSQL / Supabase', 'SQL Server', 'MySQL', 'MongoDB', 'SQLite', 'Qdrant', 'Docker',
      'Git & GitHub', 'Azure DevOps', 'Postman', 'Swagger', 'npm', 'Vite',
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
    company: 'HashedIn by Deloitte',
    role: 'TODO: role title',
    duration: 'TODO: start – end dates',
    location: 'TODO: location',
    highlights: [
      'TODO: add 2–3 bullets describing your work at HashedIn by Deloitte (team, stack, what you built).',
    ],
    tech: [], // TODO: add technologies
  },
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
