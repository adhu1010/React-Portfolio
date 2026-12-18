"use client";

import Link from "next/link";
import { IconType } from "react-icons";
import { motion } from "motion/react";

import { SiLeetcode } from "react-icons/si";
import { FaGithub, FaLinkedinIn, FaTwitter } from "react-icons/fa6";

import { selfData } from "@/constant";

export const ContactSocials = () => {
  const socialLinks = [
    {
      Icon: FaGithub,
      label: "GitHub",
      link: `https://github.com/${selfData.socials_username.github}`,
    },
    {
      Icon: FaLinkedinIn,
      label: "LinkedIn",
      link: `https://www.linkedin.com/in/${selfData.socials_username.linkedin}`,
    },
    {
      Icon: FaTwitter,
      label: "Twitter / X",
      link: `https://twitter.com/${selfData.socials_username.twitter}`,
    },
    {
      Icon: SiLeetcode,
      label: "LeetCode",
      link: `https://leetcode.com/${selfData.socials_username.leetcode}`,
    },
  ];

  return (
    <ul className="grid grid-cols-2 gap-3">
      {socialLinks.map((social) => (
        <ContactSocialItem
          key={social.label}
          Icon={social.Icon}
          label={social.label}
          link={social.link}
        />
      ))}
    </ul>
  );
};

const ContactSocialItem = ({
  Icon,
  label,
  link,
}: {
  Icon: IconType;
  label: string;
  link: string;
}) => {
  return (
    <motion.li whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
      <Link
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-input/70 border border-border text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-200"
      >
        <Icon className="w-4 h-4 flex-shrink-0" />
        <span className="text-sm font-medium">{label}</span>
      </Link>
    </motion.li>
  );
};
