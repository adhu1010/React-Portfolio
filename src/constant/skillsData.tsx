import React from "react";

import {
  FaCss3,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJava,
  FaPython,
  FaReact,
  FaRobot,
  FaDatabase,
  FaSquareJs,
  FaLinux,
} from "react-icons/fa6";

import {
  SiDocker,
  SiFastapi,
  SiFirebase,
  SiFlask,
  SiFramer,
  SiHuggingface,
  SiLangchain,
  SiMongodb,
  SiMysql,
  SiNeo4J,
  SiNextdotjs,
  SiNumpy,
  SiPandas,
  SiPostman,
  SiPytorch,
  SiScikitlearn,
  SiSqlite,
  SiSupabase,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

import { GiBrain } from "react-icons/gi";
import { MdApi, MdAutoAwesome } from "react-icons/md";
import { TbBrandCpp, TbGraph } from "react-icons/tb";

interface LogoProps {
  title: string;
  logoComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  color?: string;
}

interface SkillsDataProps {
  title: string;
  data: LogoProps[];
}

export const skillsData: SkillsDataProps[] = [
  {
    title: "AI, ML & NLP",
    data: [
      { title: "PyTorch", logoComponent: SiPytorch, color: "#EE4C2C" },
      { title: "TensorFlow", logoComponent: SiTensorflow, color: "#FF6F00" },
      { title: "Hugging Face", logoComponent: SiHuggingface, color: "#FFD21E" },
      { title: "BERT / BioBERT", logoComponent: GiBrain, color: "#38BDF8" },
      { title: "LangChain", logoComponent: SiLangchain, color: "#2DD4BF" },
      { title: "Agentic RAG", logoComponent: MdAutoAwesome, color: "#818CF8" },
      { title: "scikit-learn", logoComponent: SiScikitlearn, color: "#F7931E" },
      { title: "Pandas", logoComponent: SiPandas, color: "#94A3B8" },
      { title: "NumPy", logoComponent: SiNumpy, color: "#60A5FA" },
      { title: "LLMs & NLP", logoComponent: FaRobot, color: "#A78BFA" },
    ],
  },
  {
    title: "Languages & Databases",
    data: [
      { title: "Python", logoComponent: FaPython, color: "#3B82F6" },
      { title: "TypeScript", logoComponent: SiTypescript, color: "#3178C6" },
      { title: "JavaScript", logoComponent: FaSquareJs, color: "#F7DF1E" },
      { title: "C/C++", logoComponent: TbBrandCpp, color: "#38BDF8" },
      { title: "Java", logoComponent: FaJava, color: "#F97316" },
      { title: "Neo4j", logoComponent: SiNeo4J, color: "#008CC1" },
      { title: "Vector DBs", logoComponent: TbGraph, color: "#2DD4BF" },
      { title: "MySQL", logoComponent: SiMysql, color: "#60A5FA" },
      { title: "MongoDB", logoComponent: SiMongodb, color: "#4ADE80" },
      { title: "SQLite", logoComponent: SiSqlite, color: "#38BDF8" },
      { title: "Supabase", logoComponent: SiSupabase, color: "#3ECF8E" },
    ],
  },
  {
    title: "Web, APIs & Dev Tools",
    data: [
      { title: "React", logoComponent: FaReact, color: "#61DAFB" },
      { title: "Next.js", logoComponent: SiNextdotjs, color: "#E2E8F0" },
      { title: "FastAPI", logoComponent: SiFastapi, color: "#009688" },
      { title: "Flask", logoComponent: SiFlask, color: "#CBD5E1" },
      { title: "Tailwind CSS", logoComponent: SiTailwindcss, color: "#06B6D4" },
      { title: "HTML5", logoComponent: FaHtml5, color: "#E34F26" },
      { title: "CSS3", logoComponent: FaCss3, color: "#3B82F6" },
      { title: "Framer Motion", logoComponent: SiFramer, color: "#818CF8" },
      { title: "REST APIs", logoComponent: MdApi, color: "#38BDF8" },
      { title: "Docker", logoComponent: SiDocker, color: "#2496ED" },
      { title: "Git", logoComponent: FaGitAlt, color: "#F05032" },
      { title: "GitHub", logoComponent: FaGithub, color: "#E2E8F0" },
      { title: "Linux", logoComponent: FaLinux, color: "#FCC624" },
      { title: "Postman", logoComponent: SiPostman, color: "#FF6C37" },
      { title: "Vercel", logoComponent: SiVercel, color: "#E2E8F0" },
      { title: "Firebase", logoComponent: SiFirebase, color: "#FFCA28" },
      { title: "SQL", logoComponent: FaDatabase, color: "#94A3B8" },
    ],
  },
];
