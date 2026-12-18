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
    name: "Agentic RAG for Medical QA",
    category: "AI & NLP",
    featured: true,
    description:
      "B.Tech final year project combining an autonomous agentic decision layer with hybrid retrieval (ChromaDB/FAISS vector search + Neo4j knowledge graph), BioBERT embeddings, scispaCy/UMLS medical NER, BioGPT generation, and Guardrails safety reflection — served via FastAPI and React.js with Doctor and Patient modes.",
    github_link: "https://github.com/adhu1010/-MEDICAL-QA-for-RAG",
    tech: [
      "BioBERT",
      "BioGPT",
      "LangChain",
      "FastAPI",
      "React",
      "ChromaDB",
      "Neo4j",
      "FAISS",
    ],
  },
  {
    name: "MEDIBERT — ClinicalBERT QA",
    category: "AI & NLP",
    featured: true,
    description:
      "Medical PDF question-answering web app powered by a fine-tuned ClinicalBERT model for extractive QA. Users upload clinical PDF documents, text is extracted via PyPDF2, and the PyTorch/Hugging Face Transformers backend returns precise contextual answers through a Flask REST API.",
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
    name: "Karyasthan — Task Marketplace",
    category: "Full-Stack & React",
    featured: true,
    description:
      "Hyperlocal on-demand task marketplace for Kochi built with Next.js 14, React, TypeScript, Tailwind CSS, and Supabase. Features interactive service category selection, native Malayalam input with quick task chips, and Malayalam (ml-IN) voice-to-text powered by the Web Speech API.",
    github_link: "https://github.com/adhu1010/Karysthan",
    demo: "https://karysthan.vercel.app",
    tech: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Web Speech API",
    ],
  },
  {
    name: "Retail Billing System",
    category: "Full-Stack & React",
    description:
      "End-to-end retail management and billing platform built with Flask and SQLite for the S5 DBMS course. Includes role-based authentication, admin and employee dashboards, inventory and purchase management, invoice generation, and sales analytics reporting.",
    github_link: "https://github.com/adhu1010/RETAIL-BILLING-SYSTEM",
    demo: "https://retail-billing-system-seven.vercel.app",
    tech: ["Python", "Flask", "SQLite", "HTML", "CSS", "JavaScript"],
  },
];
