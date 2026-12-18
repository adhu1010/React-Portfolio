"use client";

import { motion } from "motion/react";

export const SkillCard = ({
  title,
  Icon,
  color,
  className = "",
}: {
  title: string;
  Icon: React.FC<React.SVGProps<SVGSVGElement>>;
  color: string;
  className?: string;
}) => {
  return (
    <motion.div
      className={`${className} flex flex-row items-center gap-3 px-4 py-2.5 rounded-xl glass-card group cursor-default`}
      whileHover={{ y: -3, scale: 1.03 }}
      transition={{ duration: 0.2 }}
    >
      <div className="h-6 w-6 flex items-center justify-center flex-shrink-0">
        <Icon
          className="w-5 h-5 transition-transform duration-200 group-hover:scale-110"
          style={{ color }}
        />
      </div>
      <span className="text-sm font-medium text-foreground/85 group-hover:text-foreground transition-colors whitespace-nowrap">
        {title}
      </span>
    </motion.div>
  );
};
