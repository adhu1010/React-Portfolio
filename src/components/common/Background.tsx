"use client";

import { MeshGradient } from "@paper-design/shaders-react";

export const Background = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 h-full w-full overflow-hidden bg-[#060606]"
    >
      {/* Subtle monochrome obsidian & graphite animated mesh */}
      <MeshGradient
        className="absolute inset-0 h-full w-full opacity-55"
        colors={["#050505", "#141414", "#262626", "#0d0d0d", "#1c1c1c"]}
        speed={0.18}
      />

      {/* Fine monochrome architectural grid */}
      <div className="neural-grid absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

      {/* Soft silver/graphite ambient radial glows */}
      <div className="absolute -top-40 left-1/4 h-[32rem] w-[32rem] rounded-full bg-white/[0.04] blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 h-[28rem] w-[28rem] rounded-full bg-neutral-400/[0.05] blur-[120px]" />

      {/* Readability vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#060606]/40 via-[#060606]/35 to-[#060606]/80" />
    </div>
  );
};
