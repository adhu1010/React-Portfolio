"use client";

import { useRouter, usePathname } from "next/navigation";
import { motion } from "motion/react";

import Link from "next/link";

import { FaHouse, FaArrowLeft } from "react-icons/fa6";

import { Navbar, Footer, Background } from "@/components/common";
import { Button } from "@/components/ui/button";
import { nasalization } from "@/app/fonts";

export default function NotFound() {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="min-h-screen relative flex flex-col">
      <Background />
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-6 pt-32 pb-16">
        <div className="max-w-2xl mx-auto w-full text-center">
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-3">
              <h1
                className={`${nasalization.className} text-7xl sm:text-9xl font-bold heading-gradient leading-none`}
              >
                404
              </h1>
              <h2
                className={`${nasalization.className} text-2xl sm:text-4xl font-bold text-foreground`}
              >
                Page Not Found
              </h2>
            </div>

            <div className="glass-card rounded-2xl p-6 space-y-3">
              <p className="text-sm sm:text-base text-muted-foreground">
                The page you&apos;re looking for doesn&apos;t exist or has been moved.
              </p>
              <code className="inline-block px-4 py-1.5 bg-primary/10 border border-primary/25 rounded-lg text-primary font-mono text-sm break-all">
                {pathname}
              </code>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <Button
                onClick={() => router.push("/")}
                size="lg"
                className="btn-primary rounded-xl min-w-[170px] font-semibold"
              >
                <FaHouse className="w-4 h-4 mr-2" />
                Go Home
              </Button>

              <Button
                onClick={() => router.back()}
                variant="outline"
                size="lg"
                className="btn-glass rounded-xl min-w-[170px]"
              >
                <FaArrowLeft className="w-4 h-4 mr-2" />
                Go Back
              </Button>
            </div>

            <div className="pt-4">
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-4">
                Quick Navigation
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {[
                  { href: "/#about", label: "About" },
                  { href: "/#skills", label: "Skills" },
                  { href: "/#experience", label: "Experience" },
                  { href: "/#projects", label: "Projects" },
                  { href: "/resume", label: "Resume" },
                  { href: "/#contact", label: "Contact" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-3 py-1.5 text-sm rounded-lg border border-border bg-card/50 text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
