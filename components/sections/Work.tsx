"use client";

import { work } from "@/data/content";
import SectionHeader from "@/components/ui/SectionHeader";

const typeColors: Record<string, string> = {
  "PART-TIME": "text-accent border-accent/30 bg-accent/5",
  "FULL-TIME": "text-green-400 border-green-400/30 bg-green-400/5",
  INTERNSHIP: "text-badge-gold border-badge-gold/30 bg-badge-gold/5",
  CONTRACT: "text-purple-400 border-purple-400/30 bg-purple-400/5",
};

export default function Work() {
  return (
    <section id="work" className="py-20">
      <div className="max-w-[900px] mx-auto px-6">
        <SectionHeader
          title="Work Experience"
          subtitle="Professional roles, internships, and industry experience"
        />

        <div className="flex flex-col gap-4">
          {work.map((entry, i) => (
            <div
              key={i}
              className="bg-surface border border-[#1e2d40] rounded-xl p-6 transition-all hover:border-accent/40 hover:shadow-[0_0_20px_#00b4d826] hover:-translate-y-0.5"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-base font-bold text-primary">{entry.company}</h3>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full border font-medium ${typeColors[entry.type]}`}
                    >
                      {entry.type}
                    </span>
                  </div>
                  <p className="text-accent text-sm mt-0.5">{entry.role}</p>
                  <p className="text-muted text-xs mt-0.5">{entry.location}</p>
                </div>
                <span className="text-xs text-muted whitespace-nowrap bg-[#0a0f1a] px-3 py-1 rounded-full border border-[#1e2d40]">
                  {entry.dateStart} — {entry.dateEnd}
                </span>
              </div>

              <ul className="space-y-1.5 mb-4">
                {entry.bullets.map((b, j) => (
                  <li key={j} className="flex gap-2 text-sm text-muted">
                    <span className="text-accent mt-1 flex-shrink-0">›</span>
                    {b}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {entry.tags.map((tag) => (
                  <span key={tag} className="tag-pill">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
