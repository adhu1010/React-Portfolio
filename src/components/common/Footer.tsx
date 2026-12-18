"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";

import { TbHeart, TbHeartFilled } from "react-icons/tb";
import { LuGithub, LuLinkedin, LuTwitter, LuMail } from "react-icons/lu";

import { CursorGlowName } from "./CursorGlowName";
import { selfData } from "@/constant/";

export const Footer = () => {
  const [isHeartFilled, setIsHeartFilled] = useState(false);
  const toggleHeart = () => setIsHeartFilled((prev) => !prev);

  const socialLinks = [
    {
      icon: LuGithub,
      href: `https://github.com/${selfData.socials_username.github}`,
      label: "GitHub",
    },
    {
      icon: LuLinkedin,
      href: `https://linkedin.com/in/${selfData.socials_username.linkedin}`,
      label: "LinkedIn",
    },
    {
      icon: LuTwitter,
      href: `https://twitter.com/${selfData.socials_username.twitter}`,
      label: "Twitter",
    },
    { icon: LuMail, href: `mailto:${selfData.email}`, label: "Email" },
  ];

  return (
    <footer className="relative bg-background/60 backdrop-blur-lg border-t border-border/60 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -bottom-24 right-1/4 w-72 h-72 rounded-full bg-primary/10 blur-[100px]" />
        <div className="absolute -top-24 left-1/4 w-72 h-72 rounded-full bg-secondary/10 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-3">
            <motion.span
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              <Image
                src="/images/logo.png"
                alt="Adhwaith K P logo"
                width={38}
                height={38}
                loading="lazy"
                sizes="38px"
                className="w-9 h-9 object-contain bg-card/70 border border-primary/40 p-1.5 rounded-xl"
              />
            </motion.span>
            <div>
              <h3 className="leading-none">
                <CursorGlowName
                  text={selfData.name}
                  glowRadius={65}
                  className="font-bold tracking-[-0.02em] text-lg leading-none"
                />
              </h3>
              <p className="text-xs text-muted-foreground font-mono mt-1">
                {selfData.jobTitle}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={link.label}
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-border bg-card/60 hover:border-primary/60 hover:bg-primary/10 hover:text-primary text-muted-foreground transition-all duration-200"
              >
                <link.icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent my-6" />

        <div className="text-xs text-center text-muted-foreground flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="flex items-center justify-center gap-1.5">
            Built with
            <button
              onClick={toggleHeart}
              className="text-primary hover:scale-110 transition-transform"
              aria-label="Toggle heart"
            >
              {isHeartFilled ? <TbHeartFilled /> : <TbHeart />}
            </button>
            by
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-foreground hover:text-primary transition-colors font-medium"
            >
              {selfData.name}
            </button>
          </p>
          <span>© {new Date().getFullYear()} · All rights reserved</span>
        </div>
      </div>
    </footer>
  );
};
