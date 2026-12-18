import React from "react";

import {
  FaAws,
  FaCss3,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaPython,
  FaReact,
  FaRobot,
  FaDatabase,
  FaSquareJs,
  FaLinux,
  FaNodeJs,
} from "react-icons/fa6";

import {
  SiApachespark,
  SiDocker,
  SiFastapi,
  SiFlask,
  SiHuggingface,
  SiKubernetes,
  SiLangchain,
  SiMongodb,
  SiMysql,
  SiNeo4J,
  SiNextdotjs,
  SiPostgresql,
  SiPostman,
  SiPydantic,
  SiPytest,
  SiPytorch,
  SiSupabase,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

import { GiBrain } from "react-icons/gi";
import { MdApi, MdAutoAwesome, MdCloudQueue } from "react-icons/md";
import { TbGraph, TbTransform } from "react-icons/tb";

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
    title: "AI, ML & Data Engineering",
    data: [
      { title: "PySpark", logoComponent: SiApachespark, color: "#E25A1C" },
      { title: "ETL Pipelines", logoComponent: TbTransform, color: "#38BDF8" },
      { title: "LangChain", logoComponent: SiLangchain, color: "#2DD4BF" },
      { title: "ReAct Agents", logoComponent: MdAutoAwesome, color: "#818CF8" },
      { title: "Agentic RAG", logoComponent: FaRobot, color: "#A78BFA" },
      { title: "BERT / Transformers", logoComponent: GiBrain, color: "#38BDF8" },
      { title: "Hugging Face", logoComponent: SiHuggingface, color: "#FFD21E" },
      { title: "PyTorch", logoComponent: SiPytorch, color: "#EE4C2C" },
      { title: "TensorFlow", logoComponent: SiTensorflow, color: "#FF6F00" },
    ],
  },
  {
    title: "Languages, Backend & Databases",
    data: [
      { title: "Python", logoComponent: FaPython, color: "#3B82F6" },
      { title: "TypeScript", logoComponent: SiTypescript, color: "#3178C6" },
      { title: "JavaScript", logoComponent: FaSquareJs, color: "#F7DF1E" },
      { title: "SQL", logoComponent: FaDatabase, color: "#94A3B8" },
      { title: "FastAPI", logoComponent: SiFastapi, color: "#009688" },
      { title: "Node.js", logoComponent: FaNodeJs, color: "#68A063" },
      { title: "Flask", logoComponent: SiFlask, color: "#CBD5E1" },
      { title: "Pydantic", logoComponent: SiPydantic, color: "#E92063" },
      { title: "PostgreSQL", logoComponent: SiPostgresql, color: "#60A5FA" },
      { title: "MySQL", logoComponent: SiMysql, color: "#38BDF8" },
      { title: "MongoDB", logoComponent: SiMongodb, color: "#4ADE80" },
      { title: "Neo4j", logoComponent: SiNeo4J, color: "#008CC1" },
      { title: "FAISS / Vector DBs", logoComponent: TbGraph, color: "#2DD4BF" },
      { title: "Supabase", logoComponent: SiSupabase, color: "#3ECF8E" },
    ],
  },
  {
    title: "Cloud, Systems & Frontend",
    data: [
      { title: "AWS", logoComponent: FaAws, color: "#FF9900" },
      { title: "Cloud Fundamentals", logoComponent: MdCloudQueue, color: "#38BDF8" },
      { title: "Docker", logoComponent: SiDocker, color: "#2496ED" },
      { title: "Kubernetes", logoComponent: SiKubernetes, color: "#326CE5" },
      { title: "Linux (Bash)", logoComponent: FaLinux, color: "#FCC624" },
      { title: "pytest", logoComponent: SiPytest, color: "#0A9EDC" },
      { title: "REST APIs", logoComponent: MdApi, color: "#38BDF8" },
      { title: "React", logoComponent: FaReact, color: "#61DAFB" },
      { title: "Next.js", logoComponent: SiNextdotjs, color: "#E2E8F0" },
      { title: "Tailwind CSS", logoComponent: SiTailwindcss, color: "#06B6D4" },
      { title: "HTML5", logoComponent: FaHtml5, color: "#E34F26" },
      { title: "CSS3", logoComponent: FaCss3, color: "#3B82F6" },
      { title: "Git", logoComponent: FaGitAlt, color: "#F05032" },
      { title: "GitHub", logoComponent: FaGithub, color: "#E2E8F0" },
      { title: "Postman", logoComponent: SiPostman, color: "#FF6C37" },
      { title: "Vercel", logoComponent: SiVercel, color: "#E2E8F0" },
    ],
  },
];
