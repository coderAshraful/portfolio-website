"use client";

import { awards } from "@/data/content";
import SectionHeader from "@/components/ui/SectionHeader";

const medalIcon: Record<string, string> = {
  gold: "🥇",
  silver: "🥈",
  bronze: "🥉",
};

const medalBorder: Record<string, string> = {
  gold: "border-badge-gold/40 hover:border-badge-gold/70",
  silver: "border-badge-silver/40 hover:border-badge-silver/70",
  bronze: "border-badge-bronze/40 hover:border-badge-bronze/70",
};

export default function Awards() {
  return (
    <section id="awards" className="py-20">
      <div className="max-w-[900px] mx-auto px-6">
        <SectionHeader
          title="Honors & Awards"
          subtitle="Recognition in olympiads, competitions, and leadership"
        />

        {/* Summary stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {awards.stats.map((s) => (
            <div
              key={s.label}
              className="bg-surface border border-[#1e2d40] rounded-xl p-4 text-center hover:border-accent/30 transition-colors"
            >
              <div className="text-sm font-semibold text-accent">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Categories */}
        <div className="flex flex-col gap-12">
          {awards.categories.map((category) => (
            <div key={category.title}>
              <h3 className="text-sm font-semibold text-muted uppercase tracking-widest mb-5 border-b border-[#1e2d40] pb-2">
                {category.title}
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.items.map((item, i) => (
                  <div
                    key={i}
                    className={`bg-surface border rounded-xl p-5 transition-all hover:-translate-y-0.5 hover:shadow-[0_0_20px_#00b4d826] ${
                      item.medal
                        ? medalBorder[item.medal]
                        : "border-[#1e2d40] hover:border-accent/40"
                    }`}
                  >
                    <div className="flex items-start gap-2 mb-2">
                      {item.medal && (
                        <span className="text-lg flex-shrink-0">
                          {medalIcon[item.medal]}
                        </span>
                      )}
                      <h4 className="text-sm font-semibold text-primary leading-snug">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-xs text-muted mb-1">{item.issuer}</p>
                    <p className="text-xs text-accent/70">{item.date}</p>
                    <p className="text-xs text-muted mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
