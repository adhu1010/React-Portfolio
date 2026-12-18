"use client";

import { nasalization } from "@/app/fonts";
import { selfData } from "@/constant";
import { motion } from "motion/react";
import { FC } from "react";
import { Background } from "./Background";

interface H1ComponentProps {
  name: string;
  y_initialValue: number;
}

const H1_Component: FC<H1ComponentProps> = ({ name, y_initialValue }) => {
  return (
    <motion.h1
      initial={{ y: y_initialValue, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`text-foreground text-3xl sm:text-5xl font-bold tracking-wider ${nasalization.className}`}
    >
      {name}
    </motion.h1>
  );
};

export const PreLoader = () => {
  return (
    <motion.div
      className="overflow-hidden w-full h-screen fixed inset-0 z-50"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="flex flex-col items-center justify-center fixed inset-0 gap-4">
        <Background />

        <motion.div
          className="flex justify-center items-center tracking-widest mx-auto container px-4"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
        >
          <H1_Component name={selfData.first_name} y_initialValue={36} />
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mx-3 text-primary text-3xl sm:text-5xl font-light"
          >
            /
          </motion.span>
          <H1_Component name={selfData.last_name} y_initialValue={-36} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="font-mono text-xs sm:text-sm uppercase tracking-[0.25em] text-primary/90"
        >
          {selfData.jobTitle}
        </motion.p>
      </div>
    </motion.div>
  );
};
