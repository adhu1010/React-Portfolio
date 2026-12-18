"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { FaGithub, FaLinkedinIn, FaArrowRight } from "react-icons/fa6";
import { HiDocumentText } from "react-icons/hi";

import { Button } from "@/components/ui/button";
import { selfData } from "@/constant";

import { mono, nasalization, syne } from "@/app/fonts";

export const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-start px-4 sm:px-6 lg:px-8 pt-28 pb-16 relative"
    >
      <div className="max-w-6xl mx-auto w-full relative z-10">
        <motion.div
          className="max-w-3xl space-y-7"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Availability / Role Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-primary/30 bg-card/70 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span className={`${mono.className} text-xs tracking-wide text-primary`}>
              {selfData.availability}
            </span>
          </motion.div>

          {/* Name & Positioning */}
          <div className="space-y-4">
            <div className="relative inline-block">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-6 -inset-y-3 rounded-full bg-gradient-to-r from-cyan-400/20 via-sky-500/15 to-indigo-500/20 blur-2xl opacity-80"
              />
              <motion.h1
                className={`${syne.className} relative font-extrabold tracking-[-0.03em] text-5xl sm:text-6xl lg:text-7xl leading-[1.06] py-1 name-glow`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                {selfData.name}
              </motion.h1>
            </div>

            <motion.p
              className={`${nasalization.className} text-xl sm:text-2xl md:text-3xl tracking-wide heading-gradient`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
            >
              {selfData.jobTitle} — {selfData.subtitle}
            </motion.p>

            <motion.p
              className="text-base sm:text-lg max-w-2xl leading-relaxed text-muted-foreground"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.44 }}
            >
              {selfData.bio}
            </motion.p>
          </div>

          {/* Core Focus Tags */}
          <motion.div
            className="flex flex-wrap gap-2"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.54 }}
          >
            {["Python", "AWS & PySpark", "Agentic RAG", "FastAPI", "React & Next.js"].map(
              (tag) => (
                <span key={tag} className="tech-badge">
                  {tag}
                </span>
              )
            )}
          </motion.div>

          {/* Actions */}
          <motion.div
            className="flex flex-wrap items-center gap-3.5 pt-2"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.64 }}
          >
            <Button
              asChild
              size="lg"
              className="btn-primary rounded-xl px-6 font-semibold shadow-lg"
            >
              <Link href="/#projects">
                Explore Projects
                <FaArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </Button>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="btn-glass rounded-xl px-6 font-medium"
            >
              <Link href="/resume">
                <HiDocumentText className="w-4 h-4 mr-1 text-primary" />
                View Resume
              </Link>
            </Button>

            <div className="flex items-center gap-2 ml-1">
              <a
                href={`https://github.com/${selfData.socials_username.github}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="p-2.5 rounded-xl border border-border bg-card/60 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200"
              >
                <FaGithub className="w-4 h-4" />
              </a>
              <a
                href={`https://www.linkedin.com/in/${selfData.socials_username.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="p-2.5 rounded-xl border border-border bg-card/60 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200"
              >
                <FaLinkedinIn className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
