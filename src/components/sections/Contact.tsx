"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { IconType } from "react-icons";
import { IoLocationOutline, IoMailOutline } from "react-icons/io5";

import { selfData } from "@/constant";
import { nasalization, mono } from "@/app/fonts";
import { ContactFormCard, ContactSocials } from "@/components/Cards";

export const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="text-center mb-14 space-y-2"
      >
        <p className={`${mono.className} text-xs uppercase tracking-[0.22em] text-primary`}>
          Get In Touch
        </p>
        <h2
          className={`${nasalization.className} text-3xl sm:text-4xl md:text-5xl font-bold heading-gradient`}
        >
          Let&apos;s Connect
        </h2>
        <p className="text-sm text-muted-foreground max-w-xl mx-auto">
          Interested in AI Engineering collaborations, full-time roles, or discussing
          LLMs &amp; RAG architectures? Drop a message.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-7">
          <ContactFormCard />
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-semibold font-nasalization text-foreground">
              Direct Contact
            </h3>
            <ContactItem
              icon={IoMailOutline}
              label="Email"
              value={selfData.email}
              href={`mailto:${selfData.email}`}
            />
            <ContactItem
              icon={IoLocationOutline}
              label="Location"
              value={`${selfData.current_location.city}, ${selfData.current_location.state}, ${selfData.current_location.country}`}
            />
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-4">
            <h3 className="text-lg font-semibold font-nasalization text-foreground">
              Find Me Online
            </h3>
            <ContactSocials />
          </div>
        </div>
      </div>
    </section>
  );
};

interface ContactItemProps {
  icon: IconType;
  label: string;
  value: string;
  href?: string;
}

const ContactItem: React.FC<ContactItemProps> = ({
  icon: Icon,
  label,
  value,
  href,
}) => {
  const content = (
    <div className="p-3 rounded-xl transition-all duration-200 hover:bg-white/5 border border-transparent hover:border-primary/25 group">
      <div className="flex items-center space-x-3.5">
        <div className="p-2.5 rounded-lg bg-primary/15 border border-primary/25 text-primary">
          <Icon className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
            {label}
          </p>
          <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors break-all">
            {value}
          </p>
        </div>
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block">
        {content}
      </Link>
    );
  }

  return content;
};
