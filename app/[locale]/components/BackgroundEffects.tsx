"use client";

export default function BackgroundEffects() {
  return (
    <div className="fixed inset-0 z-0">
      {/* Base gradient - dark with warm undertones */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#120a0f] to-[#0a0a0f]" />
      <div className="absolute inset-0 bg-cyber-grid opacity-40" />

      {/* Pink orb - Express side */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#f472b6]/10 rounded-full blur-3xl animate-pulse" />

      {/* Blue orb - Next side */}
      <div
        className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#38bdf8]/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      {/* Center gradient orb - Pink to Blue transition */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-[#f472b6]/8 via-[#ec4899]/5 to-[#38bdf8]/8 rounded-full blur-3xl" />

      {/* Additional rose accent */}
      <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-[#fb7185]/5 rounded-full blur-3xl" />

      {/* Additional sky blue accent */}
      <div className="absolute bottom-1/3 left-1/3 w-48 h-48 bg-[#7dd3fc]/5 rounded-full blur-3xl" />
    </div>
  );
}
