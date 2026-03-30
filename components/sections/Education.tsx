"use client";

import { education } from "@/data/content";
import SectionHeader from "@/components/ui/SectionHeader";

const institutionIcons: Record<string, string> = {
  "Pearson College UWC": "🌍",
  "Dhaka College": "🎓",
  "Alliance Française de Dhaka": "🇫🇷",
  "Hasan Ali Government High School": "🏫",
};

export default function Education() {
  return (
    <section id="education" className="py-20">
      <div className="max-w-[900px] mx-auto px-6">
        <SectionHeader
          title="Education"
          subtitle="Academic journey and coursework"
        />

        <div className="flex flex-col gap-4">
          {education.map((entry, i) => (
            <div
              key={i}
              className="bg-surface border border-[#1e2d40] rounded-xl p-6 hover:border-accent/40 transition-all hover:-translate-y-0.5 hover:shadow-[0_0_20px_#00b4d826]"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                <div className="flex items-start gap-3">
                  <span className="text-2xl mt-0.5">
                    {institutionIcons[entry.institution] || "🎓"}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-primary">
                      {entry.institution}
                    </h3>
                    <p className="text-accent text-sm mt-0.5">
                      {entry.degree}
                      {entry.field && ` — ${entry.field}`}
                    </p>
                    {entry.grade && (
                      <p className="text-muted text-xs mt-0.5">{entry.grade}</p>
                    )}
                  </div>
                </div>
                <span className="text-xs text-muted whitespace-nowrap bg-[#0a0f1a] px-3 py-1 rounded-full border border-[#1e2d40] self-start">
                  {entry.dateStart} — {entry.dateEnd}
                </span>
              </div>

              {entry.activities && entry.activities.length > 0 && (
                <div className="mt-3 ml-9">
                  <p className="text-xs text-muted mb-2 font-medium uppercase tracking-wide">
                    Activities
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {entry.activities.map((act) => (
                      <span
                        key={act}
                        className="text-xs px-2.5 py-1 rounded-full bg-[#0a0f1a] border border-[#1e2d40] text-muted hover:border-accent/30 hover:text-accent/80 transition-colors"
                      >
                        {act}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
