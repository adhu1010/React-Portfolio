"use client";

import React, { Component, ErrorInfo, ReactNode } from "react";
import { motion } from "motion/react";
import { HiExternalLink, HiDownload } from "react-icons/hi";

interface Props {
  children: ReactNode;
  pdfUrl: string;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class PDFErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("PDF Error Boundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col justify-center items-center h-full p-8 text-center relative bg-card rounded-xl">
          <motion.div
            className="space-y-6 relative z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-destructive text-xl font-semibold">
              PDF Viewer Error
            </div>

            <p className="text-muted-foreground text-base max-w-md">
              An unexpected error occurred while loading the PDF preview. You can
              still open or download the file directly.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={this.props.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold"
              >
                <HiExternalLink className="w-4 h-4" />
                Open PDF in New Tab
              </a>

              <a
                href={this.props.pdfUrl}
                download="Adhwaith_K_P_Resume.pdf"
                className="btn-glass flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium"
              >
                <HiDownload className="w-4 h-4" />
                Download PDF
              </a>
            </div>

            <button
              onClick={() => this.setState({ hasError: false })}
              className="mt-2 px-5 py-2 rounded-lg text-sm border border-primary/30 bg-primary/10 hover:bg-primary/20 text-foreground transition-colors"
            >
              Try Again
            </button>
          </motion.div>
        </div>
      );
    }

    return this.props.children;
  }
}
