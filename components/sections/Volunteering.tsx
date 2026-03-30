"use client";

import { volunteering } from "@/data/content";
import SectionHeader from "@/components/ui/SectionHeader";

const stats = [
  { value: "6+", label: "Organizations" },
  { value: "4+", label: "Years of Service" },
  { value: "150+", label: "Students Reached" },
  { value: "3", label: "Leadership Roles" },
];

export default function Volunteering() {
  return (
    <section id="volunteering" className="py-20">
      <div className="max-w-[900px] mx-auto px-6">
        <SectionHeader
          title="Volunteering"
          subtitle="Community service, leadership, and social impact"
        />

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-surface border border-[#1e2d40] rounded-xl p-4 text-center hover:border-accent/30 transition-colors"
            >
              <div className="text-xl font-bold text-accent">{s.value}</div>
              <div className="text-xs text-muted mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line - hidden on mobile */}
          <div className="hidden sm:block absolute left-3 top-2 bottom-2 w-px bg-[#1e2d40]" />

          <div className="flex flex-col gap-6">
            {volunteering.map((entry, i) => (
              <div key={i} className="sm:pl-10 relative group">
                {/* Timeline dot */}
                <div className="hidden sm:block absolute left-0 top-1.5 w-6 h-6 rounded-full border-2 border-[#1e2d40] bg-[#0a0f1a] flex items-center justify-center group-hover:border-accent/60 transition-colors">
                  <div className="w-2 h-2 rounded-full bg-accent/50 group-hover:bg-accent transition-colors" />
                </div>

                <div className="bg-surface border border-[#1e2d40] rounded-xl p-5 hover:border-accent/40 transition-all hover:-translate-y-0.5">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-2">
                    <div>
                      <h3 className="text-sm font-bold text-primary">{entry.role}</h3>
                      <p className="text-accent text-xs mt-0.5">{entry.org}</p>
                    </div>
                    <span className="text-xs text-muted whitespace-nowrap">
                      {entry.dateStart} — {entry.dateEnd}
                    </span>
                  </div>
                  <ul className="space-y-1">
                    {entry.bullets.map((b, j) => (
                      <li key={j} className="flex gap-2 text-xs text-muted">
                        <span className="text-accent flex-shrink-0">›</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
