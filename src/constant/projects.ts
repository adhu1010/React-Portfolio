export interface ProjectItem {
  name: string;
  category: "AI & NLP" | "Full-Stack & React";
  featured?: boolean;
  description: string;
  github_link: string;
  demo?: string;
  tech: string[];
}

export const projectsData: ProjectItem[] = [
  {
    name: "PyCodeLab — Interactive Python Platform",
    category: "Full-Stack & React",
    featured: true,
    description:
      "Browser-based Python 3 LeetCode-style practice IDE built with Pyodide Web Workers for zero-latency client-side execution of function-mode and stdin/stdout test harnesses with hidden test cases. Integrates Gemini API serverless endpoints with fallback model chains for AI problem generation, coding coaching, and README parsing, alongside Supabase persistence.",
    github_link: "https://github.com/adhu1010/custom-code",
    demo: "https://codeapp.adhwaith.me",
    tech: [
      "Python",
      "Pyodide",
      "Web Workers",
      "Gemini API",
      "Supabase",
      "JavaScript",
      "Tailwind CSS",
      "Vercel",
    ],
  },
  {
    name: "Agentic RAG for Medical QA",
    category: "AI & NLP",
    featured: true,
    description:
      "Distributed hybrid graph and vector retrieval architecture (B.Tech final project) using a ReAct agentic layer to dynamically route queries between structured Neo4j knowledge graphs and dense FAISS/ChromaDB vector indices. Built with BioBERT embeddings, BioGPT generation, FastAPI REST endpoints, Pydantic validation, Docker, and a React.js interface.",
    github_link: "https://github.com/adhu1010/-MEDICAL-QA-for-RAG",
    demo: "https://medical-rag-qa.vercel.app",
    tech: [
      "Python",
      "FastAPI",
      "Neo4j",
      "FAISS",
      "LangChain",
      "BioBERT",
      "Docker",
      "React",
    ],
  },
  {
    name: "MEDIBERT — ClinicalBERT QA",
    category: "AI & NLP",
    featured: true,
    description:
      "Medical PDF question-answering web app powered by a fine-tuned ClinicalBERT model for extractive QA. Extracts clinical document text via PyPDF2 and serves contextual answers through a PyTorch, Hugging Face Transformers, and Flask REST API.",
    github_link: "https://github.com/adhu1010/MEDIBERT",
    tech: [
      "ClinicalBERT",
      "BERT",
      "PyTorch",
      "Transformers",
      "Flask",
      "PyPDF2",
      "Python",
    ],
  },
  {
    name: "Retail Billing System",
    category: "Full-Stack & React",
    description:
      "End-to-end retail management and billing platform built with Flask and SQLite for the S5 DBMS course. Includes role-based authentication, admin and employee dashboards, inventory and purchase management, invoice generation, and sales analytics reporting.",
    github_link: "https://github.com/adhu1010/RETAIL-BILLING-SYSTEM",
    demo: "https://retail-billing-system-gamma.vercel.app",
    tech: ["Python", "Flask", "SQLite", "HTML", "CSS", "JavaScript"],
  },
];
