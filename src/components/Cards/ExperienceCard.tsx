"use client";

import { FC, useRef } from "react";
import { motion, useInView } from "motion/react";
import { FiExternalLink } from "react-icons/fi";

import { Card } from "../ui/card";
import { Badge } from "../ui/badge";

interface ExperienceCardProps {
  role: string;
  year: string;
  location?: string;
  description: Array<string>;
  company: string;
  technologies: Array<string>;
  url?: string;
  index?: number;
}

export const ExperienceCard: FC<ExperienceCardProps> = ({
  role,
  year,
  location,
  description,
  company,
  technologies,
  url,
  index = 0,
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-50px",
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
      transition={{
        duration: 0.55,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative group"
    >
      {/* Timeline Node */}
      <div className="absolute -left-6 sm:-left-10 top-6 flex items-center justify-center">
        <span className="w-4 h-4 rounded-full bg-gradient-to-br from-primary to-secondary border-2 border-background shadow-[0_0_16px_hsl(var(--primary)/0.55)]" />
      </div>

      <Card className="glass-card rounded-2xl p-6 sm:p-7 gap-0 transition-all duration-300 group-hover:-translate-y-1">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-5">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold font-nasalization text-foreground">
              {role}
            </h3>
            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm sm:text-base font-medium text-primary hover:text-primary/80 transition-colors mt-1"
              >
                {company}
                <FiExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <p className="text-sm sm:text-base font-medium text-primary mt-1">
                {company}
              </p>
            )}
            {location && (
              <p className="text-xs text-muted-foreground mt-0.5">{location}</p>
            )}
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono bg-primary/10 border border-primary/25 text-primary w-fit">
            {year}
          </span>
        </div>

        <ul className="space-y-2.5 mb-6">
          {description.map((point, pointIndex) => (
            <li
              key={pointIndex}
              className="text-sm leading-relaxed text-muted-foreground flex items-start"
            >
              <span className="w-1.5 h-1.5 rounded-full mt-2 mr-3 flex-shrink-0 bg-accent" />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <Badge
              key={tech}
              variant="outline"
              className="tech-badge border-primary/25 hover:bg-primary/20"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </Card>
    </motion.div>
  );
};
