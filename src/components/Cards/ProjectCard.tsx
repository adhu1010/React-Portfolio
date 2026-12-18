"use client";

import { FC, useRef } from "react";
import { motion, useInView } from "motion/react";

import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { FaGithub } from "react-icons/fa6";
import { FiExternalLink } from "react-icons/fi";

interface ProjectCardProps {
  index: number;
  title: string;
  category?: string;
  featured?: boolean;
  desc: string;
  github: string;
  demo?: string;
  tech: string[];
}

export const ProjectCard: FC<ProjectCardProps> = ({
  index,
  title,
  category,
  featured,
  desc,
  github,
  demo,
  tech,
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-40px",
  });

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group h-full"
    >
      <Card className="relative overflow-hidden glass-card rounded-2xl h-full flex flex-col p-6 gap-0 transition-all duration-300 group-hover:-translate-y-1.5">
        {/* Top gradient hairline */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/70 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

        {/* Subtle hover glow */}
        <div className="pointer-events-none absolute -top-20 -right-20 w-44 h-44 rounded-full bg-primary/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="relative z-10 flex flex-col h-full">
          {/* Category + Featured metadata */}
          {(category || featured) && (
            <div className="flex items-center justify-between gap-2 mb-3">
              {category && (
                <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
                  {category}
                </span>
              )}
              {featured && (
                <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-accent/15 text-accent border border-accent/30">
                  Featured
                </span>
              )}
            </div>
          )}

          <h3 className="text-xl font-bold mb-3 font-nasalization text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>

          <p className="text-sm leading-relaxed text-muted-foreground mb-5 flex-grow">
            {desc}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {tech.map((techItem) => (
              <Badge
                key={techItem}
                variant="outline"
                className="tech-badge border-primary/25 hover:bg-primary/20"
              >
                {techItem}
              </Badge>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 mt-auto">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 btn-glass rounded-xl font-mono text-xs h-9"
              asChild
            >
              <a href={github} target="_blank" rel="noopener noreferrer">
                <FaGithub className="w-4 h-4 mr-1.5" />
                Source Code
              </a>
            </Button>
            {demo && (
              <Button
                size="sm"
                className="flex-1 btn-primary rounded-xl font-mono text-xs font-semibold h-9"
                asChild
              >
                <a href={demo} target="_blank" rel="noopener noreferrer">
                  <FiExternalLink className="w-4 h-4 mr-1.5" />
                  Live Demo
                </a>
              </Button>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
};
