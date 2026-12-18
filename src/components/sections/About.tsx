"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { nasalization, mono } from "@/app/fonts";
import { selfData } from "@/constant";
import Link from "next/link";
import { LuGraduationCap, LuMapPinned, LuCalendar } from "react-icons/lu";

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-80px",
  });

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative"
    >
      <div className="grid md:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Portrait Photo (3:4 dark canvas portrait) */}
        <motion.div
          className="md:col-span-5 flex justify-center md:justify-start"
          initial={{ opacity: 0, x: -28 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -28 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative group w-full max-w-sm">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary/35 via-secondary/25 to-accent/25 blur-lg opacity-55 group-hover:opacity-90 transition-opacity duration-500" />
            <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden glass-card border border-primary/25 bg-[#070a12]">
              <Image
                src="/images/me.png"
                alt={selfData.name}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 384px"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              {/* Soft edge fade melting portrait seamlessly into the obsidian canvas */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070a12]/80 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5 rounded-2xl" />

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                <Link
                  href={`https://www.google.com/maps/place/${selfData.current_location.city}+${selfData.current_location.state}+${selfData.current_location.country}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/80 backdrop-blur-md border border-primary/30 text-xs text-foreground hover:border-primary/70 transition-colors"
                >
                  <LuMapPinned className="w-3.5 h-3.5 text-primary" />
                  <span>
                    {selfData.current_location.city}, {selfData.current_location.state}
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Narrative, Highlights & Education */}
        <motion.div
          className="md:col-span-7 space-y-6"
          initial={{ opacity: 0, x: 28 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 28 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="space-y-2">
            <p className={`${mono.className} text-xs uppercase tracking-[0.22em] text-primary`}>
              Profile
            </p>
            <h2
              className={`${nasalization.className} text-3xl sm:text-4xl md:text-5xl font-bold heading-gradient`}
            >
              About Me
            </h2>
          </div>

          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-muted-foreground">
            {selfData.about.map((paragraph, index) => (
              <p
                key={index}
                className="hover:text-foreground transition-colors duration-200"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Highlight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {selfData.highlights.map((item) => (
              <div
                key={item.label}
                className="glass-card rounded-xl p-4 space-y-1"
              >
                <p className={`${mono.className} text-[11px] uppercase tracking-wider text-primary`}>
                  {item.label}
                </p>
                <p className="text-sm font-semibold text-foreground">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          {/* Education Summary Card */}
          <div className="glass-card rounded-2xl p-5 space-y-3 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-primary/15 border border-primary/25 text-primary flex-shrink-0">
                  <LuGraduationCap className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">
                    {selfData.education.degree}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {selfData.education.college}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-card border border-border text-muted-foreground">
                  <LuCalendar className="w-3 h-3 text-primary" />
                  {selfData.education.duration}
                </span>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary font-mono font-medium">
                  CGPA {selfData.education.cgpa}
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {selfData.education.coursework.map((course) => (
                <span key={course} className="tech-badge text-[11px]">
                  {course}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
