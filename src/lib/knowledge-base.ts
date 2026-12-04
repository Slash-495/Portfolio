export interface KnowledgeChunk {
  id: string;
  projectId?: string;
  projectTitle?: string;
  category: "Architecture" | "Case Study" | "Philosophy" | "Technical Specs" | "Contact" | "Education" | "Patent" | "Resume";
  title: string;
  keywords: string[];
  content: string;
}

export const KNOWLEDGE_BASE: KnowledgeChunk[] = [
  {
    id: "kb-railroute-1",
    projectId: "railroute-agent",
    projectTitle: "RailRoute Agent",
    category: "Case Study",
    title: "RailRoute Agent: 3-Agent Split-Journey Train Routing",
    keywords: ["railroute", "train", "agent", "multi-agent", "planner", "verifier", "ranker", "gemini", "streamlit", "python", "latency", "pass rate"],
    content:
      "RailRoute Agent is a specialized 3-agent autonomous routing system built by Arush Jain using Python, Gemini, and Streamlit (live at https://rail-route-finder.streamlit.app/, GitHub: https://github.com/Slash-495/Rail-Route-Finder). It discovers operationally safe split-journey train routes when direct tickets are waitlisted or unavailable. By executing a 3-agent (Planner/Verifier/Ranker) Gemini reflection system with parallel verification, it cut latency from 3.2s to 1.45s and raised the operational pass rate to 100%.",
  },
  {
    id: "kb-railroute-2",
    projectId: "railroute-agent",
    projectTitle: "RailRoute Agent",
    category: "Architecture",
    title: "RailRoute 3-Agent Triad & Safety Buffer Interlocks",
    keywords: ["railroute", "safety", "buffer", "layover", "planner", "verifier", "ranker", "handoff"],
    content:
      "Unlike monolithic LLMs that hallucinate impossible layovers or negative durations, RailRoute splits responsibilities: 1) Route Planner traverses station graphs for candidate junction transfers, 2) Schedule Verifier deterministically enforces a strict 45-minute to 180-minute platform transfer buffer, and 3) Journey Ranker evaluates comfort, cost, and transfer stress, guaranteeing zero missed connection risks.",
  },
  {
    id: "kb-chambers-1",
    projectId: "chambers-legal-rag",
    projectTitle: "Chambers & Infrastructure (GST-RAG)",
    category: "Case Study",
    title: "Chambers & Infrastructure (GST-RAG): Hybrid Legal Copilot & AWS Textract Invoice Auditor",
    keywords: ["chambers", "legal", "rag", "gst", "faiss", "bm25", "cohere", "rerank", "fastapi", "aws", "textract", "s3", "supabase", "docker", "precision"],
    content:
      "Chambers & Infrastructure (GST-RAG) is a FastAPI GST legal copilot and automated invoice tax auditor built by Arush Jain (live at https://chambersandinfastructures.streamlit.app/, GitHub: https://github.com/Slash-495/GST-RAG). It combines FAISS over 3072-dim Gemini embeddings with BM25 (top-10 each merged and reranked to top-4 with Cohere Rerank v3.5) returning section-, chapter-, and page-level citations at 94.2% Precision@4 (20-question benchmark), plus an AWS Textract (tables + forms) invoice-validation endpoint extracting HSN/SAC codes and CGST/SGST/IGST rates (629 KB PDF in 12.7s) with S3 purge in a finally block, non-root Docker on Render, Supabase audit logging, and pytest coverage.",
  },
  {
    id: "kb-chambers-2",
    projectId: "chambers-legal-rag",
    projectTitle: "Chambers & Infrastructure (GST-RAG)",
    category: "Architecture",
    title: "Hybrid FAISS + BM25 + Cohere Rerank v3.5 & Textract Pipeline",
    keywords: ["chambers", "rrf", "cohere", "dense", "sparse", "dual-stream", "clause", "gst act", "textract", "hsn", "sac"],
    content:
      "In GST-RAG, FAISS (3072-dim Gemini embeddings) and BM25 each pull top-10 candidates, which are merged and reranked to the top 4 with Cohere Rerank v3.5 so Gemini cites exact GST Act sections, chapters, and pages. For invoice validation, scanned PDFs pass through AWS Textract (tables + forms) to parse line items and CGST/SGST/IGST rates while temporary S3 staging objects are purged in a finally block, backed by API-key gating and Supabase audit logs.",
  },
  {
    id: "kb-roznamcha-1",
    projectId: "roznamcha",
    projectTitle: "Roznamcha",
    category: "Case Study",
    title: "Roznamcha: Customer Analytics & CRM Platform with Native PostgreSQL Logic",
    keywords: ["roznamcha", "crm", "customer analytics", "rfm", "ntile", "cohort", "retention", "postgres", "nextjs", "sql"],
    content:
      "Roznamcha is a modern Customer Analytics and CRM platform engineered by Arush Jain, live on Vercel at https://roznamcha-ivj4.vercel.app/ (GitHub: https://github.com/Slash-495/Roznamcha). Designed to demonstrate advanced SQL proficiency, all heavy mathematical scoring, NTILE(5) quintile customer segmentation, and time-series cohort retention matrices execute natively inside PostgreSQL database views rather than in client-side JavaScript, served to a responsive Next.js merchant dashboard with sub-45ms latency.",
  },
  {
    id: "kb-olist-1",
    projectId: "olist-analytics",
    projectTitle: "Olist E-Commerce Analytics Engine",
    category: "Case Study",
    title: "Olist E-Commerce Analytics Engine: 4-Layer PostgreSQL ELT Warehouse",
    keywords: ["olist", "analytics", "data warehouse", "elt", "sql", "postgresql", "metabase", "pgadmin", "bi", "docker", "logistics", "churn", "row_number", "lag"],
    content:
      "Olist Analytics Engine is a 4-layer ELT warehouse and operational reporting project built by Arush Jain on 100K+ real orders from the public Kaggle Olist dataset (GitHub: https://github.com/Slash-495/Olist-Analytics-Engine). Containerized with Docker Compose (PostgreSQL, pgAdmin, Metabase), its raw -> staging -> intermediate -> marts SQL layers use CTEs and window functions (ROW_NUMBER, LAG, 30-day moving averages), delivered via 3 Metabase dashboards and an executive memo with 3 recommendations. Key findings: delivery delays cut average review scores by 2.4 stars (putting ~R$1.73M of revenue at risk from churned non-returning customers), repeat buyers (3.1% of customers) have 2.4x higher AOV, and flagged seller categories average >12-day delivery with ratings below 3.2.",
  },
  {
    id: "kb-optimetrics-1",
    projectId: "optimetrics",
    projectTitle: "OptiMetrics",
    category: "Case Study",
    title: "OptiMetrics: Statistical A/B Experimentation Engine & Novelty Decay Platform",
    keywords: ["optimetrics", "ab testing", "experimentation", "scipy", "statsmodels", "power bi", "dax", "srm", "sample ratio mismatch", "novelty decay", "mann-whitney", "simpson"],
    content:
      "OptiMetrics is a Python and Power BI A/B experiment analysis engine engineered by Arush Jain and demonstrated on a simulated 50K-user checkout test (GitHub: https://github.com/Slash-495/OptiMetrics). It automates chi-square SRM checks, power & MDE analysis, two-proportion z-tests (95% CI), and Mann-Whitney U order-value tests. Showing a Simpson's-paradox result, a headline +47.96% conversion lift concealed a -47.07% mobile collapse (9.92% to 5.25%, p < 0.0001) vs +135.66% on desktop, and novelty lift decayed from +80.27% (Week 1) to +15.51% (Week 2). Recommending a segmented rollout (desktop only, fix mobile) projects $96,300 in avoided lost revenue per 50K visitors alongside a Power BI dashboard with custom DAX measures.",
  },
  {
    id: "kb-conformal-1",
    projectId: "conformal-demand-forecasting",
    projectTitle: "Conformal Demand Forecasting",
    category: "Case Study",
    title: "Conformal Demand Forecasting: Probabilistic Demand & Newsvendor Inventory Engine",
    keywords: ["conformal", "demand", "forecasting", "lightgbm", "cqr", "newsvendor", "fastapi", "docker", "stockout", "inventory", "pytest", "github actions"],
    content:
      "Conformal Demand Forecasting is a demand forecasting and inventory cost optimization microservice built by Arush Jain in Python, LightGBM, FastAPI, and Docker on simulated retail data (40 SKUs x 2 stores; GitHub: https://github.com/Slash-495/Conformal-Demand-Forecasting). Multi-quantile LightGBM + Conformalized Quantile Regression achieved 90.87% empirical coverage against a 90% target on a 45-day held-out window (leak-free train/calibration/test split). Mapped to Newsvendor optimization ($20 stockout vs $4 holding cost per unit), stockout rate fell from 48.2% to 11.2% and total stockout + holding cost fell 31% ($65,951) vs a point-forecast baseline across 3,680 test items, shipped via FastAPI with pytest and GitHub Actions CI.",
  },
  {
    id: "kb-leetlens-1",
    projectId: "leetlens",
    projectTitle: "LeetLens",
    category: "Case Study",
    title: "LeetLens: AI LeetCode Coding Assistant & Execution Trace Visualizer",
    keywords: ["leetlens", "leetcode", "chrome extension", "byok", "solution review", "trace visualizer", "socratic", "complexity"],
    content:
      "LeetLens is a high-utility Chrome Extension engineered by Arush Jain that integrates directly into LeetCode (GitHub: https://github.com/Slash-495/LeetLens). Features include an automated Solution Review Engine for senior-level time/space complexity analysis, an interactive Execution Trace Visualizer for step-by-step recursion trees, intelligent brute-force vs. optimal code comparison (e.g. O(N²) vs O(N)), and 100% local Bring-Your-Own-Key (BYOK) encrypted storage.",
  },
  {
    id: "kb-duffy-1",
    projectId: "duffy",
    projectTitle: "Duffy",
    category: "Case Study",
    title: "Duffy: Language Learning Platform with Stream WebRTC & Redis Failover",
    keywords: ["duffy", "language", "sm-2", "cefr", "redis", "mongodb", "fallback", "single-flight", "coalescing", "lua", "webrtc", "stream", "vitest", "supertest"],
    content:
      "Duffy is a full-stack language learning platform built by Arush Jain with React 19, Node.js/Express, MongoDB, Redis, Stream WebRTC, and Gemini (live at https://duffy.onrender.com/, GitHub: https://github.com/Slash-495/Duffy). It features SM-2 spaced-repetition flashcards, CEFR-adaptive Gemini AI coaching, Stream WebRTC video/chat partner exchange, and educator classroom tools secured with JWT auth, RBAC, and Zod validation. Its optional Redis layer (Sorted Sets leaderboard cutting p50 from 700 ms to 106 ms, 6.6x on remote Atlas; SHA-256 prompt cache-aside; Lua sliding-window limiter admitting 10/100 in 20/20 trials) falls back cleanly to MongoDB—a mid-load Redis shutdown caused 0 failed requests out of 7,495. Single-flight coalescing eliminated cache stampedes (100 concurrent identical AI calls down to 1), backed by 33 Vitest/Supertest CI tests.",
  },
  {
    id: "kb-velora-1",
    projectId: "velora",
    projectTitle: "Velora",
    category: "Case Study",
    title: "Velora: AI Career Workspace with Optimistic Locking, Kanban Tracker & RLS",
    keywords: ["velora", "resume studio", "kanban", "mock interview", "optimistic locking", "postgres", "rls", "rate limiter", "vitest", "nextjs", "supabase"],
    content:
      "Velora is an AI career workspace built by Arush Jain with Next.js 15, React 19, TypeScript, Supabase (PostgreSQL), Gemini, and GitHub Actions (live at https://veloraa-blue.vercel.app/, GitHub: https://github.com/Slash-495/Velora). Users build resumes with debounced autosave, track applications on a Kanban board, and practise AI mock interviews backed by 10 authenticated Gemini API routes (25s timeouts & exponential-backoff retries). Optimistic locking (version column + Postgres trigger) produced 1 winner and 0 lost updates across 1,350 concurrent writes; an atomic Postgres-RPC rate limiter admitted 10/50 simultaneous requests in 20/20 trials; Row-Level Security protects every user table; selective indexing cut a query from 0.91 ms to 0.11 ms (8.4x, EXPLAIN ANALYZE); and Vitest coverage grew from 24 to 54 tests (99% coverage of resume and application data modules).",
  },
  {
    id: "kb-two-tower-1",
    projectId: "two-tower-recommender",
    projectTitle: "Two-Tower Recommender",
    category: "Case Study",
    title: "Multimodal Two-Tower Product Recommender with Hard-Negative InfoNCE Sampling",
    keywords: ["two-tower", "recommender", "infonce", "hard negative", "faiss", "pytorch", "movielens", "candidate retrieval", "recall@10"],
    content:
      "The Multimodal Two-Tower Product Recommender is a candidate retrieval deep learning system engineered by Arush Jain in PyTorch and FAISS (GitHub: https://github.com/Slash-495). Implemented a hard-negative InfoNCE contrastive training loop benchmarked across 55K+ users and 20K+ candidate items on MovieLens, achieving a +4.2% Recall@10 lift over standard in-batch negative baselines across a controlled 6-model ablation study.",
  },
  {
    id: "kb-patent-1",
    category: "Patent",
    title: "Patent Application Published: Automatic Footrest Assembly for Two Wheeler (2025)",
    keywords: ["patent", "footrest", "two-wheeler", "sensor", "embedded", "pressure sensor", "202421034177", "indian patent office", "2025"],
    content:
      "Arush Jain has a published patent application (Indian Patent Application No. 202421034177, published 2025) for an Automatic Footrest Assembly for Two Wheeler. The invention is a sensor-based automation system using embedded controllers and pressure sensors with fail-safe operational logic.",
  },
  {
    id: "kb-achievements-1",
    category: "Philosophy",
    title: "Major Achievements, Honors & Distinctions",
    keywords: ["achievements", "honors", "distinctions", "awards", "amazon ml", "google cloud", "gcp", "arcade", "2024", "compute engine", "cloud run", "patent", "iiitdm", "leetcode"],
    content:
      "Arush Jain's major achievements include: 1) Selected for Amazon ML Summer School 2026 (machine learning and applied data science), 2) Completed the Google Cloud Arcade Facilitator Program (2024) and deployed apps on GCP (Compute Engine, Cloud Run), 3) Patent application published (2025, App. No. 202421034177) for an Automatic Footrest Assembly for Two Wheeler, 4) 400+ algorithmic problems solved on LeetCode & Codeforces, and 5) Deployed full-stack, backend, and AI systems including Velora (veloraa-blue.vercel.app), Duffy (duffy.onrender.com), GST-RAG (chambersandinfastructures.streamlit.app), RailRoute Agent, Roznamcha, Olist Analytics Engine, OptiMetrics, and Conformal Demand Forecasting.",
  },
  {
    id: "kb-education-1",
    category: "Education",
    title: "Education & Academic Standing at IIITDM Jabalpur",
    keywords: ["education", "college", "iiitdm", "jabalpur", "btech", "smart manufacturing", "university", "arush jain", "2027 grad", "2023", "2027"],
    content:
      "Arush Jain is a B.Tech student in Smart Manufacturing at IIITDM Jabalpur (2023 - Expected 2027, 2027 Grad). His coursework and engineering focus span Data Structures & Algorithms, OOP, System Design, scalable backend systems, and AI applications.",
  },
  {
    id: "kb-skills-1",
    category: "Technical Specs",
    title: "Technical Skills Stack (Languages, Backend, Frontend, Databases, DevOps & Cloud)",
    keywords: ["skills", "stack", "typescript", "python", "c++", "sql", "nodejs", "express", "fastapi", "nextjs", "react", "tanstack", "zustand", "postgresql", "redis", "mongodb", "supabase", "docker", "vitest", "supertest", "pytest", "autocannon", "gcp", "aws"],
    content:
      "Arush Jain's technical stack spans: Languages (TypeScript, JavaScript, Python, SQL, C++); Backend (Node.js, Express.js, FastAPI, REST APIs, JWT/OAuth authentication, RBAC, Zod, WebRTC); Frontend (React, Next.js App Router, Tailwind CSS, TanStack Query, Zustand); Databases & Caching (PostgreSQL with RLS, migrations, indexing, MongoDB, Redis, Supabase); DevOps & Testing (Docker, GitHub Actions CI, Vitest, Supertest, pytest, autocannon, Git, Vercel, Render); Cloud & AI (AWS S3/Textract, GCP Compute Engine/Cloud Run, Gemini API, RAG with FAISS & BM25); Core CS (Data Structures & Algorithms, OOP, System Design).",
  },
  {
    id: "kb-focus-1",
    category: "Technical Specs",
    title: "Core Engineering Focus Areas",
    keywords: ["focus", "core", "ai", "multi-agent", "analytics", "data warehouse", "full-stack", "backend", "reliability", "rls", "caching"],
    content:
      "Arush Jain builds and ships full-stack and backend systems with TypeScript, Node.js, Python, PostgreSQL, and Redis, focusing on reliability: authentication, Row-Level Security (RLS), atomic rate limiting, caching with graceful fallback, and automated CI test suites.",
  },
  {
    id: "kb-about-personal-1",
    category: "Philosophy",
    title: "About Arush Jain: Engineering Journey, Co-Curriculars & Interests",
    keywords: [
      "about",
      "bio",
      "who is arush",
      "journey",
      "literature club",
      "run club",
      "f1",
      "mclaren",
      "liverpool",
      "strava",
      "running",
      "rock music",
      "ac/dc",
      "japanese",
      "philosophy",
      "side quests"
    ],
    content:
      "Arush Jain is an engineering student at IIITDM Jabalpur (2027 Grad) majoring in Smart Manufacturing, spending all his time architecting scalable AI systems, reliable backends, and full-stack applications. Co-curricularly, he organized and managed College Literature Club events and is an active member of a community Run Club co-organizing running events and group games. Offline, he also stresses over McLaren's tire strategy in Formula 1, supports Liverpool FC, logs miles on Strava, loves classic rock (AC/DC), and is learning Japanese (Rōmaji).",
  },
  {
    id: "kb-resume-fullstack",
    category: "Resume",
    title: "Full-Stack & Backend Software Engineering Resume",
    keywords: ["resume", "cv", "fullstack", "full stack", "backend", "react", "nextjs", "node", "redis", "postgres", "duffy", "velora", "gst-rag", "download"],
    content:
      "Arush Jain's primary Full-Stack & Backend Software Engineering resume highlights TypeScript, Node.js, Python, PostgreSQL (RLS, migrations, indexing), Redis caching with graceful MongoDB fallback, rate limiting, and CI testing. Featured projects are Velora (Next.js 15, Supabase RLS, optimistic locking across 1,350 writes, 54 Vitest tests), Duffy (React 19, Express, MongoDB, Redis, Stream WebRTC, 6.6x p50 speedup, single-flight coalescing, 33 Vitest/Supertest tests), and GST-RAG (FastAPI, FAISS 3072-dim + BM25, Cohere Rerank v3.5, AWS Textract invoice auditor). Download or view directly at /resumes/arush_jain_fullstack.pdf.",
  },
  {
    id: "kb-resume-overview",
    category: "Resume",
    title: "Targeted Resumes Overview (Full Stack, AI Systems, Applied ML, Data Analytics)",
    keywords: ["resumes", "cv", "download", "ai systems", "machine learning", "data analytics", "tracks", "recruiter", "pdf", "fullstack"],
    content:
      "Arush Jain provides 4 specialized, single-page resumes tailored for distinct engineering tracks: 1) Full-Stack & Backend Software Engineering (TypeScript, Node.js, Next.js 15, React 19, PostgreSQL RLS, Redis, Velora, Duffy, GST-RAG - /resumes/arush_jain_fullstack.pdf), 2) AI & LLM Systems Engineering (Python, Gemini API, Cohere Rerank v3.5, FAISS, BM25, FastAPI, RailRoute, Chambers GST-RAG - /resumes/arush_jain_ai_systems.pdf), 3) Machine Learning & Applied ML (Conformalized Quantile Regression 90.87% coverage, PyTorch dual encoders, Newsvendor optimization, Automatic footrest assembly patent - /resumes/arush_jain_machine_learning.pdf), and 4) Data & Business Analytics (4-layer PostgreSQL ELT warehouse, Metabase BI, Power BI DAX, SciPy A/B testing, Olist, OptiMetrics, Conformal Demand Forecasting - /resumes/arush_jain_data_analytics.pdf). All PDFs can be reviewed in the Resumes section (#resume) or downloaded directly.",
  },
  {
    id: "kb-contact-1",
    category: "Contact",
    title: "Contact Information & Developer Profiles",
    keywords: ["contact", "email", "github", "linkedin", "leetcode", "hire", "arush"],
    content:
      "Arush Jain can be reached via email at jainarush423@gmail.com. Check out his code repositories on GitHub at https://github.com/Slash-495, his LeetCode profile at https://leetcode.com/u/Slash495/, and his LinkedIn profile at https://www.linkedin.com/in/arushjain495.",
  },
];

export const SUGGESTED_PROMPTS = [
  "Which resume should I look at for Full-Stack or AI roles?",
  "Explain the dual-stream retrieval in Chambers & Infrastructure (GST-RAG).",
  "How does RailRoute Agent achieve a 100% operational pass rate?",
  "Tell me about Roznamcha's PostgreSQL RFM segmentation and cohort retention.",
  "How does OptiMetrics detect hidden mobile conversion crashes in A/B tests?",
  "What insights were uncovered by the Olist Analytics Engine?",
  "Who is Arush Jain and what are his interests outside of coding?",
];
