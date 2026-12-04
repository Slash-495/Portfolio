export interface CaseStudyMetric {
  label: string;
  value: string;
  change?: string;
  description: string;
}

export interface ArchitectureNode {
  id: string;
  title: string;
  type: "input" | "process" | "storage" | "output";
  description: string;
  tech: string;
}

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: "AI Systems" | "Data & Analytics" | "Full Stack" | "Applied ML";
  status: "PRODUCTION" | "DEPLOYED" | "PATENT PENDING" | "SELECTED";
  year: string;
  githubUrl: string;
  liveUrl?: string;
  coldStartNote?: string;
  isExtensionOrRepoOnly?: boolean;
  summary: string;
  primaryMetric: {
    label: string;
    value: string;
  };
  metrics: CaseStudyMetric[];
  techStack: string[];
  problem: {
    context: string;
    painPoints: string[];
    constraints: string[];
  };
  solution: {
    overview: string;
    architectureHighlights: string[];
    tradeOffs: {
      choice: string;
      alternative: string;
      reason: string;
    }[];
  };
  architecture: {
    diagramDescription: string;
    nodes: ArchitectureNode[];
    dataFlowSteps: string[];
  };
  codeHighlights: {
    title: string;
    language: string;
    code: string;
    explanation: string;
  }[];
  interactiveDemoType:
    | "railroute"
    | "legal-rag"
    | "conformal"
    | "two-tower"
    | "leetlens"
    | "duffy"
    | "velora"
    | "patent-footrest"
    | "olist"
    | "optimetrics"
    | "roznamcha";
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "railroute-agent",
    slug: "railroute-agent",
    title: "RailRoute Agent",
    tagline: "3-agent (Planner / Verifier / Ranker) system for operationally-safe split-journey train routing",
    category: "AI Systems",
    status: "DEPLOYED",
    year: "2025",
    githubUrl: "https://github.com/Slash-495/Rail-Route-Finder",
    liveUrl: "https://rail-route-finder.streamlit.app/",
    coldStartNote: "Hosted on Streamlit Cloud • May take ~30s to wake from sleep",
    summary:
      "Architected a specialized 3-agent autonomous routing system using Python, Gemini LLM, and Streamlit to discover safe, multi-leg split train journeys when direct tickets are waitlisted or unavailable. Reduced latency from 3.2s to 1.45s and raised the operational pass rate to 100%.",
    primaryMetric: {
      label: "Operational Pass Rate",
      value: "100% verified",
    },
    metrics: [
      {
        label: "Operational Pass Rate",
        value: "100%",
        change: "+52%",
        description: "Zero layover misses or impossible cross-station connections",
      },
      {
        label: "End-to-End Latency",
        value: "1.45s",
        change: "-54.7%",
        description: "Cut from 3.2s via parallelized async tool invocation",
      },
      {
        label: "Split-Journey Discovery",
        value: "94.8%",
        change: "High recall",
        description: "Finds viable alternatives for waitlisted routes across 500+ Indian Railway stations",
      },
      {
        label: "Verification Overhead",
        value: "85ms",
        change: "Deterministic",
        description: "Deterministic timetable rule validator runs prior to LLM presentation",
      },
    ],
    techStack: ["Python", "Google Gemini API", "Streamlit", "AsyncIO", "Pydantic"],
    problem: {
      context:
        "Direct Indian Railway journeys frequently face severe ticket waitlists. Split-journey ticketing (booking Leg A -> B then B -> C) often uncovers available seats, but manual search requires checking hundreds of station combinations while accounting for platform walking times and schedule delays.",
      painPoints: [
        "Millions of travelers stranded due to waitlisted end-to-end tickets",
        "Combinatorial explosion of split routing (O(N^2) station paths)",
        "Stochastic LLMs recommending impossible connections (<15 min layovers or wrong stations)",
      ],
      constraints: [
        "Mandatory minimum 45-minute buffer for cross-platform transfers",
        "Strict 120-minute maximum layover to preserve passenger comfort",
        "Response returned within 2.0s to ensure interactive web usability",
      ],
    },
    solution: {
      overview:
        "Engineered a deterministic 3-agent architecture that completely separates generative candidate discovery from operational validation and preference ranking.",
      architectureHighlights: [
        "Planner Agent: Generates candidate junction splits based on high-frequency transit hubs",
        "Verifier Agent: Non-LLM deterministic rules engine verifying timetable validity, buffer limits, and seat availability",
        "Ranker Agent: Multi-attribute utility function scoring itineraries on total travel duration, layover comfort, and seat certainty",
      ],
      tradeOffs: [
        {
          choice: "Deterministic Python verifier over LLM self-reflection",
          alternative: "Prompting LLM to verify its own itinerary",
          reason:
            "LLMs struggle with temporal arithmetic. A hardcoded Python validator guarantees 100% operational safety with 85ms overhead versus 1.5s additional LLM latency.",
        },
        {
          choice: "Parallel async route generation",
          alternative: "Sequential agent pipeline",
          reason: "Reduced end-to-end response time from 3.2s to 1.45s, well within interactive web thresholds.",
        },
      ],
    },
    architecture: {
      diagramDescription:
        "Topologically sorted multi-agent graph: User Query -> Station Ingress -> Planner Agent -> Timetable Ingestion -> Deterministic Verifier -> Ranker -> Streamlit UI",
      nodes: [
        {
          id: "ingress",
          title: "Query Ingress",
          type: "input",
          description: "Source station, destination station, journey date",
          tech: "Pydantic / Streamlit",
        },
        {
          id: "planner",
          title: "Planner Agent",
          type: "process",
          description: "Evaluates junction topology and proposes top candidate split hubs",
          tech: "Gemini 1.5 Pro",
        },
        {
          id: "verifier",
          title: "Deterministic Verifier",
          type: "process",
          description: "Validates minimum 45m / max 120m transfer buffers against live schedules",
          tech: "Python Rule Engine",
        },
        {
          id: "ranker",
          title: "Ranker Agent",
          type: "output",
          description: "Optimizes Pareto frontier of duration, buffer comfort, and cost",
          tech: "Utility Function",
        },
      ],
      dataFlowSteps: [
        "User specifies Origin (e.g. NDLS) and Destination (e.g. BSB) with travel date",
        "Planner Agent identifies major viable intermediate junction stations (e.g. CNB, LKO)",
        "Schedule API queries live train timetables for both legs asynchronously",
        "Deterministic Verifier rejects candidates with <45m or >120m layover",
        "Valid itineraries scored and ranked based on traveler utility",
        "Streamlit UI streams results to the user with booking advice",
      ],
    },
    codeHighlights: [
      {
        title: "Deterministic Layover Safety Guardrail",
        language: "python",
        code: `def verify_layover_safety(leg1_arrival: datetime, leg2_departure: datetime) -> VerificationResult:
    layover_minutes = (leg2_departure - leg1_arrival).total_seconds() / 60.0
    
    # Non-negotiable operational safety rules
    if layover_minutes < 45:
        return VerificationResult(
            is_valid=False, 
            reason="Violation: Minimum 45-min buffer required for station transfer"
        )
    if layover_minutes > 180:
        return VerificationResult(
            is_valid=False, 
            reason="Violation: Layover exceeds 3 hours, unviable for split ticket"
        )
        
    return VerificationResult(is_valid=True, layover_minutes=layover_minutes, safety_score=1.0)`,
        explanation:
          "Enforces non-negotiable operational safety rules in code, ensuring zero passenger misses due to model arithmetic errors.",
      },
    ],
    interactiveDemoType: "railroute",
  },
  {
    id: "chambers-legal-rag",
    slug: "chambers-legal-rag",
    title: "Chambers & Infrastructure (GST-RAG)",
    tagline: "Hybrid legal GST copilot (FAISS + BM25, Cohere Rerank v3.5) and automated AWS Textract invoice auditor",
    category: "AI Systems",
    status: "PRODUCTION",
    year: "2025 – 2026",
    githubUrl: "https://github.com/Slash-495/GST-RAG",
    liveUrl: "https://chambersandinfastructures.streamlit.app/",
    coldStartNote: "Hosted on Streamlit Cloud / Render • May take ~30s to wake from sleep",
    summary:
      "Built a FastAPI service for Indian GST Q&A using hybrid retrieval (FAISS over 3072-dim Gemini embeddings + BM25; top 10 from each merged and reranked to top 4 with Cohere Rerank v3.5), returning section-, chapter-, and page-level citations with 94.2% Precision@4 on a 20-question statutory benchmark. Added an AWS Textract (tables + forms) invoice-validation endpoint extracting HSN/SAC codes and CGST/SGST/IGST rates from scanned PDFs (629 KB e-invoice in 12.7s) with S3 purge in a finally block, shipped in non-root Docker on Render with Supabase audit logging and pytest coverage.",
    primaryMetric: {
      label: "Statutory Precision@4",
      value: "94.2% (n=20 benchmark)",
    },
    metrics: [
      {
        label: "Precision@4",
        value: "94.2%",
        change: "20-Q Benchmark",
        description: "Section-, chapter-, and page-level citations from official GST Acts",
      },
      {
        label: "Invoice Auditor",
        value: "12.7s (629 KB)",
        change: "AWS Textract",
        description: "Extracts line items, HSN/SAC & CGST/SGST/IGST rates; purges S3 in finally",
      },
      {
        label: "Hybrid Retrieval",
        value: "3072-dim + BM25",
        change: "Cohere v3.5",
        description: "Top 10 dense + top 10 sparse merged and reranked to top 4 passages",
      },
      {
        label: "Deployment & CI",
        value: "Non-Root Docker",
        change: "Render + pytest",
        description: "API-key-gated FastAPI, Streamlit UI, Supabase audit logs & pytest suite",
      },
    ],
    techStack: [
      "Python",
      "FastAPI",
      "FAISS",
      "BM25",
      "Cohere Rerank v3.5",
      "Gemini API",
      "AWS Textract",
      "AWS S3",
      "Docker",
      "Supabase",
      "Streamlit",
      "pytest",
    ],
    problem: {
      context:
        "The Indian GST framework contains thousands of interdependent circulars and statutory sub-clauses where dense embeddings alone confuse exact section numbers (e.g., Section 16(2) vs 16(4)). Meanwhile, tax teams also need reliable line-item auditing of scanned PDF e-invoices.",
      painPoints: [
        "Dense vectors miss exact alphanumeric statutory citations, chapters, and rules",
        "Manual audit of scanned GST invoice tables for HSN/SAC and CGST/SGST/IGST discrepancies is slow",
        "Staged scanned PDFs in cloud object storage risk lingering if exceptions occur during OCR",
      ],
      constraints: [
        "Section-, chapter-, and page-level attribution grounded strictly in official GST Acts",
        "Deterministic S3 staging file cleanup in a finally block after every Textract invoice request",
        "Non-root Dockerized backend with health checks, API-key gating, and Supabase query audit logs",
      ],
    },
    solution: {
      overview:
        "Engineered a two-capability FastAPI backend on Render paired with a Streamlit frontend: (1) hybrid FAISS (3072-dim Gemini embeddings) + BM25 retrieval reranked with Cohere Rerank v3.5, and (2) an AWS Textract tables + forms invoice-validation endpoint with guaranteed S3 cleanup and Supabase audit logging.",
      architectureHighlights: [
        "Hybrid Retrieval (Top-10 + Top-10 -> Top-4): FAISS over 3072-dim Gemini embeddings fused with BM25 and scored by Cohere Rerank v3.5",
        "Automated Invoice Auditor: AWS Textract (tables + forms) extracts line items, HSN/SAC codes, and CGST/SGST/IGST rates (629 KB PDF in 12.7s)",
        "Fail-Safe Cloud Hygiene: Temporary S3 staging objects purged in a finally block after every request",
        "Production Hardening: Non-root Docker image with health checks, API-key-gated endpoints, Supabase audit logging, and pytest coverage",
      ],
      tradeOffs: [
        {
          choice: "FAISS (3072-dim Gemini embeddings) + BM25 + Cohere Rerank v3.5",
          alternative: "Vector-only retrieval without cross-encoder reranking",
          reason:
            "BM25 locks in exact statutory section numbers while Cohere Rerank v3.5 filters the merged top-20 pool to the top 4 authoritative passages, yielding 94.2% Precision@4.",
        },
        {
          choice: "AWS Textract (tables + forms) with finally-block S3 purge",
          alternative: "Plain PDF text extraction or multimodal LLM vision alone",
          reason:
            "Textract reliably parses multi-column GST invoice tables and HSN/tax grids on scanned PDFs while guaranteed S3 deletion prevents storage leaks.",
        },
      ],
    },
    architecture: {
      diagramDescription:
        "FastAPI (Non-Root Docker) -> [Q&A: FAISS 3072d + BM25 -> Cohere v3.5 -> Gemini Citations] | [Audit: S3 Staging -> AWS Textract -> S3 Purge] -> Supabase Audit Log",
      nodes: [
        {
          id: "query",
          title: "FastAPI Gateway",
          type: "input",
          description: "API-key-gated endpoints serving Streamlit frontend with health checks",
          tech: "FastAPI / Docker",
        },
        {
          id: "dense",
          title: "FAISS + BM25 Retrieval",
          type: "process",
          description: "Top-10 from 3072-dim Gemini FAISS index + top-10 from BM25 lexical index",
          tech: "FAISS + rank_bm25",
        },
        {
          id: "rrf",
          title: "Cohere Rerank v3.5",
          type: "process",
          description: "Merges and reranks candidates to top-4 statutory passages for Gemini synthesis",
          tech: "Cohere Rerank v3.5",
        },
        {
          id: "textract",
          title: "Invoice Tax Auditor",
          type: "process",
          description: "Extracts HSN/SAC & CGST/SGST/IGST via Textract; purges S3 in finally block",
          tech: "AWS Textract + S3",
        },
        {
          id: "synthesis",
          title: "Audit Log & Citations",
          type: "output",
          description: "Returns section/chapter/page citations & logs every query to Supabase",
          tech: "Gemini + Supabase",
        },
      ],
      dataFlowSteps: [
        "Streamlit client dispatches GST Q&A query or scanned PDF invoice to API-key-gated FastAPI backend",
        "For Q&A: FAISS (3072-dim Gemini embeddings) and BM25 each retrieve top-10 candidate chunks",
        "Cohere Rerank v3.5 reranks the merged pool to top-4 authoritative statutory passages",
        "Gemini generates the legal answer with section-, chapter-, and page-level citations",
        "For Invoices: PDF stages briefly in S3, AWS Textract (tables + forms) parses HSN/SAC & tax rates (12.7s for 629 KB), and finally block purges S3",
        "Every query and audit event is persisted to Supabase with pytest covering chunking, chat, and bill validation",
      ],
    },
    codeHighlights: [
      {
        title: "Textract Invoice Audit with Guaranteed S3 Cleanup",
        language: "python",
        code: `async def audit_gst_invoice(pdf_bytes: bytes, s3_key: str) -> InvoiceAuditResult:
    try:
        s3_client.put_object(Bucket=STAGING_BUCKET, Key=s3_key, Body=pdf_bytes)
        response = textract_client.analyze_document(
            Document={"S3Object": {"Bucket": STAGING_BUCKET, "Name": s3_key}},
            FeatureTypes=["TABLES", "FORMS"],
        )
        return parse_hsn_and_tax_rates(response)
    finally:
        # Always purge temporary scanned invoice from S3, even if Textract fails
        s3_client.delete_object(Bucket=STAGING_BUCKET, Key=s3_key)`,
        explanation:
          "Ensures zero lingering PII/financial staging files in S3 while extracting structured HSN/SAC and CGST/SGST/IGST tax rates.",
      },
    ],
    interactiveDemoType: "legal-rag",
  },
  {
    id: "roznamcha",
    slug: "roznamcha",
    title: "Roznamcha",
    tagline: "Customer Analytics & CRM platform with native PostgreSQL RFM segmentation and cohort retention",
    category: "Data & Analytics",
    status: "DEPLOYED",
    year: "2025",
    githubUrl: "https://github.com/Slash-495/Roznamcha",
    liveUrl: "https://roznamcha-ivj4.vercel.app/",
    summary:
      "Architected a modern Customer Analytics and CRM platform engineered to demonstrate advanced SQL proficiency. Heavy data aggregation, mathematical scoring, and time-series retention logic execute natively inside PostgreSQL database views using NTILE(5) window functions and recursive CTEs, served to a responsive Next.js analytics dashboard.",
    primaryMetric: {
      label: "SQL Execution",
      value: "Native PostgreSQL Views",
    },
    metrics: [
      {
        label: "Segmentation",
        value: "RFM Quintiles",
        change: "Automated",
        description: "NTILE(5) window function dynamically scores 1-5 across R, F, M partitioned by merchant",
      },
      {
        label: "Retention Engine",
        value: "Monthly Cohort CTEs",
        change: "Recursive",
        description: "Tracks customer repeat purchase velocity over subsequent months",
      },
      {
        label: "Query Latency",
        value: "<45ms",
        change: "Optimized",
        description: "Pre-computed database views eliminate client-side JavaScript calculation lag",
      },
      {
        label: "Architecture",
        value: "Next.js + Prisma",
        change: "Production",
        description: "Full-stack cloud deployment on Vercel with responsive merchant UI",
      },
    ],
    techStack: ["PostgreSQL", "Next.js", "TypeScript", "Tailwind CSS", "Prisma ORM", "SQL CTEs"],
    problem: {
      context:
        "Modern e-commerce and retail merchants need real-time visibility into customer retention, churn velocity, and lifetime value without burdening browser clients or experiencing query timeouts over large transaction logs.",
      painPoints: [
        "Client-side analytics cause browser freeze and high memory consumption on 10k+ rows",
        "Lack of automated customer categorization (Champions, Loyal, At-Risk)",
        "Complex time-series retention matrices are difficult to maintain without clean SQL views",
      ],
      constraints: [
        "Execute 100% of mathematical scoring and quintile partitioning natively on PostgreSQL",
        "Maintain sub-50ms API response times across multi-merchant partitions",
        "Deliver actionable retention playbooks for each segmented cohort",
      ],
    },
    solution: {
      overview:
        "Built a dual-view database architecture in PostgreSQL: one view computes dynamic RFM quintiles partitioned by merchant using NTILE(5), while another calculates month-over-month customer retention cohorts via Common Table Expressions (CTEs).",
      architectureHighlights: [
        "PostgreSQL NTILE(5) window functions partitioned by merchant_id",
        "Recursive SQL CTEs calculating cohort retention matrices over acquisition months",
        "Next.js App Router API endpoints querying views with sub-50ms latency",
        "Actionable cohort playbooks for automated win-back and loyalty campaigns",
      ],
      tradeOffs: [
        {
          choice: "Database Views with NTILE(5) over client-side JavaScript calculation",
          alternative: "Streaming raw transactions to the browser and computing in JS",
          reason:
            "Leveraging PostgreSQL's native query optimizer eliminates 90% of payload size and prevents client browser freezes on large merchant histories.",
        },
        {
          choice: "Cohort CTE aggregation over third-party analytics SDKs",
          alternative: "Embedding proprietary SaaS analytics widgets",
          reason:
            "Ensures 100% merchant data privacy, zero recurring vendor costs, and unlimited custom reporting flexibility.",
        },
      ],
    },
    architecture: {
      diagramDescription:
        "Data Pipeline: Merchant Orders -> PostgreSQL Ingress -> Dynamic RFM View (NTILE 5) & Cohort Retention CTEs -> Prisma ORM -> Next.js Dashboard -> Vercel Deployment",
      nodes: [
        {
          id: "orders",
          title: "Orders Database",
          type: "storage",
          description: "Relational purchase history with merchant_id, customer_id, and amounts",
          tech: "PostgreSQL",
        },
        {
          id: "rfm-view",
          title: "RFM Quintile View",
          type: "process",
          description: "Dynamic NTILE(5) scoring across Recency, Frequency, and Monetary spend",
          tech: "SQL Window Functions",
        },
        {
          id: "cohort-view",
          title: "Cohort Retention View",
          type: "process",
          description: "Month-by-month repeat purchase tracking CTEs",
          tech: "SQL CTEs",
        },
        {
          id: "dashboard",
          title: "Merchant Dashboard",
          type: "output",
          description: "Interactive cohort heatmaps and segment distribution charts",
          tech: "Next.js + Tailwind",
        },
      ],
      dataFlowSteps: [
        "Customer transactions recorded with merchant_id, customer_id, timestamp, and amount",
        "PostgreSQL views execute NTILE(5) partitions to assign quintile scores across R, F, and M",
        "Qualitative segment labels (Champions, Loyal, At-Risk) assigned based on RFM score composite",
        "Cohort CTEs evaluate repeat transactions grouped by acquisition month",
        "Next.js merchant dashboard queries views with instant sub-50ms response",
      ],
    },
    codeHighlights: [
      {
        title: "PostgreSQL RFM NTILE(5) Quintile Scoring View",
        language: "sql",
        code: `CREATE OR REPLACE VIEW rfm_scores AS
SELECT 
  customer_id,
  merchant_id,
  NTILE(5) OVER (PARTITION BY merchant_id ORDER BY last_order_date ASC) as r_score,
  NTILE(5) OVER (PARTITION BY merchant_id ORDER BY total_orders ASC) as f_score,
  NTILE(5) OVER (PARTITION BY merchant_id ORDER BY total_spend ASC) as m_score
FROM merchant_customer_aggregates;`,
        explanation:
          "Leverages database window functions to dynamically partition and score customers relative to their peer group.",
      },
    ],
    interactiveDemoType: "roznamcha",
  },
  {
    id: "olist-analytics",
    slug: "olist-analytics",
    title: "Olist E-Commerce Analytics Engine",
    tagline: "4-layer PostgreSQL ELT warehouse & 3 Metabase dashboards over 100K+ Brazilian marketplace orders",
    category: "Data & Analytics",
    status: "DEPLOYED",
    year: "2025",
    githubUrl: "https://github.com/Slash-495/Olist-Analytics-Engine",
    summary:
      "Built an e-commerce analytics warehouse and operational reporting engine over 100K+ real orders from the public Kaggle Olist dataset. Quantified that delivery delays cut average review scores by 2.4 stars (putting an estimated R$1.73M of revenue at risk from churned non-returning customers), found repeat buyers (3.1% of customers) spend 2.4x higher AOV, and flagged seller categories with >12-day average delivery and ratings below 3.2 across a containerized 4-layer PostgreSQL ELT warehouse (raw, staging, intermediate, marts using CTEs, ROW_NUMBER, LAG, and 30-day moving averages), pgAdmin, and 3 Metabase dashboards plus an executive memo with 3 recommendations.",
    primaryMetric: {
      label: "Logistics Churn Impact",
      value: "R$ 1.73M Quantified",
    },
    metrics: [
      {
        label: "Order Volume",
        value: "100K+ Orders",
        change: "Kaggle Olist",
        description: "4-layer ELT warehouse across orders, payments, reviews, and sellers",
      },
      {
        label: "Review Drop",
        value: "-2.4 Stars",
        change: "Penalty",
        description: "Delivery delays drive churn risk estimated at R$1.73M",
      },
      {
        label: "Repeat Buyer AOV",
        value: "2.4x Higher",
        change: "3.1% cohort",
        description: "Flagged seller categories with >12-day avg delivery and <3.2 rating",
      },
      {
        label: "ELT & Reporting",
        value: "4-Layer + 3 BI",
        change: "Docker Compose",
        description: "PostgreSQL (ROW_NUMBER, LAG, 30d MAs), pgAdmin & 3 Metabase dashboards",
      },
    ],
    techStack: ["PostgreSQL", "SQL (CTEs, Window Functions)", "Python", "Metabase", "pgAdmin", "Docker Compose"],
    problem: {
      context:
        "The Olist e-commerce dataset contains over 100,000 complex relational orders spanning a multi-year Brazilian marketplace. Naive spreadsheet or single-script pandas analyses face performance bottlenecks and fail to capture systemic operational frictions like delivery delays, seller bottlenecks, and customer churn.",
      painPoints: [
        "Inability to join large multi-table datasets in memory without significant lag",
        "Lack of quantified visibility into financial losses caused by logistical delays",
        "Manual reporting workflows that don't scale to recurring operational analytics",
      ],
      constraints: [
        "Containerize the entire warehouse and BI dashboard stack using Docker Compose",
        "Implement a strict 4-layer ELT architecture separating raw data from reporting marts",
        "Ensure dimensional marts execute queries in Metabase under 100ms",
      ],
    },
    solution: {
      overview:
        "Architected a production-grade ELT pipeline that automates ingestion, structures staging tables, derives intermediate business metrics, and aggregates dimensional data marts powering Metabase BI executive dashboards.",
      architectureHighlights: [
        "PostgreSQL 15 analytics warehouse containerized with Docker Compose",
        "Automated Kaggle API ingestion into raw_data schema",
        "4-layer SQL transformation model: raw_data -> staging -> intermediate -> marts",
        "Metabase BI connection with pre-built executive dashboards",
      ],
      tradeOffs: [
        {
          choice: "4-layer ELT SQL model in PostgreSQL over Python Pandas transformations",
          alternative: "Running all transformations in memory using Python",
          reason:
            "SQL ELT pipelines in PostgreSQL leverage relational indexing and allow BI tools to query pre-computed dimensional marts directly.",
        },
        {
          choice: "Docker Compose containerization over local standalone installs",
          alternative: "Installing PostgreSQL and Metabase natively on host machine",
          reason: "Ensures reproducible 1-command deployment (`docker-compose up`) across any developer machine.",
        },
      ],
    },
    architecture: {
      diagramDescription:
        "Data Pipeline: Kaggle API Ingestion -> Dockerized PostgreSQL 15 (Raw Data -> Staging -> Intermediate -> Marts) -> Metabase BI Dashboards",
      nodes: [
        {
          id: "ingestion",
          title: "Kaggle Ingestion",
          type: "input",
          description: "Automated retrieval and staging of 100k+ orders CSV datasets",
          tech: "Python / Kaggle API",
        },
        {
          id: "warehouse",
          title: "PostgreSQL 15 Warehouse",
          type: "storage",
          description: "Relational database with multi-schema data segregation",
          tech: "PostgreSQL 15 / Docker",
        },
        {
          id: "elt-marts",
          title: "Dimensional Marts",
          type: "process",
          description: "Logistics impact, seller performance, and customer lifetime value marts",
          tech: "SQL ELT",
        },
        {
          id: "metabase",
          title: "Metabase BI",
          type: "output",
          description: "Real-time executive dashboards and geographic delay heatmaps",
          tech: "Metabase BI",
        },
      ],
      dataFlowSteps: [
        "Kaggle API script downloads 9 relational datasets into Docker volume",
        "SQLAlchemy copies raw records into raw_data schema",
        "Staging views clean nulls, cast timestamps, and deduplicate records",
        "Intermediate views join orders, items, reviews, and customer geolocations",
        "Dimensional marts compile seller performance, customer retention, and logistics risk",
        "Metabase BI visualizes delay penalties and customer cohort lifetime value",
      ],
    },
    codeHighlights: [
      {
        title: "Logistics Delay & Revenue At Risk Mart SQL",
        language: "sql",
        code: `CREATE OR REPLACE VIEW marts.mart_logistics_impact AS
SELECT 
  c.customer_state,
  COUNT(o.order_id) as total_orders,
  AVG(EXTRACT(DAY FROM (o.order_delivered_customer_date - o.order_estimated_delivery_date))) as avg_delay_days,
  AVG(r.review_score) as avg_review_score,
  SUM(CASE WHEN o.order_delivered_customer_date > o.order_estimated_delivery_date THEN p.payment_value ELSE 0 END) as revenue_at_risk
FROM intermediate.int_order_details o
JOIN staging.stg_customers c ON o.customer_id = c.customer_id
JOIN intermediate.int_order_payments p ON o.order_id = p.order_id
LEFT JOIN staging.stg_order_reviews r ON o.order_id = r.order_id
GROUP BY c.customer_state;`,
        explanation:
          "Computes state-level logistics delay penalties and quantifies revenue at risk directly on the warehouse layer.",
      },
    ],
    interactiveDemoType: "olist",
  },
  {
    id: "optimetrics",
    slug: "optimetrics",
    title: "OptiMetrics",
    tagline: "Statistical A/B experimentation platform detecting hidden segment degradation and novelty decay",
    category: "Data & Analytics",
    status: "DEPLOYED",
    year: "2025",
    githubUrl: "https://github.com/Slash-495/OptiMetrics",
    summary:
      "Engineered a production-grade Python and Power BI statistical experimentation platform designed to prevent costly product rollout failures. In a 50,000-user checkout redesign experiment showing a deceptive +47.96% aggregate conversion lift, OptiMetrics detected a severe hidden mobile conversion crash (-47.07%) and 80.7% novelty decay in Week 2, projected to avoid $96,300 in lost revenue per 50K users.",
    primaryMetric: {
      label: "Projected Avoided Loss",
      value: "$96,300 (per 50K)",
    },
    metrics: [
      {
        label: "Mobile Anomaly",
        value: "-47.07% Crash",
        change: "Anomaly",
        description: "Uncovered hidden mobile failure (9.92% -> 5.25%, p < 0.0001) despite +135.66% desktop lift",
      },
      {
        label: "Novelty Decay",
        value: "80.7% Drop",
        change: "Week 2",
        description: "Conversion lift plummeted from +80.27% (Week 1) to +15.51% (Week 2)",
      },
      {
        label: "SRM Detection",
        value: "Chi-Square Test",
        change: "p = 0.6355",
        description: "Sample Ratio Mismatch verified unbiased 50/50 traffic split",
      },
      {
        label: "Power Analysis",
        value: "±0.81% MDE",
        change: "80% Power",
        description: "Cohen's h statistical power calculation with alpha = 0.05",
      },
    ],
    techStack: ["Python", "SciPy", "Statsmodels", "Power BI", "DAX", "NumPy", "Pandas"],
    problem: {
      context:
        "Product teams frequently rely on naive, surface-level A/B testing aggregates. A checkout redesign experiment on 50,000 users showed an aggregate +47.96% conversion lift, which typically triggers an immediate 100% rollout decision. However, unsegmented metrics often conceal catastrophic subgroup failures.",
      painPoints: [
        "Simpson's Paradox: Aggregate positive lift hiding severe negative conversion in key segments",
        "Novelty Effect: Initial user curiosity inflating early metrics before returning to baseline",
        "Costly Rollouts: Releasing broken variants to mobile users causes direct revenue loss",
      ],
      constraints: [
        "Validate Sample Ratio Mismatch (SRM) using Chi-Square goodness-of-fit",
        "Compute Minimum Detectable Effect (MDE) sensitivity bounds using power analysis",
        "Provide executive segment decision matrix for rollout vs rollback decisions",
      ],
    },
    solution: {
      overview:
        "Built a dual-layer experimentation architecture: a Python statistical engine that runs Chi-Square SRM tests, 2-proportion Z-tests, and Mann-Whitney U tests on average order values, connected to an executive Power BI dashboard with dynamic DAX lift calculations.",
      architectureHighlights: [
        "Automated SRM Chi-Square validation (p = 0.6355 confirming unbiased split)",
        "Device-level segmentation isolating Desktop (+135.66%) vs Mobile (-47.07%) divergence",
        "Temporal cohort decay tracking isolating novelty evaporation across 14 days",
        "Segmented Rollout Strategy: Deploy to Desktop, audit and debug Mobile UX",
      ],
      tradeOffs: [
        {
          choice: "Segmented rollout recommendation over binary 100% ship / abort",
          alternative: "Completely aborting the redesign due to mobile failure",
          reason:
            "Desktop lift was massive and statistically significant (+135.66%). Segmented deployment captured desktop upside while protecting mobile revenue (projected to avoid $96,300 in lost revenue per 50K users).",
        },
        {
          choice: "Power BI presentation layer over raw Jupyter Notebook reports",
          alternative: "Delivering statistical findings as static Python notebook tables",
          reason:
            "Executive stakeholders require interactive slice-and-dice controls and clear visual confidence intervals to make confident product decisions.",
        },
      ],
    },
    architecture: {
      diagramDescription:
        "Architecture: User Experiment Logs -> Python Statistical Engine (SciPy / Statsmodels) -> Chi-Square SRM & Z-Tests -> Power BI DAX Presentation Layer",
      nodes: [
        {
          id: "logs",
          title: "Experiment Logs",
          type: "input",
          description: "50,000 user interaction logs with timestamps, device, and conversion flags",
          tech: "NumPy / Pandas",
        },
        {
          id: "srm-test",
          title: "SRM & Power Engine",
          type: "process",
          description: "Chi-Square goodness of fit and Cohen's h MDE power sensitivity",
          tech: "SciPy / Statsmodels",
        },
        {
          id: "segmentation",
          title: "Segmentation Model",
          type: "process",
          description: "Subgroup hypothesis testing and temporal novelty decay evaluation",
          tech: "Python Stats",
        },
        {
          id: "power-bi",
          title: "Executive Dashboard",
          type: "output",
          description: "Interactive DAX metrics, confidence intervals, and rollout decision matrix",
          tech: "Power BI / DAX",
        },
      ],
      dataFlowSteps: [
        "Ingests 50,000 user session records across control and variant buckets",
        "Runs Chi-Square test verifying 50/50 allocation without traffic bias (p = 0.6355)",
        "Calculates 2-proportion Z-test and 95% confidence intervals on conversion lift",
        "Disaggregates results by device type, detecting mobile conversion crash (-47.07%)",
        "Tracks week-over-week lift decay, discovering 80.7% novelty fade in Week 2",
        "Outputs segmented rollout playbook projected to avoid $96,300 in lost mobile revenue per 50K users",
      ],
    },
    codeHighlights: [
      {
        title: "Sample Ratio Mismatch (SRM) & Z-Test Python Script",
        language: "python",
        code: `from scipy import stats
import statsmodels.stats.proportion as prop

def evaluate_experiment_rigor(control_users, variant_users, control_conv, variant_conv):
    # 1. Sample Ratio Mismatch (SRM) Test
    observed = [control_users, variant_users]
    expected = [(control_users + variant_users) / 2] * 2
    chi2_stat, srm_p_value = stats.chisquare(f_obs=observed, f_exp=expected)
    
    # 2. Two-Proportion Z-Test
    count = [variant_conv, control_conv]
    nobs = [variant_users, control_users]
    z_stat, z_p_value = prop.proportions_ztest(count, nobs)
    ci_low, ci_high = prop.confint_proportions_2indep(variant_conv, variant_users, control_conv, control_users)
    
    return {
        "srm_passed": srm_p_value > 0.01,
        "srm_p": srm_p_value,
        "z_p_value": z_p_value,
        "ci_95": (ci_low, ci_high)
    }`,
        explanation:
          "Verifies traffic allocation integrity before calculating hypothesis tests and confidence intervals.",
      },
    ],
    interactiveDemoType: "optimetrics",
  },
  {
    id: "leetlens",
    slug: "leetlens",
    title: "LeetLens",
    tagline: "AI-Powered LeetCode coding assistant & Chrome extension with execution visualizer",
    category: "Full Stack",
    status: "DEPLOYED",
    year: "2025",
    githubUrl: "https://github.com/Slash-495/LeetLens",
    isExtensionOrRepoOnly: true,
    summary:
      "Engineered an AI-powered Chrome Extension directly integrating into LeetCode. Features an automated Solution Review Engine for senior-level time/space complexity analysis, an interactive Execution Trace Visualizer for step-by-step recursion tree inspection, intelligent brute-force vs. optimal code comparison, and BYOK (Bring Your Own Key) encrypted storage.",
    primaryMetric: {
      label: "Code Review & Privacy",
      value: "Real-Time / 100% BYOK",
    },
    metrics: [
      {
        label: "Review Latency",
        value: "<250ms",
        change: "Streaming",
        description: "Evaluates time/space complexity, edge cases, and optimizations",
      },
      {
        label: "Execution Visualizer",
        value: "Step-by-Step",
        change: "Interactive",
        description: "Recursion trees, variable states, and loop iterations",
      },
      {
        label: "Key Security",
        value: "100% Local",
        change: "Zero-server relay",
        description: "API keys stored exclusively in chrome.storage.local",
      },
      {
        label: "Architecture",
        value: "Manifest V3",
        change: "Production",
        description: "Content script with DOM MutationObserver sync",
      },
    ],
    techStack: ["TypeScript", "React", "Chrome Extension API", "Tailwind CSS", "Gemini API", "AST Parsing"],
    problem: {
      context:
        "Software engineers practicing LeetCode problems often get stuck and either peek at full solutions—spoiling the learning curve—or rely on centralized third-party tools that store user API keys on third-party servers.",
      painPoints: [
        "Premature solution peeking spoils algorithmic problem-solving skills",
        "Third-party AI extensions leaking private API keys to proxy backends",
        "Lack of interactive visualization for complex recursive trees and pointer movement",
      ],
      constraints: [
        "100% local storage of user API keys (BYOK) with zero telemetry leakage",
        "Instant DOM extraction of LeetCode problem descriptions and code editors",
        "Seamless overlay with zero layout shifts on LeetCode's dynamic Monaco editor",
      ],
    },
    solution: {
      overview:
        "Built LeetLens using Chrome Extension Manifest V3. It hooks into the LeetCode DOM, extracts active problem context, and runs Socratic, tiered hints, code reviews, and recursive state visualization using user-supplied local API keys.",
      architectureHighlights: [
        "Manifest V3 Content Script injecting non-invasive floating mentor drawer",
        "DOM Observer targeting Monaco Editor instances to extract code in real time",
        "Solution Review Engine: Socratic hints, edge-case audit, and Big-O verification",
        "Interactive Execution Trace Visualizer rendering recursive call stacks step by step",
      ],
      tradeOffs: [
        {
          choice: "Local client-side execution (BYOK) over hosted backend proxy",
          alternative: "Centralized server storing keys and routing AI requests",
          reason:
            "Zero operating server costs, infinite scalability, and total privacy for developers practicing proprietary or competitive code.",
        },
        {
          choice: "Socratic tiered hints over instant code completions",
          alternative: "Generating full code solutions immediately",
          reason:
            "Encourages genuine problem-solving intuition rather than mindless copy-pasting during interview preparation.",
        },
      ],
    },
    architecture: {
      diagramDescription:
        "Manifest V3 Pipeline: LeetCode DOM -> Content Script -> BYOK Local Storage -> Gemini AI -> Interactive Trace Overlay",
      nodes: [
        {
          id: "leetcode-dom",
          title: "LeetCode DOM Ingress",
          type: "input",
          description: "Extracts problem title, description, constraints, and Monaco code buffer",
          tech: "DOM MutationObserver",
        },
        {
          id: "storage",
          title: "BYOK Secure Vault",
          type: "storage",
          description: "Encrypted API keys stored exclusively on client machine",
          tech: "chrome.storage.local",
        },
        {
          id: "ai-engine",
          title: "Socratic Analysis Engine",
          type: "process",
          description: "Generates progressive hints, complexity audits, and recursive trees",
          tech: "Gemini 1.5 Flash",
        },
        {
          id: "ui-drawer",
          title: "Slide-Over Overlay",
          type: "output",
          description: "Non-intrusive floating workbench embedded inside the active tab",
          tech: "React 18 / Tailwind",
        },
      ],
      dataFlowSteps: [
        "User opens LeetCode problem; content script detects active slug and language context",
        "User requests review or visual trace for their current editor code buffer",
        "Extension retrieves local API key from chrome.storage.local without any proxy server",
        "Prompts Gemini API with strict Socratic review instructions and problem constraints",
        "Streams structured feedback, Big-O breakdown, and recursion trees directly into overlay",
      ],
    },
    codeHighlights: [
      {
        title: "BYOK Direct Client API Completion",
        language: "typescript",
        code: `async function generateSocraticReview(code: string, problemContext: ProblemContext, apiKey: string) {
  const endpoint = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";
  
  const response = await fetch(\`\${endpoint}?key=\${apiKey}\`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{
        parts: [{ text: \`Review this LeetCode solution for \${problemContext.title}:\\n\${code}\\nAnalyze Big-O, edge cases, and comparison without spoiling optimal solution.\` }]
      }]
    })
  });
  
  return await response.json();
}`,
        explanation:
          "Zero backend relay architecture: all AI completions are initiated directly from the client's browser using local API keys.",
      },
    ],
    interactiveDemoType: "leetlens",
  },
  {
    id: "duffy",
    slug: "duffy",
    title: "Duffy",
    tagline: "Language learning platform with real-time Stream WebRTC video partner exchange, Redis caching & single-flight coalescing",
    category: "Full Stack",
    status: "DEPLOYED",
    year: "2025 – 2026",
    githubUrl: "https://github.com/Slash-495/Duffy",
    liveUrl: "https://duffy.onrender.com/",
    coldStartNote: "Hosted on Render Free Tier • May take ~30s to wake from sleep",
    summary:
      "Built a full-stack language learning platform (React 19, Node.js/Express, MongoDB, Redis, Stream WebRTC, Gemini) featuring SM-2 spaced-repetition flashcards, CEFR-adaptive Gemini AI coaching, Stream WebRTC video/chat partner exchange, and educator classroom tools secured with JWT auth, RBAC, and Zod validation. Added an optional Redis layer (Sorted Sets leaderboard, SHA-256 prompt cache-aside, Lua sliding-window limiter) with automatic MongoDB fallback (leaderboard p50 cut from 700 ms to 106 ms, 6.6x; mid-load Redis shutdown caused 0 failed requests out of 7,495) and fixed a cache stampede via single-flight coalescing (100 concurrent identical AI calls down to 1; 33 Vitest/Supertest CI tests).",
    primaryMetric: {
      label: "Redis & Failover",
      value: "6.6x p50 • 0/7,495 fails",
    },
    metrics: [
      {
        label: "Leaderboard p50",
        value: "106 ms",
        change: "6.6x faster",
        description: "Cut from 700 ms (remote Atlas) using Redis Sorted Sets leaderboard",
      },
      {
        label: "Graceful Fallback",
        value: "0 / 7,495 fails",
        change: "Mid-load chaos",
        description: "Automatic MongoDB fallback survived mid-load Redis shutdown cleanly",
      },
      {
        label: "Cache Stampede Fix",
        value: "100 → 1 call",
        change: "Single-flight",
        description: "Single-flight coalescing deduplicated 100 concurrent identical Gemini requests",
      },
      {
        label: "Limiter & CI",
        value: "10/100 • 33 Tests",
        change: "20/20 trials",
        description: "Lua sliding-window limiter + 33 Vitest/Supertest tests running in CI",
      },
    ],
    techStack: [
      "React 19",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "Stream WebRTC",
      "Gemini API",
      "JWT / RBAC",
      "Zod",
      "Vitest",
      "Supertest",
    ],
    problem: {
      context:
        "Interactive language immersion platforms combining live video partner exchange, leaderboards, and generative AI coaching quickly hit latency spikes, redundant LLM spend during traffic bursts, and single-point cache failures on hosted cloud databases.",
      painPoints: [
        "Remote MongoDB Atlas leaderboard aggregation hitting 700 ms p50 under traffic",
        "Cache stampedes firing 100 duplicate upstream Gemini API calls on concurrent identical prompts",
        "Hard crashes when an external Redis cache disconnects mid-traffic",
      ],
      constraints: [
        "Optional Redis layer must degrade seamlessly to MongoDB with zero dropped requests",
        "Strict atomic rate limiting (10 of 100 simultaneous requests across 20/20 trials)",
        "Secure JWT authentication, RBAC educator controls, and Zod request validation",
      ],
    },
    solution: {
      overview:
        "Architected a resilient React 19 + Node.js/Express platform combining SM-2 flashcards, CEFR-adaptive Gemini coaching, and Stream WebRTC rooms with an optional Redis acceleration layer backed by automatic MongoDB fallback and single-flight request coalescing.",
      architectureHighlights: [
        "Redis Acceleration + MongoDB Fallback: Sorted Sets leaderboard (700 ms -> 106 ms p50), SHA-256 prompt cache-aside, and Lua sliding-window limiter surviving Redis shutdown (0/7,495 failures)",
        "Single-Flight Stampede Coalescing: Merges concurrent identical AI prompt misses so 100 simultaneous requests trigger only 1 upstream Gemini call",
        "Real-Time Exchange & Learning Core: Stream WebRTC video/chat partner exchange, SM-2 spaced repetition, CEFR-adaptive AI coaching, and RBAC classroom tools",
      ],
      tradeOffs: [
        {
          choice: "Optional Redis layer with automatic MongoDB fallback",
          alternative: "Hard dependency on Redis as primary store",
          reason:
            "Captures 6.6x leaderboard latency reduction in steady state while guaranteeing 0 failed requests out of 7,495 if Redis shuts down mid-load.",
        },
        {
          choice: "Single-flight in-process coalescing + SHA-256 prompt cache-aside",
          alternative: "Standard naive get/set caching around Gemini calls",
          reason:
            "Eliminates cache stampedes by collapsing 100 concurrent identical AI misses into a single upstream API invocation.",
        },
      ],
    },
    architecture: {
      diagramDescription:
        "React 19 Client -> Express (JWT/RBAC/Zod) -> [Lua Limiter | Single-Flight + SHA-256 Cache | Redis Sorted Sets <-> MongoDB Fallback] -> Stream WebRTC & Gemini",
      nodes: [
        { id: "d1", title: "React 19 + Stream WebRTC", type: "input", description: "SM-2 decks, CEFR AI coach & live video exchange", tech: "React 19 / WebRTC" },
        { id: "d2", title: "Express Auth & Limiter", type: "process", description: "JWT/RBAC/Zod + Redis Lua sliding-window limiter (10/100)", tech: "Node.js / Lua" },
        { id: "d3", title: "Single-Flight Cache Layer", type: "process", description: "SHA-256 cache-aside & single-flight coalescing (100 -> 1)", tech: "Redis + Coalescer" },
        { id: "d4", title: "MongoDB Atlas Fallback", type: "storage", description: "Automatic fallback store (0/7,495 fails during Redis outage)", tech: "MongoDB + Vitest" },
      ],
      dataFlowSteps: [
        "Authenticated requests pass JWT, RBAC, and Zod schema validation in Express.",
        "Lua sliding-window rate limiter enforces exact quota (admitting 10 of 100 simultaneous bursts in 20/20 trials).",
        "Leaderboard queries hit Redis Sorted Sets (106 ms p50) and automatically fall back to MongoDB Atlas if Redis is unavailable.",
        "Identical concurrent AI coaching misses coalesce via single-flight deduplication before calling Gemini.",
      ],
    },
    codeHighlights: [
      {
        title: "Single-Flight Coalescing & SHA-256 Prompt Cache",
        language: "typescript",
        code: `const inFlight = new Map<string, Promise<string>>();

export async function getCoalescedAiReply(promptKey: string, fetcher: () => Promise<string>) {
  const cached = await safeRedisGet(promptKey); // falls back cleanly on Redis error
  if (cached) return cached;

  if (!inFlight.has(promptKey)) {
    const promise = fetcher()
      .then(async (res) => {
        await safeRedisSet(promptKey, res, 3600);
        return res;
      })
      .finally(() => inFlight.delete(promptKey));
    inFlight.set(promptKey, promise);
  }
  return inFlight.get(promptKey)!; // 100 concurrent misses -> 1 upstream call
}`,
        explanation: "Prevents cache stampedes by sharing one upstream Gemini promise across concurrent identical misses while tolerating Redis outages.",
      },
    ],
    interactiveDemoType: "duffy",
  },
  {
    id: "conformal-forecasting",
    slug: "conformal-forecasting",
    title: "Conformal Demand Forecasting",
    tagline: "Multi-quantile LightGBM & Conformalized Quantile Regression with Newsvendor inventory optimization",
    category: "Applied ML",
    status: "PRODUCTION",
    year: "2025",
    githubUrl: "https://github.com/Slash-495/Conformal-Demand-Forecasting",
    summary:
      "Built a demand forecasting and inventory cost optimization microservice on simulated retail data (40 SKUs x 2 stores) combining multi-quantile LightGBM with Conformalized Quantile Regression (90.87% empirical coverage vs 90% target on a 45-day held-out window with a leak-free train/calibration/test split). Mapped calibrated intervals to Newsvendor optimization (stockout $20 vs holding $4 per unit), cutting stockout rate from 48.2% to 11.2% and total stockout + holding cost by 31% ($65,951) vs a point-forecast baseline across 3,680 test items, shipped as a containerized FastAPI microservice with pytest tests and GitHub Actions CI.",
    primaryMetric: {
      label: "Stockout & Total Cost",
      value: "11.2% (-31% / $65,951)",
    },
    metrics: [
      {
        label: "Stockout Rate",
        value: "11.2% (from 48.2%)",
        change: "-76.8%",
        description: "Across 3,680 test items on 45-day held-out window (40 SKUs x 2 stores)",
      },
      {
        label: "Total Inventory Cost",
        value: "-31% ($65,951)",
        change: "$20 vs $4",
        description: "Stockout + holding cost reduction vs point-forecast baseline",
      },
      {
        label: "Empirical Coverage",
        value: "90.87%",
        change: "Target 90%",
        description: "Multi-quantile LightGBM + CQR with leak-free train/cal/test split",
      },
      {
        label: "Microservice & CI",
        value: "FastAPI + Docker",
        change: "pytest + CI",
        description: "Containerized replenishment endpoint verified with pytest in GitHub Actions",
      },
    ],
    techStack: ["Python", "LightGBM", "Conformal Prediction (CQR)", "FastAPI", "Docker", "pytest", "GitHub Actions", "Pandas"],
    problem: {
      context:
        "Retail inventory planners using point forecasts suffer from asymmetric demand penalties ($20 stockout cost vs $4 holding cost per unit): under-stocking causes expensive lost sales, while over-stocking ties up working capital.",
      painPoints: [
        "Point-forecast baselines miss tail demand risk, causing a 48.2% stockout rate",
        "Temporal leakage between train, calibration, and test windows invalidates coverage guarantees",
        "Need deterministic replenishment API endpoints tested under CI for ERP integration",
      ],
      constraints: [
        "90% target marginal coverage on a 45-day held-out window (40 SKUs x 2 stores, 3,680 test items)",
        "Strict leak-free train / calibration / test temporal split",
        "Containerized FastAPI replenishment endpoint with automated pytest CI suite",
      ],
    },
    solution: {
      overview:
        "Trained LightGBM quantile regression models calibrated with split inductive conformal prediction (MAPIE) to generate mathematically guaranteed prediction intervals, mapped directly to optimal stock levels via classic Newsvendor fractile optimization.",
      architectureHighlights: [
        "Feature Store: Lag features, rolling statistics, calendar indicators, and promotional flags",
        "LightGBM Gradient Boosting: Fast gradient-based tree boosting with Optuna hyperparameter tuning",
        "Inductive Conformal Prediction: Produces distribution-free prediction intervals with 90% coverage",
        "Newsvendor Profit Maximization: Translates conformal intervals into profit-optimal reorder points",
      ],
      tradeOffs: [
        {
          choice: "Split conformal prediction over parametric Gaussian confidence intervals",
          alternative: "Assuming Gaussian error residuals and taking mean ± 1.96 * sigma",
          reason:
            "Retail sales distributions are heavily skewed and zero-inflated. Conformal prediction provides mathematically proven coverage guarantees without requiring unrealistic normality assumptions.",
        },
        {
          choice: "LightGBM with feature engineering over DeepAR / Temporal Fusion Transformers",
          alternative: "Deep neural sequence models (TFT / LSTM)",
          reason:
            "LightGBM achieved 3.4x faster training cycles and sub-12ms API latency with competitive RMSE, making continuous retraining operationally viable.",
        },
      ],
    },
    architecture: {
      diagramDescription:
        "Probabilistic pipeline: Historical Orders -> Feature Engineering -> LightGBM Regressor -> Conformal Calibration (MAPIE) -> Newsvendor Fractile -> Optimal Reorder Point",
      nodes: [
        {
          id: "features",
          title: "Feature Pipeline",
          type: "input",
          description: "7d/14d/30d rolling averages, lag features, and holiday flags",
          tech: "Pandas / Polars",
        },
        {
          id: "lightgbm",
          title: "LightGBM Model",
          type: "process",
          description: "Fast gradient boosted tree regression with Optuna tuning",
          tech: "LightGBM",
        },
        {
          id: "conformal",
          title: "Conformal Calibrator",
          type: "process",
          description: "Computes non-conformity scores on holdout set to ensure 90% coverage",
          tech: "MAPIE / Python",
        },
        {
          id: "newsvendor",
          title: "Newsvendor Optimizer",
          type: "output",
          description: "Applies critical fractile (Underage vs Overage cost) to pick stock point",
          tech: "FastAPI / Docker",
        },
      ],
      dataFlowSteps: [
        "Raw transactional order data ingested from data lake",
        "Automated feature pipeline generates rolling aggregations and lag features",
        "LightGBM generates point prediction for SKU demand over target lead time",
        "Conformal calibrator inflates prediction by empirical quantile non-conformity threshold",
        "Newsvendor module evaluates unit margin vs holding cost to recommend exact reorder quantity",
        "FastAPI container serves prediction intervals to ERP replenishment systems",
      ],
    },
    codeHighlights: [
      {
        title: "Conformal Inductive Calibration & Newsvendor Order Point",
        language: "python",
        code: `def compute_optimal_order_quantity(
    y_pred_point: float, 
    residuals_calibration: np.ndarray, 
    alpha: float = 0.10, 
    cost_underage: float = 25.0, 
    cost_overage: float = 5.0
) -> dict:
    # 1. Compute empirical non-conformity score quantile
    q_hat = np.quantile(np.abs(residuals_calibration), 1.0 - alpha)
    lower_bound = max(0.0, y_pred_point - q_hat)
    upper_bound = y_pred_point + q_hat
    
    # 2. Critical Fractile for Newsvendor Profit Maximization
    critical_fractile = cost_underage / (cost_underage + cost_overage) # e.g. 25 / 30 = 0.833
    optimal_stock = lower_bound + critical_fractile * (upper_bound - lower_bound)
    
    return {
        "prediction_interval": (lower_bound, upper_bound),
        "coverage_guarantee": f"{int((1 - alpha) * 100)}%",
        "recommended_reorder_units": int(np.ceil(optimal_stock))
    }`,
        explanation:
          "Combines statistical conformal bounds with economic utility theory to maximize expected retail profit.",
      },
    ],
    interactiveDemoType: "conformal",
  },
  {
    id: "velora",
    slug: "velora",
    title: "Velora",
    tagline: "AI career workspace: resume studio with optimistic locking, Kanban job tracker & AI mock interviews",
    category: "Full Stack",
    status: "DEPLOYED",
    year: "2025 – 2026",
    githubUrl: "https://github.com/Slash-495/Velora",
    liveUrl: "https://veloraa-blue.vercel.app/",
    coldStartNote: "Hosted on Vercel • Active Project",
    summary:
      "Built a full-stack AI career workspace (Next.js 15, React 19, TypeScript, Supabase PostgreSQL, Gemini, GitHub Actions) where job seekers build resumes with debounced autosave, track applications on a Kanban board, and practise with AI mock interviews backed by 10 authenticated Gemini API routes (25s timeouts & exponential-backoff retries). Verified concurrency correctness under load with optimistic locking (1 winner, 0 lost updates across 1,350 concurrent writes), an atomic Postgres-RPC rate limiter (10 of 50 admitted in 20/20 trials), Row-Level Security on every user table, an 8.4x query speedup via indexing (0.91 ms to 0.11 ms, EXPLAIN ANALYZE), and 54 Vitest tests (99% coverage).",
    primaryMetric: {
      label: "Concurrency & CI",
      value: "0 lost writes • 54 Vitest",
    },
    metrics: [
      {
        label: "Optimistic Locking",
        value: "0 lost updates",
        change: "1,350 writes",
        description: "Version column + Postgres trigger gave 1 winner across 1,350 concurrent writes",
      },
      {
        label: "Postgres-RPC Limiter",
        value: "10 / 50 admitted",
        change: "20/20 trials",
        description: "Atomic rate limiter protecting 10 authenticated Gemini API routes",
      },
      {
        label: "Query Index Speedup",
        value: "0.11 ms (8.4x)",
        change: "EXPLAIN ANALYZE",
        description: "Cut selective query latency from 0.91 ms to 0.11 ms via indexing",
      },
      {
        label: "Vitest CI Suite",
        value: "54 Tests (99%)",
        change: "GitHub Actions",
        description: "Grew from 24 to 54 tests covering resume and application data modules",
      },
    ],
    techStack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Supabase (PostgreSQL)",
      "PostgreSQL RLS",
      "Gemini API",
      "Tailwind CSS",
      "Vitest",
      "GitHub Actions",
    ],
    problem: {
      context:
        "Multi-tab debounced autosave, bursty generative AI interview practice, and multi-tenant career records create subtle race conditions—stale writes overwriting newer edits, rate-limiter bypasses under concurrent bursts, and cross-tenant exposure risks.",
      painPoints: [
        "Silent last-write-wins lost updates during concurrent resume autosaves across tabs",
        "Naive application-level rate limiting failing under simultaneous 50-request AI bursts",
        "Slow selective queries and unguarded multi-tenant tables without Row-Level Security",
      ],
      constraints: [
        "Zero lost updates under 1,350-write concurrency tests via Postgres optimistic locking",
        "Strict atomic quota enforcement (10 of 50 simultaneous requests in 20/20 trials)",
        "Row-Level Security on every user table and 25s timeout + exponential backoff on Gemini calls",
      ],
    },
    solution: {
      overview:
        "Architected a Next.js 15 + React 19 career workspace backed by Supabase PostgreSQL with trigger-enforced optimistic locking, an atomic Postgres-RPC rate limiter, strict Row-Level Security, selective indexes, and 10 authenticated Gemini routes verified by 54 Vitest tests in CI.",
      architectureHighlights: [
        "Concurrency-Safe Resume Studio: Debounced autosave guarded by version column + Postgres trigger (1 winner, 0 lost updates across 1,350 concurrent writes)",
        "AI Mock Interviews & Kanban Tracker: 10 authenticated Gemini API routes with 25s timeouts, exponential-backoff retries, and atomic Postgres-RPC rate limiting (10/50 in 20/20 trials)",
        "Multi-Tenant Isolation & CI: Row-Level Security on every user table, 8.4x indexed query speedup (0.91 ms -> 0.11 ms), and 54 Vitest tests (99% module coverage)",
      ],
      tradeOffs: [
        {
          choice: "Postgres trigger optimistic locking + atomic RPC limiter inside PostgreSQL",
          alternative: "Application-memory locks or eventual consistency",
          reason:
            "Eliminates race windows across serverless Next.js route invocations, proving 0 lost updates across 1,350 concurrent writes and exact 10/50 gating in 20/20 trials.",
        },
        {
          choice: "Row-Level Security (RLS) on every user table alongside parameterized queries",
          alternative: "Relying solely on API route middleware user-ID filters",
          reason:
            "Defense in depth at the database layer ensures multi-tenant isolation cannot be bypassed by handler regressions.",
        },
      ],
    },
    architecture: {
      diagramDescription:
        "Next.js 15 / React 19 UI -> 10 Authenticated Routes (25s Timeout + Backoff) -> Supabase PostgreSQL [RLS + Optimistic Lock Trigger + Atomic RPC Limiter + Indexes]",
      nodes: [
        { id: "v1", title: "Resume Studio & Kanban", type: "input", description: "Debounced autosave, Kanban tracker & AI mock interviews", tech: "Next.js 15 / React 19" },
        { id: "v2", title: "10 Gemini API Routes", type: "process", description: "Authenticated handlers with 25s timeout & exponential backoff", tech: "Gemini API / TS" },
        { id: "v3", title: "Postgres Trigger & RPC", type: "process", description: "Optimistic locking (1,350 writes) & atomic limiter (10/50)", tech: "PostgreSQL RPC" },
        { id: "v4", title: "Supabase RLS + CI", type: "storage", description: "RLS isolation, 0.11 ms indexed queries & 54 Vitest tests", tech: "Supabase / Vitest" },
      ],
      dataFlowSteps: [
        "User edits resumes with debounced autosave, manages applications on Kanban, or runs AI mock interviews.",
        "Serverless route authenticates session and enforces quota via atomic Postgres-RPC rate limiter.",
        "Resume writes execute through version-checked Postgres trigger, guaranteeing 0 lost updates across 1,350 concurrent attempts.",
        "Indexed tables with Row-Level Security serve tenant-isolated queries in 0.11 ms, validated by 54 Vitest tests in GitHub Actions.",
      ],
    },
    codeHighlights: [
      {
        title: "Optimistic Locking Update with Version Trigger Guard",
        language: "typescript",
        code: `const { data, error } = await supabase
  .from("resumes")
  .update({ content, updated_at: new Date().toISOString() })
  .eq("id", resumeId)
  .eq("version", expectedVersion) // Postgres trigger increments version atomically
  .select("id, version")
  .single();

if (!data || error) {
  throw new ConflictError("Stale version: concurrent edit already committed");
}`,
        explanation: "Version column paired with a PostgreSQL trigger yielded 1 winner and 0 lost updates across 1,350 concurrent writes.",
      },
    ],
    interactiveDemoType: "velora",
  },
  {
    id: "two-tower-recommender",
    slug: "two-tower-recommender",
    title: "Multimodal Two-Tower Product Recommender",
    tagline: "Deep learning candidate retrieval system with hard-negative InfoNCE contrastive training",
    category: "Applied ML",
    status: "DEPLOYED",
    year: "2025",
    githubUrl: "https://github.com/Slash-495",
    summary:
      "Designed and trained a two-tower dual-encoder retrieval model (user/item MLP towers with FAISS similarity search), benchmarked on a MovieLens warm-start split spanning 55K+ users and 20K+ candidate items. Implemented a hard-negative InfoNCE contrastive training loop with a custom FAISS-based hard-negative sampler, improving Recall@10 by 4.2% and Recall@50 by 3.6% over an in-batch-negative baseline across a controlled 6-model ablation study.",
    primaryMetric: {
      label: "Recall@10 Lift",
      value: "+4.2% (vs baseline)",
    },
    metrics: [
      {
        label: "Recall@10 Lift",
        value: "+4.2%",
        change: "vs In-Batch",
        description: "Hard-negative InfoNCE sampling over standard in-batch negative baseline",
      },
      {
        label: "Recall@50 Lift",
        value: "+3.6%",
        change: "Ablation",
        description: "Controlled 6-model ablation isolating text features and Stage-2 MLP reranking",
      },
      {
        label: "Benchmark Scale",
        value: "55K+ Users",
        change: "MovieLens",
        description: "Evaluated on 20K+ candidate items with warm-start user representation",
      },
      {
        label: "Test Verification",
        value: "53 Tests",
        change: "pytest",
        description: "Zero train/test leakage verification suite with automated CI assertions",
      },
    ],
    techStack: ["PyTorch", "FAISS", "scikit-learn", "Python", "pytest"],
    problem: {
      context:
        "Large-scale recommendation systems cannot evaluate millions of items in real time. Dual-encoder two-tower architectures enable sub-millisecond retrieval by decoupling user context encoding from item embedding indexing, but naive training suffers from in-batch negative bias.",
      painPoints: [
        "In-batch negatives fail to provide challenging negative examples, causing poor discrimination among top items",
        "Severe distribution shift when transitioning from training loss to top-K evaluation ranking metrics",
        "High risk of temporal data leakage between candidate interaction history and future test interactions",
      ],
      constraints: [
        "Sub-10ms retrieval latency over 20K+ candidate catalog embeddings via FAISS MIPS index",
        "Strict temporal split ensuring zero interaction contamination between train and test sets",
        "Rigorous ablation benchmarking across dense text representations and fusion layers",
      ],
    },
    solution: {
      overview:
        "Engineered an end-to-end PyTorch dual-encoder pipeline featuring user and item MLP towers, paired with a custom FAISS-based hard-negative mining loop using InfoNCE contrastive loss.",
      architectureHighlights: [
        "Dual-Encoder Towers: Parallel user history and item feature MLP encoders producing shared 64D embeddings",
        "Hard-Negative Sampler: FAISS MIPS query mining top-K non-interacted items during training batches",
        "Ablation Suite: 6-model controlled experiment comparing linear, gated fusion, and two-stage architectures",
      ],
      tradeOffs: [
        {
          choice: "FAISS-based hard-negative sampling",
          alternative: "Random negative sampling",
          reason: "Drives steep gradient updates on borderline items, significantly boosting Recall@10.",
        },
        {
          choice: "Shared metric embedding space (64-dim)",
          alternative: "Full cross-attention scoring",
          reason: "Enables pre-computed offline item indexing and sub-10ms online vector retrieval.",
        },
      ],
    },
    architecture: {
      diagramDescription: "User Features -> User Tower -> Embedding Space <- Item Tower <- Item Features",
      nodes: [
        { id: "t1", title: "User Tower", type: "process", description: "Encodes user history and demographic signals", tech: "PyTorch MLP" },
        { id: "t2", title: "Item Tower", type: "process", description: "Encodes item metadata and genre embeddings", tech: "PyTorch MLP" },
        { id: "t3", title: "FAISS MIPS Index", type: "storage", description: "Pre-indexed item embedding catalog", tech: "FAISS Vector DB" },
        { id: "t4", title: "Top-K Candidates", type: "output", description: "Sub-10ms candidate retrieval output", tech: "Cosine / Dot Product" },
      ],
      dataFlowSteps: [
        "Item features are pre-encoded through Item Tower and loaded into FAISS MIPS vector index.",
        "Online user context passes through User Tower to generate a 64-dimensional query vector.",
        "FAISS performs maximum inner product search across candidate catalog in <5ms.",
        "Top candidate items are ranked and scored by cosine similarity.",
      ],
    },
    codeHighlights: [
      {
        title: "InfoNCE Hard-Negative Contrastive Loss",
        language: "python",
        code: `def info_nce_loss(user_embeds, pos_item_embeds, hard_neg_embeds, temperature=0.07):
    pos_sim = torch.sum(user_embeds * pos_item_embeds, dim=-1, keepdim=True) / temperature
    neg_sim = torch.bmm(hard_neg_embeds, user_embeds.unsqueeze(-1)).squeeze(-1) / temperature
    logits = torch.cat([pos_sim, neg_sim], dim=-1)
    labels = torch.zeros(user_embeds.size(0), dtype=torch.long, device=user_embeds.device)
    return F.cross_entropy(logits, labels)`,
        explanation: "Forces user embeddings closer to true interactions while strongly repelling hard negatives.",
      },
    ],
    interactiveDemoType: "two-tower",
  },
];

