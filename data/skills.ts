export interface SkillCategory {
  name: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Languages",
    items: ["Python", "JavaScript", "SQL"],
  },
  {
    name: "Generative AI & LLMs",
    items: [
      "Generative AI",
      "LLMs",
      "RAG",
      "Prompt Engineering",
      "LangChain",
      "LangGraph",
      "AI Agents",
      "Multi-Agent Systems",
      "LLM API Integration",
      "Guardrails",
    ],
  },
  {
    name: "Embeddings & Retrieval",
    items: [
      "Sentence Transformers",
      "multilingual-E5",
      "BGE",
      "Vector Search",
      "Semantic Search",
      "Dense Retrieval",
      "Sparse Retrieval",
      "Hybrid Retrieval",
      "Reciprocal Rank Fusion (RRF)",
    ],
  },
  {
    name: "Databases",
    items: ["PostgreSQL", "pgvector", "LanceDB", "SQLite"],
  },
  {
    name: "Backend & APIs",
    items: [
      "FastAPI",
      "Flask",
      "REST APIs",
      "SSE Streaming",
      "WebSockets",
      "JWT Authentication",
      "Async SQLAlchemy",
    ],
  },
  {
    name: "Machine Learning",
    items: [
      "Scikit-learn",
      "XGBoost",
      "PyTorch",
      "TensorFlow",
      "NLP",
      "Model Evaluation",
      "Feature Engineering",
    ],
  },
  {
    name: "Deployment & Tools",
    items: ["Docker", "Docker Compose", "Git", "GitHub Actions", "Render", "pytest"],
  },
];
