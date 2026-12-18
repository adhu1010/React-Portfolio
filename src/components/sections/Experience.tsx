"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { experienceData } from "@/constant";
import { ExperienceCard } from "../Cards";
import { nasalization, mono } from "@/app/fonts";

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-80px",
  });

  return (
    <section
      ref={ref}
      id="experience"
      className="py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-14 space-y-2"
      >
        <p className={`${mono.className} text-xs uppercase tracking-[0.22em] text-primary`}>
          Career Path
        </p>
        <h2
          className={`${nasalization.className} text-3xl sm:text-4xl md:text-5xl font-bold heading-gradient`}
        >
          Experience
        </h2>
        <p className="text-sm text-muted-foreground max-w-xl mx-auto">
          Hands-on industry experience shipping software and collaborating in agile
          teams.
        </p>
      </motion.div>

      <div className="relative pl-6 sm:pl-10">
        {/* Continuous timeline rail */}
        <motion.div
          className="absolute left-[7px] sm:left-[15px] top-3 bottom-3 w-px bg-gradient-to-b from-primary/70 via-secondary/40 to-transparent"
          initial={{ scaleY: 0, originY: 0 }}
          animate={isInView ? { scaleY: 1 } : { scaleY: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        />

        <div className="space-y-8">
          {experienceData.map((exp, index) => (
            <ExperienceCard
              key={`${exp.company}-${index}`}
              role={exp.role}
              year={exp.year}
              description={exp.description}
              company={exp.company}
              location={exp.location}
              technologies={exp.technologies}
              url={exp.url}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
