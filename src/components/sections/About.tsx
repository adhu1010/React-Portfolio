"use client";

import Image from "next/image";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { nasalization, mono } from "@/app/fonts";
import { selfData } from "@/constant";
import Link from "next/link";
import { LuMapPinned } from "react-icons/lu";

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
        {/* Profile Image */}
        <motion.div
          className="md:col-span-5 flex justify-center md:justify-start"
          initial={{ opacity: 0, x: -32 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -32 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative group w-full max-w-sm">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary/40 via-secondary/25 to-accent/30 blur-md opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
            <div className="relative w-full aspect-[4/5] max-h-[420px] rounded-2xl overflow-hidden glass-card border border-primary/30">
              <Image
                src="/images/me.png"
                alt={selfData.name}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 384px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070a12]/70 via-transparent to-transparent" />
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

        {/* Narrative Content */}
        <motion.div
          className="md:col-span-7 space-y-6"
          initial={{ opacity: 0, x: 32 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 32 }}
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
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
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
        </motion.div>
      </div>
    </section>
  );
};
