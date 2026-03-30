"use client";

import { hero } from "@/data/content";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Floating orbs */}
      <div
        className="absolute w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "#00b4d8",
          opacity: 0.04,
          top: "15%",
          left: "-10%",
          filter: "blur(60px)",
          animation: "float 12s ease-in-out infinite",
        }}
      />
      <div
        className="absolute w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: "#00b4d8",
          opacity: 0.04,
          top: "40%",
          right: "5%",
          filter: "blur(60px)",
          animation: "float 16s ease-in-out infinite",
          animationDelay: "-4s",
        }}
      />
      <div
        className="absolute w-72 h-72 rounded-full pointer-events-none"
        style={{
          background: "#00b4d8",
          opacity: 0.03,
          bottom: "10%",
          left: "30%",
          filter: "blur(80px)",
          animation: "float 20s ease-in-out infinite",
          animationDelay: "-8s",
        }}
      />

      <div className="max-w-[900px] mx-auto px-6 pt-20 pb-16 w-full">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            <span className="text-primary">{hero.name} — </span>
            <span className="text-accent">{hero.tagline}</span>
          </h1>
          <p className="text-muted text-lg sm:text-xl mb-10 leading-relaxed">
            {hero.subline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={hero.ctaPrimary.href}
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-accent text-[#0a0f1a] font-semibold transition-all hover:scale-[1.02] hover:bg-accent-hover hover:brightness-110 active:scale-100"
            >
              {hero.ctaPrimary.label}
            </a>
            <a
              href={hero.ctaSecondary.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-[#1e2d40] text-primary font-semibold transition-all hover:scale-[1.02] hover:border-accent/50 hover:text-accent active:scale-100"
            >
              {hero.ctaSecondary.label} ↗
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </section>
  );
}
