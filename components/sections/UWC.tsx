"use client";

import { uwc } from "@/data/content";
import SectionHeader from "@/components/ui/SectionHeader";
import PillBadge from "@/components/ui/PillBadge";

export default function UWC() {
  return (
    <section id="uwc" className="py-20">
      <div className="max-w-[900px] mx-auto px-6">
        <SectionHeader
          title="United World Colleges"
          subtitle="My experience at one of the world's most international schools"
        />

        {/* Block 1: Overview */}
        <div className="relative bg-surface border border-[#1e2d40] rounded-2xl p-8 mb-6 overflow-hidden">
          {/* Orb bg */}
          <div
            className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none"
            style={{
              background: "#00b4d8",
              opacity: 0.03,
              filter: "blur(60px)",
              transform: "translate(20%, -20%)",
            }}
          />
          <div className="relative">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
              <div>
                <h3 className="text-xl font-bold text-primary">{uwc.school}</h3>
                <p className="text-accent text-sm mt-0.5">{uwc.location}</p>
              </div>
              <span className="text-xs text-muted bg-[#0a0f1a] px-3 py-1 rounded-full border border-[#1e2d40] self-start whitespace-nowrap">
                {uwc.dateStart} — {uwc.dateEnd}
              </span>
            </div>
            <p className="text-muted text-sm leading-relaxed mb-5">{uwc.overview}</p>
            <div className="bg-[#0a0f1a] border border-accent/20 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-badge-gold text-lg">🏆</span>
                <span className="text-sm font-semibold text-primary">
                  Full Scholarship — {uwc.scholarship.amount}
                </span>
              </div>
              <p className="text-xs text-muted ml-7">{uwc.scholarship.description}</p>
            </div>
          </div>
        </div>

        {/* Block 2: IB Programme */}
        <div className="bg-surface border border-[#1e2d40] rounded-2xl p-6 mb-6">
          <h3 className="text-sm font-semibold text-muted uppercase tracking-wide mb-4">
            IB Programme Subjects
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {uwc.ibSubjects.map((subject) => (
              <div
                key={subject.name}
                className="flex items-center justify-between gap-2 bg-[#0a0f1a] border border-[#1e2d40] rounded-lg px-4 py-2.5 hover:border-accent/30 transition-colors"
              >
                <span className="text-sm text-primary">{subject.name}</span>
                <PillBadge variant={subject.level === "HL" ? "hl" : "sl"}>
                  {subject.level}
                </PillBadge>
              </div>
            ))}
          </div>
        </div>

        {/* Block 3: Activities */}
        <div className="bg-surface border border-[#1e2d40] rounded-2xl p-6 mb-6">
          <h3 className="text-sm font-semibold text-muted uppercase tracking-wide mb-4">
            Activities & Clubs
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {uwc.activities.map((activity) => (
              <div
                key={activity.name}
                className="bg-[#0a0f1a] border border-[#1e2d40] rounded-xl p-4 hover:border-accent/30 transition-colors"
              >
                <div className="text-sm font-semibold text-primary mb-0.5">
                  {activity.name}
                </div>
                <div className="text-xs text-accent">{activity.role}</div>
                {activity.description && (
                  <div className="text-xs text-muted mt-1 leading-relaxed">
                    {activity.description}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Block 4: Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {uwc.stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-surface border border-[#1e2d40] rounded-xl p-5 text-center hover:border-accent/40 transition-colors"
            >
              <div className="text-2xl font-bold text-accent mb-1">{stat.value}</div>
              <div className="text-xs text-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
