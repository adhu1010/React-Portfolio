"use client";

import { motion } from "motion/react";
import React, { useRef, useEffect, useState, FC } from "react";

import { nasalization, mono } from "@/app/fonts";
import { skillsData } from "@/constant";
import { SkillCard } from "@/components/Cards";

interface LogoProps {
  title: string;
  logoComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  color?: string;
}

interface SkillsDataProps {
  title: string;
  data: LogoProps[];
}

interface MarqueeProps {
  title: string;
  skills: LogoProps[];
  direction: "left" | "right";
}

const Marquee: FC<MarqueeProps> = ({ title, skills, direction }) => {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [marqueeWidth, setMarqueeWidth] = useState(0);

  useEffect(() => {
    const measureWidth = () => {
      if (marqueeRef.current) {
        setMarqueeWidth(marqueeRef.current.scrollWidth / 2);
      }
    };

    measureWidth();
    window.addEventListener("resize", measureWidth);

    return () => window.removeEventListener("resize", measureWidth);
  }, [skills]);

  const speedFactor = 38;
  const animationDuration = marqueeWidth > 0 ? marqueeWidth / speedFactor : 25;

  const animateX =
    direction === "right" ? [0, -marqueeWidth] : [-marqueeWidth, 0];

  return (
    <div className="space-y-2.5">
      <p
        className={`${mono.className} text-xs uppercase tracking-[0.2em] text-muted-foreground text-center`}
      >
        {title}
      </p>
      <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <motion.div
          ref={marqueeRef}
          className="flex flex-row gap-4 whitespace-nowrap w-max"
          animate={marqueeWidth > 0 ? { x: animateX } : {}}
          transition={{
            repeat: Infinity,
            duration: animationDuration,
            ease: "linear",
          }}
        >
          {[...skills, ...skills].map((skill, index) => (
            <SkillCard
              key={`${skill.title}-${index}`}
              title={skill.title}
              color={skill.color || "#38bdf8"}
              Icon={skill.logoComponent}
              className="flex-shrink-0"
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export const Skills = () => {
  return (
    <section id="skills" className="py-24 overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 space-y-2">
          <p className={`${mono.className} text-xs uppercase tracking-[0.22em] text-primary`}>
            Technical Arsenal
          </p>
          <motion.h2
            className={`${nasalization.className} text-3xl sm:text-4xl md:text-5xl font-bold heading-gradient`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Skills &amp; Stack
          </motion.h2>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto">
            Tools and frameworks I use to design, train, and deploy AI-powered
            applications.
          </p>
        </div>

        <div className="space-y-8">
          {(skillsData as SkillsDataProps[]).map((category, index) => (
            <Marquee
              key={category.title}
              title={category.title}
              skills={category.data}
              direction={index % 2 === 0 ? "right" : "left"}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
