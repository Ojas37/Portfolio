export interface Project {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  oneLiner: string;
  stack: string[];
  headlineMetrics: string[];
  bullets: string[];
  highlight?: boolean;
  // TODO: Add your real repository and live demo URLs below. Buttons remain hidden while empty.
  github: string;
  demo: string;
}

export const projects: Project[] = [
  {
    slug: "voice-multilingual-rag",
    index: "01",
    title: "Voice-Enabled Multilingual RAG Pipeline",
    shortTitle: "Multilingual Voice RAG",
    oneLiner:
      "Voice-first RAG across English, Hindi, and Marathi with Sarvam AI STT, multilingual-E5, LanceDB IVF-PQ, and Groq.",
    stack: ["Python", "FastAPI", "LanceDB", "multilingual-E5", "Groq", "Sarvam AI", "Render"],
    headlineMetrics: ["~300K chunks", "~125 ms P50", "108→32 ms filtered search", "3 languages"],
    bullets: [
      "Engineered a voice-first RAG pipeline supporting English, Hindi, and Marathi, integrating Sarvam AI speech-to-text, multilingual-E5 embeddings, LanceDB vector search, and Groq LLM generation.",
      "Indexed approximately 300K chunks with LanceDB IVF-PQ and benchmarked three chunking strategies to optimize retrieval.",
      "Achieved approximately 125 ms P50 embedding and vector-retrieval latency; cut language-filtered search from 108 ms to 32 ms P50 using a BTree scalar index.",
      "Implemented safety, query-relevance, and response-grounding guardrails; built a swappable LLM-provider layer with retry and exponential backoff; deployed on Render.",
    ],
    highlight: true,
    github: "",
    demo: "",
  },
  {
    slug: "rag-retrieval-comparator",
    index: "02",
    title: "RAG Retrieval Comparator",
    shortTitle: "RAG Retrieval Comparator",
    oneLiner:
      "Full-stack RAG benchmarking platform comparing dense, sparse, and hybrid retrieval with PostgreSQL FTS and pgvector HNSW.",
    stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "BGE", "Docker"],
    headlineMetrics: ["Dense vs Sparse vs Hybrid", "RRF", "MRR@10 / Recall@10", "FiQA"],
    bullets: [
      "Built a full-stack RAG benchmarking platform comparing dense, sparse, and hybrid retrieval using PostgreSQL full-text search and pgvector HNSW indexes.",
      "Implemented Reciprocal Rank Fusion (RRF) and asynchronous retrieval workflows with FastAPI, SQLAlchemy, and asyncpg.",
      "Automated evaluation with MRR@10 and Recall@10 on the FiQA dataset; containerized with Docker Compose and added live WebSocket ingestion and evaluation logs.",
    ],
    github: "",
    demo: "",
  },
  {
    slug: "med-perplexity",
    index: "03",
    title: "Med-Perplexity: Multi-Agent Medical RAG System",
    shortTitle: "Med-Perplexity",
    oneLiner:
      "Multi-agent GenAI system with Personalization, Research, and Safety agents grounded in PubMed APIs and Google Gemini.",
    stack: ["Python", "LangChain", "LangGraph", "FastAPI", "Gemini"],
    headlineMetrics: ["3 specialized agents", "SSE streaming", "PubMed-grounded"],
    bullets: [
      "Architected a multi-agent GenAI system with Personalization, Research, and Safety agents using LangChain and LangGraph, grounded in PubMed APIs and Google Gemini.",
      "Developed FastAPI services with REST endpoints, SSE streaming, JWT authentication, and CORS; used Sentence Transformer embeddings and prompt engineering for context-aware retrieval.",
      "Fine-tuned a model for patient-reported symptom classification and integrated Jan Aushadhi data for medicine alternatives.",
    ],
    github: "",
    demo: "",
  },
];
