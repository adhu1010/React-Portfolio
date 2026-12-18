"use client";

import { MeshGradient } from "@paper-design/shaders-react";

export const Background = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 h-full w-full overflow-hidden bg-[#070a12]"
    >
      {/* Subtle deep-slate neural mesh (no harsh white flashes for guaranteed text contrast) */}
      <MeshGradient
        className="absolute inset-0 h-full w-full opacity-55"
        colors={["#060913", "#0c1e35", "#1e1b4b", "#0f3d5e", "#17203a"]}
        speed={0.18}
      />

      {/* Fine engineering grid overlay */}
      <div className="neural-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

      {/* Soft ambient radial glows */}
      <div className="absolute -top-40 left-1/4 h-[32rem] w-[32rem] rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 h-[28rem] w-[28rem] rounded-full bg-secondary/10 blur-[120px]" />

      {/* Readability vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#070a12]/40 via-[#070a12]/35 to-[#070a12]/80" />
    </div>
  );
};
