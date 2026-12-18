"use client";

import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Navbar, Footer, Background } from "@/components/common";
import { nasalization, mono } from "@/app/fonts";
import { PDFErrorBoundary } from "@/components/PDFErrorBoundary";
import {
  HiDownload,
  HiOutlineArrowsExpand,
  HiExternalLink,
} from "react-icons/hi";

interface HTMLIFrameElementWithFullscreen extends HTMLIFrameElement {
  webkitRequestFullscreen?: () => Promise<void>;
  msRequestFullscreen?: () => Promise<void>;
}

interface DocumentWithFullscreen extends Document {
  webkitExitFullscreen?: () => Promise<void>;
  msExitFullscreen?: () => Promise<void>;
}

export default function Resume() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const PDF_URL = "/docs/Adhwaith_K_P_Resume.pdf";

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    document.addEventListener("webkitfullscreenchange", handleFullscreenChange);
    document.addEventListener("mozfullscreenchange", handleFullscreenChange);
    document.addEventListener("MSFullscreenChange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      document.removeEventListener("webkitfullscreenchange", handleFullscreenChange);
      document.removeEventListener("mozfullscreenchange", handleFullscreenChange);
      document.removeEventListener("MSFullscreenChange", handleFullscreenChange);
    };
  }, []);

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      const iframe = document.querySelector(
        "iframe"
      ) as HTMLIFrameElementWithFullscreen;
      if (iframe?.requestFullscreen) {
        iframe.requestFullscreen();
        setIsFullscreen(true);
      } else if (iframe?.webkitRequestFullscreen) {
        iframe.webkitRequestFullscreen();
        setIsFullscreen(true);
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      } else if ((document as DocumentWithFullscreen).webkitExitFullscreen) {
        (document as DocumentWithFullscreen).webkitExitFullscreen?.();
      } else if ((document as DocumentWithFullscreen).msExitFullscreen) {
        (document as DocumentWithFullscreen).msExitFullscreen?.();
      }
      setIsFullscreen(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Background />
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center md:text-left space-y-1">
            <p className={`${mono.className} text-xs uppercase tracking-[0.22em] text-primary`}>
              Curriculum Vitae
            </p>
            <h1
              className={`${nasalization.className} text-4xl md:text-5xl font-bold heading-gradient`}
            >
              Resume
            </h1>
            <p className="text-sm text-muted-foreground">
              View, expand, or download my latest resume.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={toggleFullscreen}
              className="btn-glass flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium"
            >
              <HiOutlineArrowsExpand className="w-4 h-4 text-primary" />
              <span>{isFullscreen ? "Exit Fullscreen" : "Fullscreen"}</span>
            </button>

            <a
              href={PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium"
            >
              <HiExternalLink className="w-4 h-4 text-primary" />
              <span>Open in New Tab</span>
            </a>

            <a
              href={PDF_URL}
              download="Adhwaith_K_P_Resume.pdf"
              className="btn-primary flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
            >
              <HiDownload className="w-4 h-4" />
              <span>Download PDF</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          className="relative overflow-hidden rounded-2xl glass-card p-2 sm:p-3"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <PDFErrorBoundary pdfUrl={PDF_URL}>
            <div
              className="pdf-container relative w-full overflow-hidden bg-white rounded-xl"
              style={{ height: "800px" }}
            >
              <div className="pdf-viewer h-full">
                <iframe
                  src={`${PDF_URL}#view=FitH&toolbar=0&navpanes=0&scrollbar=1`}
                  width="100%"
                  height="800px"
                  className="border-0 rounded-xl"
                  title="Adhwaith K P Resume PDF"
                  allow="fullscreen"
                />
              </div>
            </div>
          </PDFErrorBoundary>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
