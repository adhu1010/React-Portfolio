"use client";

import { useState, useEffect } from "react";
import { AnimatePresence } from "motion/react";

import { Navbar, Footer, PreLoader, Background } from "@/components/common";
import {
  Hero,
  About,
  Skills,
  Experience,
  Projects,
  Contact,
} from "@/components/sections";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTimer = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(loadTimer);
  }, []);

  return (
    <div className="min-h-screen relative">
      <AnimatePresence>{loading && <PreLoader key="preloader" />}</AnimatePresence>

      {!loading && (
        <>
          <Background />
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}