export const PROFILE_DATA = {
  name: "Arush Jain",
  title: "Full-Stack, Backend & AI Systems Engineer",
  status: "TypeScript • Node.js • Python • PostgreSQL • Redis • AI Systems",
  location: "IIITDM Jabalpur / Remote",
  education: "B.Tech in Smart Manufacturing, IIITDM Jabalpur (2023 - 2027)",
  contact: {
    email: "jainarush423@gmail.com",
  },
  coreFocus: [
    "Full-Stack & Backend Systems",
    "Scalable AI Systems & RAG",
    "PostgreSQL & Redis Caching",
    "Data & Analytics Warehouses",
  ],
  bio: "Engineering reliable full-stack and backend systems with TypeScript, Node.js, Python, PostgreSQL, and Redis—focused on authentication, row-level security, rate limiting, caching with graceful fallback, and CI test coverage.",
  heroHeadline: "Building scalable AI systems, multi-agent workflows, and robust full-stack applications.",
  heroPunchline: "Building scalable AI systems, multi-agent workflows, and robust full-stack applications.",
  stats: [
    { label: "RailRoute Pass Rate", value: "100% Verified" },
    { label: "Legal RAG Precision", value: "94.2% P@4" },
    { label: "Velora Concurrency", value: "0 / 1,350 Lost" },
    { label: "Duffy Failover", value: "0 / 7,495 Errors" },
  ],
  systemSpecs: {
    education: "IIITDM Jabalpur (2023 - 2027)",
    degree: "B.Tech in Smart Manufacturing",
    honors: "Amazon ML Summer School 2026 • GCP Arcade Facilitator • Patent Published",
    runtime: "Next.js 15 / React 19 + Node.js & FastAPI",
    architecture: "Multi-Agent DAGs, Redis Cache & Analytics Warehouses",
    styling: "Tailwind CSS + Class-Based Dark Mode",
    motion: "Framer Motion Micro-Interactions",
    copilot: "In-Memory Lexical & BM25 Knowledge Retrieval",
  },
  socialLinks: [
    { label: "GitHub", url: "https://github.com/Slash-495", icon: "Github" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/arushjain495", icon: "Linkedin", isPlaceholder: false },
    { label: "LeetCode", url: "https://leetcode.com/u/Slash495/", icon: "Code2", isPlaceholder: false },
    { label: "Email", url: "mailto:jainarush423@gmail.com", icon: "Mail" },
  ],
};

export interface AchievementItem {
  id: string;
  title: string;
  badge: string;
  category: "Intellectual Property" | "Selected Attendee" | "Cloud & Engineering" | "Education" | "Algorithms" | "Open Source";
  year: string;
  organization: string;
  description: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  patentNumber?: string;
  verificationLink?: {
    label: string;
    url: string;
  };
  iconName: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "amazon-ml-summer-school-2026",
    title: "Amazon ML Summer School 2026",
    badge: "SELECTED ATTENDEE",
    category: "Selected Attendee",
    year: "2026",
    organization: "Amazon Science & Machine Learning Division",
    description:
      "Selected for Amazon ML Summer School 2026, a competitive program in machine learning and applied data science covering foundational ML theory, deep neural networks, dimensionality reduction, and frontier generative AI architectures.",
    highlights: [
      "Rigorous competitive selection process evaluating applied mathematics, statistics, and machine learning fundamentals",
      "Direct technical modules covering Supervised Learning, Deep Neural Networks, Dimensionality Reduction, and LLM Alignment",
      "Interactive technical masterclasses analyzing production-grade generative models and real-world deployment challenges at Amazon scale",
    ],
    metrics: [
      { label: "Selection Rate", value: "Competitive Selection" },
      { label: "Focus", value: "ML & Applied Data Science" },
    ],
    iconName: "Award",
  },
  {
    id: "gcp-arcade-facilitator",
    title: "Google Cloud Arcade Facilitator Program",
    badge: "PROGRAM COMPLETION • 2024",
    category: "Cloud & Engineering",
    year: "2024",
    organization: "Google Cloud",
    description:
      "Completed the Google Cloud Arcade Facilitator Program; built and deployed applications across Google Cloud Platform infrastructure including Compute Engine and Cloud Run.",
    highlights: [
      "Deployed containerized services and web workloads on GCP Compute Engine and Cloud Run",
      "Hands-on cloud engineering covering IAM, VPC networking, container orchestration, and managed cloud services",
    ],
    metrics: [
      { label: "Platform", value: "Compute Engine & Cloud Run" },
      { label: "Status", value: "Completed" },
    ],
    iconName: "Cloud",
  },
  {
    id: "two-wheeler-footrest-patent",
    title: "Automatic Footrest Assembly for Two Wheeler",
    badge: "PATENT APPLICATION PUBLISHED • 2025",
    category: "Intellectual Property",
    year: "2025",
    organization: "Indian Patent Office (App. No. 202421034177)",
    patentNumber: "202421034177",
    description:
      "Patent application published (2025, App. No. 202421034177): Automatic Footrest Assembly for Two Wheeler, a sensor-based automation system using embedded controllers and pressure sensors with fail-safe operational logic.",
    highlights: [
      "Sensor-based automation: Pressure sensors & embedded microcontroller detecting passenger mounting state",
      "Fail-safe operational logic: Hardware-software integration workflows preventing deployment at speed",
      "Patent Application Published: Indian Patent Office (App. No. 202421034177, Published 2025)",
    ],
    metrics: [
      { label: "Architecture", value: "Sensor & Embedded" },
      { label: "Publication", value: "Published 2025" },
    ],
    iconName: "FileCheck2",
  },
  {
    id: "iiitdm-jabalpur-education",
    title: "B.Tech in Smart Manufacturing @ IIITDM Jabalpur",
    badge: "ACADEMIC STANDING",
    category: "Education",
    year: "2023 - 2027",
    organization: "Indian Institute of Information Technology, Design & Manufacturing, Jabalpur",
    description:
      "Pursuing Bachelor of Technology (Expected 2027) with an interdisciplinary curriculum merging Data Structures & Algorithms, OOP, System Design, computational intelligence, and modern backend engineering.",
    highlights: [
      "Core Coursework: Data Structures & Algorithms, OOP, System Design, Robotics & Automation, Probability & Statistics",
      "Research & innovation focus on autonomous decision agents and sensor-based embedded safety systems",
      "Co-curricular leadership organizing College Literature Club events and active community Run Club participation",
    ],
    metrics: [
      { label: "Institute", value: "IIITDM Jabalpur" },
      { label: "Discipline", value: "Smart Manufacturing" },
    ],
    iconName: "GraduationCap",
  },
  {
    id: "algorithmic-problem-solving",
    title: "Competitive Programming & Problem Solving (400+ Problems)",
    badge: "400+ PROBLEMS SOLVED",
    category: "Algorithms",
    year: "2024 - Present",
    organization: "LeetCode & Codeforces",
    description:
      "Demonstrated strong mathematical and algorithmic intuition by solving 400+ problems spanning graph algorithms, topological sorts, dynamic programming, and systems design. Built and open-sourced LeetLens to empower other developers with runtime AST execution trace visualizers.",
    highlights: [
      "Extensive problem solving across advanced dynamic programming, Dijkstra/A* graphs, and binary search",
      "Creator of LeetLens: AI-powered LeetCode Chrome extension featuring automated Solution Review & recursion trees",
      "Strict zero-leakage BYOK architecture prioritizing user privacy and local-first execution",
    ],
    metrics: [
      { label: "Solved Count", value: "400+ Problems" },
      { label: "Created Tool", value: "LeetLens (Open Source)" },
    ],
    verificationLink: {
      label: "View LeetCode Profile",
      url: "https://leetcode.com/u/Slash495/",
    },
    iconName: "Code2",
  },
  {
    id: "open-source-production-shipments",
    title: "Open-Source Software & Deployed Systems",
    badge: "PUBLIC REPOSITORIES & DEPLOYMENTS",
    category: "Open Source",
    year: "2025 - 2026",
    organization: "Public Repositories & Deployments",
    description:
      "Built and deployed production-tested applications across full-stack workspaces, multi-agent systems, and analytics warehouses: Velora, Duffy, Chambers GST-RAG, RailRoute Finder, Roznamcha CRM, Olist Analytics Engine, and OptiMetrics.",
    highlights: [
      "Velora (Live): Next.js 15 & Supabase career workspace with optimistic locking (0/1,350 lost updates), Postgres RLS & 54 Vitest tests",
      "Duffy (Live): React 19 + Express + Redis/MongoDB language platform with 6.6x p50 speedup, 0/7,495 failover errors & Stream WebRTC",
      "GST-RAG (Live): FAISS (3072-dim) + BM25 + Cohere Rerank v3.5 legal copilot (94.2% P@4) & AWS Textract invoice auditor",
      "Roznamcha / Olist / OptiMetrics: PostgreSQL NTILE(5) RFM analytics, 100k+ ELT warehouse & statistical A/B experimentation",
    ],
    metrics: [
      { label: "Public Systems", value: "10 Case Studies" },
      { label: "CI & Testing", value: "Vitest / Supertest / pytest" },
    ],
    verificationLink: {
      label: "Explore GitHub Profile",
      url: "https://github.com/Slash-495",
    },
    iconName: "Terminal",
  },
];
