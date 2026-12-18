"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "motion/react";

import { nasalization, mono } from "@/app/fonts";

import { ProjectCard } from "../Cards";
import { projectsData } from "@/constant/";

const categories = ["All", "AI & NLP", "Full-Stack & React"] as const;
type CategoryFilter = (typeof categories)[number];

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-80px",
  });

  const filteredProjects =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter((proj) => proj.category === activeCategory);

  return (
    <section
      ref={ref}
      id="projects"
      className="py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative"
    >
      <motion.div
        className="text-center mb-10 space-y-2"
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className={`${mono.className} text-xs uppercase tracking-[0.22em] text-primary`}>
          Selected Work
        </p>
        <h2
          className={`${nasalization.className} text-3xl sm:text-4xl md:text-5xl font-bold heading-gradient`}
        >
          Featured Projects
        </h2>
        <p className="text-sm text-muted-foreground max-w-xl mx-auto">
          From PyCodeLab and Agentic RAG systems to fine-tuned BERT models and
          full-stack React &amp; Next.js applications.
        </p>
      </motion.div>

      {/* Filter Pills */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 border ${
                isActive
                  ? "bg-primary text-primary-foreground border-primary shadow-[0_0_20px_hsl(var(--primary)/0.3)]"
                  : "bg-card/60 text-muted-foreground border-border hover:text-foreground hover:border-primary/40"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className="grid gap-6 md:grid-cols-2"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        {filteredProjects.map((proj, index) => (
          <ProjectCard
            key={proj.name}
            index={index}
            title={proj.name}
            category={proj.category}
            featured={proj.featured}
            desc={proj.description}
            github={proj.github_link}
            demo={proj.demo}
            tech={proj.tech}
          />
        ))}
      </motion.div>
    </section>
  );
};
