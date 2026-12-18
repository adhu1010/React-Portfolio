"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

import { RiMenu4Fill, RiCloseLargeFill } from "react-icons/ri";

import { syne } from "@/app/fonts";
import { Button } from "../ui/button";
import { createBlurDataURL } from "@/lib/BlurDataURL";
import { selfData } from "@/constant";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#contact", label: "Contact" },
];

export const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const pathname = usePathname();
  const isResumePage = pathname === "/resume";

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setIsScrolled(currentScrollY > 40);

      if (currentScrollY < lastScrollY.current || currentScrollY < 100) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current && currentScrollY > 120) {
        setIsVisible(false);
        setIsMenuOpen(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-4 left-0 right-0 z-50 transition-all duration-300 ease-out px-3 sm:px-6 ${
        isVisible ? "translate-y-0 opacity-100" : "-translate-y-24 opacity-0"
      }`}
    >
      <div
        className={`floating-nav rounded-2xl px-4 sm:px-6 py-3 transition-all duration-300 max-w-6xl mx-auto ${
          isScrolled ? "shadow-2xl border-primary/25" : "shadow-lg"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center space-x-2.5 sm:space-x-3 group"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-card/80 border border-primary/30 flex items-center justify-center p-1.5 group-hover:border-primary/70 group-hover:scale-105 transition-all duration-200">
              <Image
                src="/images/logo.png"
                alt="Adhwaith K P logo"
                width={32}
                height={32}
                placeholder="blur"
                loading="lazy"
                quality={100}
                blurDataURL={`${createBlurDataURL({
                  width: 32,
                  height: 32,
                })}`}
                className="object-contain w-full h-full"
              />
            </div>
            <span
              className={`${syne.className} font-bold tracking-[-0.02em] text-foreground group-hover:text-primary transition-colors text-base sm:text-lg leading-none`}
            >
              {selfData.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-lg transition-colors duration-200"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:block">
            <Button
              size="sm"
              asChild
              className="btn-primary rounded-xl px-4 font-medium"
            >
              {isResumePage ? (
                <a
                  href="/docs/Adhwaith_K_P_Resume.pdf"
                  download="Adhwaith_K_P_Resume.pdf"
                >
                  Download Resume
                </a>
              ) : (
                <Link href="/resume">Resume</Link>
              )}
            </Button>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-lg text-foreground hover:bg-white/10 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50"
            aria-label="Toggle mobile menu"
          >
            {isMenuOpen ? (
              <RiCloseLargeFill size={20} />
            ) : (
              <RiMenu4Fill size={20} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="pt-4 pb-2 border-t border-border/60 mt-3 space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-lg transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <Button asChild className="w-full btn-primary rounded-xl font-medium">
                {isResumePage ? (
                  <a
                    href="/docs/Adhwaith_K_P_Resume.pdf"
                    download="Adhwaith_K_P_Resume.pdf"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Download Resume
                  </a>
                ) : (
                  <Link href="/resume" onClick={() => setIsMenuOpen(false)}>
                    Resume
                  </Link>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
