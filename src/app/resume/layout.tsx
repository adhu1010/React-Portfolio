import type { Metadata } from "next";
import { resumeKeywords } from "@/constant";
import { generateResumeStructuredData } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Resume - Adhwaith K P | AI Engineer",
  description:
    "View and download Adhwaith K P's professional resume. AI Engineer & Full-Stack Developer specializing in NLP, Agentic RAG, PyTorch, React, and Next.js.",
  keywords: resumeKeywords,
  openGraph: {
    title: "Resume - Adhwaith K P | AI Engineer",
    description:
      "View and download Adhwaith K P's professional resume featuring his AI/ML projects, internship experience, and full-stack skills.",
    url: "https://adhwaith.vercel.app/resume",
    siteName: "Adhwaith K P",
    images: [
      {
        url: "/images/me.png",
        width: 1200,
        height: 1600,
        alt: "Adhwaith K P Resume",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume - Adhwaith K P | Software & AI Engineer",
    description:
      "View Adhwaith K P's resume — Software & AI Engineer.",
    images: ["/images/me.png"],
  },
};

export default function ResumeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const resumeStructuredData = generateResumeStructuredData();

  return (
    <>
      <link
        rel="preload"
        href="/docs/Adhwaith_K_P_Resume.pdf"
        as="fetch"
        type="application/pdf"
        crossOrigin="anonymous"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(resumeStructuredData),
        }}
      />
      {children}
    </>
  );
}
