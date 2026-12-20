export type ProjectCategory =
  "LLM & RAG" | "Agents & MCP" | "NLP" | "Computer Vision" | "Applied ML" | "Client Work";

export const projectCategories: readonly ProjectCategory[] = [
  "LLM & RAG",
  "Agents & MCP",
  "NLP",
  "Computer Vision",
  "Applied ML",
  "Client Work",
] as const;

export interface Project {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  typeLabel: string;
  timeline?: string;
  oneLiner: string;
  stack: string[];
  headlineMetrics: string[];
  bullets: string[];
  challenges?: string[];
  note?: string;
  featured?: boolean;
  // TODO: Fill in GitHub repository and live demo URLs when shared. Buttons stay hidden while empty.
  github: string;
  demo: string;
}

export const projects: Project[] = [
  {
    slug: "voice-multilingual-rag",
    index: "01",
    title: "Voice-Enabled Multilingual RAG Pipeline",
    shortTitle: "Multilingual Voice RAG",
    category: "LLM & RAG",
    typeLabel: "Solo · HH Goa 2026 Task 2",
    timeline: "Aug 2026",
    oneLiner:
      "Voice-first multilingual RAG over ~300K chunks in English, Hindi, and Marathi with Sarvam STT, multilingual-E5, LanceDB IVF-PQ, and Groq.",
    stack: [
      "Python",
      "FastAPI",
      "SSE",
      "LanceDB",
      "multilingual-E5-base",
      "ONNX",
      "Sarvam AI STT",
      "Groq API",
      "tenacity",
      "Render",
    ],
    headlineMetrics: [
      "~300K chunks",
      "~125 ms P50 retrieval",
      "108→32 ms filtered",
      "EN · HI · MR",
    ],
    bullets: [
      "Built a solo voice-first RAG pipeline (Browser WebM/Opus → Sarvam AI saaras:v4 STT → Devanagari language detection → multilingual-E5-base 768-d embeddings → LanceDB IVF-PQ → Groq openai/gpt-oss-20b streaming over SSE) using ai4bharat/MSMARCO-XI.",
      "Indexed 5,000 rows × 3 languages (~300K chunks, ~1.1 GB) in LanceDB IVF-PQ (256 partitions, 192 sub-vectors, cosine, nprobes=80) and benchmarked 3 chunking strategies: sliding window, Devanagari-aware sentence splitting, and metadata-aware prefixing (best recall).",
      "Added a BTree scalar index on language that cut language-filtered search from 108 ms to 32 ms P50; embedding P50 ~33 ms, vector search P50 ~94 ms, combined local retrieval P50 ~125 ms (within the 200 ms target at P50).",
      "Implemented a 3-stage guardrail stack: EN/HI/MR keyword safety blocklist, cosine input-relevance check, and output grounding (>0.85 auto-pass, <0.80 auto-block, LLM verdict 0.80–0.85, regex refusal fallback).",
      "Engineered a swappable LLMProvider abstraction (absorbing Groq's llama-3.1-8b-instant deprecation via model_name change only) with tenacity retries/backoff and Render deployment downloading lancedb.zip from GitHub Releases on startup.",
    ],
    challenges: [
      "Idle GPU WDDM low-power spikes handled with warm-up queries and isolated benchmark runs.",
      "Linear scans on language-filtered search solved with a BTree scalar index (108 ms → 32 ms P50).",
      "1.1 GB vector index too large for Git / slow to rebuild on free CPU solved via release-asset download fallback.",
      "Provider model deprecation absorbed by the LLMProvider interface.",
    ],
    note: "Latency variance disclosed (20 queries: 10 EN, 5 HI, 5 MR with CUDA warm-up): local retrieval meets the 200 ms target at P50 (~125 ms, max ~311 ms), while remote stages exceed it (Sarvam STT P50 ~1,148 ms, LLM TTFT P50 ~624–901 ms, full text RAG P50 ~903–1,095 ms, voice E2E P50 ~2,050 ms).",
    featured: true,
    github: "https://github.com/Ojas37/voice-enabled-rag",
    demo: "",
  },
  {
    slug: "trippilot-mcp-server",
    index: "02",
    title: "TripPilot — Screenless AI Travel Booking MCP Server",
    shortTitle: "TripPilot MCP Server",
    category: "Agents & MCP",
    typeLabel: "Solo · MCP Server",
    oneLiner:
      "A 23-tool Model Context Protocol (MCP) server over Streamable HTTP letting AI assistants plan, book, modify, and reconcile trips with atomic accounting.",
    stack: [
      "Python",
      "FastMCP",
      "MCP (Streamable HTTP)",
      "Pydantic",
      "SQLite",
      "Uvicorn",
      "Docker",
      "Resend API",
      "pytest",
    ],
    headlineMetrics: [
      "23 MCP tools",
      "24 Indian cities",
      "Atomic SQLite ledger",
      "Streamable HTTP",
    ],
    bullets: [
      "Built and deployed a 23-tool MCP server (Python, FastMCP, Streamable HTTP, Uvicorn, Docker) enabling AI assistants like Claude and ChatGPT to search, compare, book, shift, and cancel flights, stays, and activities with zero UI screens.",
      "Engineered an append-only SQLite ledger using BEGIN IMMEDIATE atomic transactions, integer-rupee arithmetic, and automatic per-response budget reconciliation (total = spent + remaining) across bookings, policy-based refunds, change fees, and whole-trip date shifts.",
      "Implemented preference-aware search and group workflows across 24 Indian cities featuring 0–100 scoring, fuzzy city/alias matching (difflib), per-traveller preference fit, itinerary conflict detection, and equal group cost-splitting.",
      "Added privacy-safe email confirmations and automated verification, integrating the Resend HTTPS API outside SQLite locks (logging only SHA-256 hashes and masked addresses with rate limits) alongside pytest unit, concurrency, and HTTP transport test suites.",
    ],
    featured: true,
    github: "https://github.com/Ojas37/tripmcp",
    demo: "",
  },
  {
    slug: "rag-retrieval-comparator",
    index: "03",
    title: "RAG Retrieval Comparator",
    shortTitle: "RAG Retrieval Comparator",
    category: "LLM & RAG",
    typeLabel: "Solo Project",
    timeline: "May 2026",
    oneLiner:
      "Full-stack RAG benchmarking platform comparing dense, sparse, and hybrid (RRF) retrieval on PostgreSQL/pgvector with HNSW tuning and live PCA visualization.",
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "asyncpg",
      "PostgreSQL 16",
      "pgvector",
      "BGE-small",
      "scikit-learn",
      "React 19",
      "TypeScript",
      "Vite",
      "Docker Compose",
    ],
    headlineMetrics: ["Dense · Sparse · Hybrid", "RRF", "MRR@10 / Recall@10", "FiQA"],
    bullets: [
      "Built a full-stack RAG benchmarking platform (FastAPI, React 19, TypeScript, Vite, Tailwind, Recharts) comparing dense (pgvector HNSW cosine), sparse (PostgreSQL full-text search), and hybrid (Reciprocal Rank Fusion) retrieval side by side.",
      "Engineered an async retrieval pipeline (SQLAlchemy + asyncpg) with local BAAI/bge-small-en-v1.5 (384-d) embeddings and UI-triggered HNSW parameter tuning (m, ef_construction) as background tasks.",
      "Automated FiQA ingestion and evaluation (MRR@10, Recall@10) with incremental PCA 2D embedding projection and a live WebSocket console streaming ingestion, PCA, and evaluation logs.",
    ],
    github: "https://github.com/Ojas37/RAG-Retrieval-Comparator",
    demo: "",
  },
  {
    slug: "med-perplexity",
    index: "04",
    title: "Med-Perplexity — Multi-Agent Medical RAG System",
    shortTitle: "Med-Perplexity",
    category: "Agents & MCP",
    typeLabel: "Personal Project",
    oneLiner:
      "3-tier multi-agent GenAI assistant orchestrating Personalization, Research, and Safety agents over PubMed, Google Gemini, and Jan Aushadhi data.",
    stack: [
      "Python",
      "LangChain",
      "LangGraph",
      "FastAPI",
      "Gemini Flash Lite",
      "Sentence Transformers",
      "SSE",
      "JWT",
      "React 18",
      "Recharts",
      "jsPDF",
    ],
    headlineMetrics: ["3 specialized agents", "PubMed-grounded", "SSE + JWT", "30+ records"],
    bullets: [
      "Architected a 3-tier multi-agent GenAI assistant (LangChain/LangGraph) orchestrating Personalization, Research, and Safety agents grounded in the PubMed NCBI E-utilities API and Google Gemini (Flash Lite), with iterative prompt engineering.",
      "Fine-tuned a model to classify patient-reported symptoms and built FastAPI SSE streaming microservices with JWT authentication, CORS, and Sentence Transformer retrieval (<50 ms backend latency).",
      "Delivered a React 18 + Vite SPA with Recharts real-time vitals dashboards and jsPDF reports managing 30+ patient records; integrated Jan Aushadhi data with allergen cross-referencing for cost-aware, safer alternatives.",
    ],
    github: "https://github.com/Ojas37/MedPerplexity",
    demo: "",
  },
  {
    slug: "custom-apparels",
    index: "05",
    title: "Custom Apparels — Business Website",
    shortTitle: "Custom Apparels",
    category: "Client Work",
    typeLabel: "Client Work · AI/ML Product Engineer Internship",
    oneLiner:
      "Production responsive storefront with WhatsApp enquiry workflow, SEO, and asset optimization cutting page payload by 66.3%.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "Vercel", "Hostinger"],
    headlineMetrics: ["66.3% smaller payload", "19.33 → 6.51 MB", "Live in production"],
    bullets: [
      "Built and shipped a responsive React/TypeScript/Vite business storefront (Tailwind CSS, Framer Motion) with a WhatsApp enquiry workflow for orders, deployed via Vercel and Hostinger with custom domain and SSL.",
      "Cut total page payload by 66.3% (19.33 MB → 6.51 MB) through WebP conversion and image optimization; applied SEO improvements and Lighthouse-driven performance tuning.",
    ],
    note: "Delivered during the AI/ML Product Engineer internship. Source repository is private and cannot be shared publicly.",
    github: "",
    demo: "https://customapparels.co.in/",
  },
  {
    slug: "legal-document-ai-analyzer",
    index: "06",
    title: "Legal Document AI Analyzer",
    shortTitle: "Legal Doc Analyzer",
    category: "NLP",
    typeLabel: "NLP Application",
    oneLiner:
      "Legal PDF analysis platform combining custom spaCy NER, fine-tuned T5 summarization, OCR, clause detection, and confidence scoring.",
    stack: [
      "Python",
      "FastAPI",
      "Uvicorn",
      "spaCy NER",
      "Hugging Face T5",
      "PyPDF2",
      "Tesseract",
      "EasyOCR",
      "JavaScript",
    ],
    headlineMetrics: ["~92% P / 88% R NER", "ROUGE-1 ~65%", "~2–3 s / page"],
    bullets: [
      "Built a legal-document analysis platform (FastAPI, spaCy en_core_web_sm NER trained on custom legal entities, fine-tuned t5-small 60M summarization) reaching ~92% precision, ~88% recall, ~90% F1 on entities and ROUGE-1 ~65% (ROUGE-2 ~45%, ROUGE-L ~60%).",
      "Implemented PyPDF2 extraction, Tesseract/EasyOCR fallback for image-based PDFs, rule + ML key-clause detection (effective dates, governing law, payment, termination, confidentiality), and probabilistic confidence scoring at ~2–3 s per page.",
      "Hardened the API with rate limiting, 10 MB size cap, format validation, temp-file cleanup, and support for up to 10 concurrent uploads (~500 MB baseline memory).",
    ],
    note: "Metrics reflect README-documented evaluation figures.",
    github: "https://github.com/Ojas37/Legal_AI_Analyzer",
    demo: "",
  },
  {
    slug: "arogya-ai",
    index: "07",
    title: "ArogyaAI — Rural Healthcare Triage App",
    shortTitle: "ArogyaAI",
    category: "Applied ML",
    typeLabel: "Team Hackathon · Deep Blue S10 Semi-Finalist",
    oneLiner:
      "Multilingual, offline-first rural healthcare triage app combining rule-based red-flag safety overrides with explainable XGBoost + SHAP urgency scoring.",
    stack: [
      "Flutter",
      "FastAPI",
      "XGBoost",
      "SHAP",
      "spaCy",
      "IndicNLP",
      "Sentence Transformers",
      "Whisper",
      "Celery",
      "PostgreSQL",
      "Docker",
      "GitHub Actions",
    ],
    headlineMetrics: [
      "Semi-Finalist · Deep Blue S10",
      "4 languages",
      "XGBoost + SHAP",
      "Offline-first",
    ],
    bullets: [
      "Contributed to a multilingual (Hindi, Telugu, Tamil, Bengali), offline-first rural healthcare triage app (Flutter 3.x + FastAPI + Hive) — Semi-Finalist, Mastek Project Deep Blue (Season 10).",
      "Worked on a hybrid rule + ML triage engine: rule-based red-flag safety overrides paired with an XGBoost 3-tier urgency classifier (Self-care, Doctor, Emergency) with SHAP explanations.",
      "Supported offline speech (Whisper small STT, Google TTS, optional Bhashini API), BLE vitals integration (SpO2, temperature, heart rate), and Docker/GitHub Actions CI with conservative non-diagnostic safety guardrails.",
    ],
    note: "Verified outcome: Semi-Finalist in Mastek Project Deep Blue (Season 10). Earlier pitch targets and synthetic-data assumptions are intentionally excluded from achieved metrics.",
    github: "https://github.com/Ojas37/Arogya-Ai",
    demo: "",
  },
  {
    slug: "drivemate-ai-copilot",
    index: "08",
    title: "DriveMate AI Co-Pilot — Driver Safety Platform",
    shortTitle: "DriveMate AI",
    category: "Computer Vision",
    typeLabel: "Personal Project",
    timeline: "Mar 2025 – Apr 2025",
    oneLiner:
      "Real-time multi-modal driver safety pipeline streaming drowsiness, 7-state emotion, and head-pose detection at 30+ FPS over WebSockets.",
    stack: [
      "Next.js 14",
      "TypeScript",
      "Flask",
      "TensorFlow",
      "DeepFace",
      "6DRepNet",
      "OpenCV",
      "WebSockets",
    ],
    headlineMetrics: ["92%+ drowsiness acc.", "<100 ms latency", "30+ FPS"],
    bullets: [
      "Developed a full-stack driver-safety platform (Next.js 14, TypeScript, Flask, TensorFlow) integrating 3 deep-learning models (DeepFace 7-state emotion, 6DRepNet head pose, and OpenCV Eye Aspect Ratio drowsiness analysis) reaching 92%+ drowsiness-detection accuracy at <100 ms.",
      "Implemented a real-time multi-modal pipeline streaming predictions over WebSockets at 30+ FPS.",
    ],
    github: "https://github.com/Ojas37/DriveMate-ai",
    demo: "",
  },
  {
    slug: "dimension-capture",
    index: "09",
    title: "Dimension Capture — Real-Time Object Measurement",
    shortTitle: "Dimension Capture",
    category: "Computer Vision",
    typeLabel: "Academic / Personal",
    oneLiner:
      "Real-time object dimension measurement from images using YOLOv8 and OpenCV reference-object calibration with CI/CD.",
    stack: ["Python", "YOLOv8", "OpenCV", "React", "FastAPI", "Flask", "Docker", "GitHub Actions"],
    headlineMetrics: [">95% detection acc.", "<3% dim. error", "30 FPS · <150 ms"],
    bullets: [
      "Built a real-time object-measurement system (YOLOv8, OpenCV, Python) using reference-object calibration (credit card) achieving >95% detection accuracy and <3% average dimensional error at 30 FPS and <150 ms latency on a single GPU.",
      "Shipped a Dockerized React + Flask/FastAPI application with image upload and automated GitHub Actions CI/CD.",
    ],
    github: "https://github.com/Ojas37/Dimension-Capture",
    demo: "",
  },
  {
    slug: "dermai",
    index: "10",
    title: "DermAI — Skin Disease Classification System",
    shortTitle: "DermAI",
    category: "Computer Vision",
    typeLabel: "Personal / Academic",
    oneLiner:
      "EfficientNet-B0 deep-learning classifier for skin disease categorization reaching 99.78% validation accuracy at epoch 6.",
    stack: ["Python", "EfficientNet-B0", "Deep Learning", "Computer Vision"],
    headlineMetrics: ["99.78% val. acc.", "Epoch 6", "EfficientNet-B0"],
    bullets: [
      "Trained an EfficientNet-B0 skin-disease classifier achieving 99.78% validation accuracy at epoch 6.",
    ],
    note: "Reported figure is validation accuracy (epoch 6), not held-out test accuracy.",
    github: "https://github.com/Ojas37/DermAI",
    demo: "",
  },
  {
    slug: "nlp-resume-ranker",
    index: "11",
    title: "NLP Resume Ranker",
    shortTitle: "NLP Resume Ranker",
    category: "NLP",
    typeLabel: "Personal Project",
    oneLiner:
      "Transformer-based semantic resume ranker matching OCR/spaCy-extracted skills against the 13,939-skill ESCO taxonomy.",
    stack: ["Python", "FastAPI", "spaCy", "OCR", "Transformers", "Next.js", "React"],
    headlineMetrics: ["13,939 ESCO skills", "spaCy + OCR", "Next.js + FastAPI"],
    bullets: [
      "Built a transformer-based semantic resume ranker (spaCy + OCR) matching candidate resumes against the 13,939-skill ESCO taxonomy with a Next.js/React UI and FastAPI backend.",
      "Extracted structured candidate profiles (name, email, education, skills, experience) and implemented a scoring algorithm for ranking.",
    ],
    github: "https://github.com/Ojas37/Resume_Ranking",
    demo: "",
  },
  {
    slug: "personality-prediction-resumes",
    index: "12",
    title: "Personality Prediction from Resumes",
    shortTitle: "Personality Prediction",
    category: "NLP",
    typeLabel: "NLP / ML Project",
    oneLiner:
      "PyTorch NLP/ML pipeline estimating Big Five personality traits from unstructured resume text using sentiment and linguistic features.",
    stack: ["Python", "PyTorch", "NLP", "Sentiment Analysis"],
    headlineMetrics: ["Big Five traits", "PyTorch", "MBTI dataset"],
    bullets: [
      "Built an NLP/ML pipeline estimating Big Five personality traits from unstructured resumes using sentiment and linguistic features with a PyTorch model trained on the MBTI dataset (mbti_1.csv, processed to 148.61 MB).",
      "Engineered structured extraction of education, skills, and experience from resume text for automated candidate assessment (checkpoints stored outside GitHub).",
    ],
    github: "https://github.com/Ojas37/Personality_Prediction",
    demo: "",
  },
];
