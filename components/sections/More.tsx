"use client";

import { more } from "@/data/content";
import SectionHeader from "@/components/ui/SectionHeader";

export default function More() {
  return (
    <section id="more" className="py-20">
      <div className="max-w-[900px] mx-auto px-6">
        <SectionHeader
          title="More"
          subtitle="Test scores, languages, and certifications"
        />

        {/* Test Scores */}
        <div className="mb-10">
          <h3 className="text-sm font-semibold text-muted uppercase tracking-wide mb-4">
            Test Scores
          </h3>
          <div className="grid sm:grid-cols-3 gap-4">
            {more.testScores.map((score) => (
              <div
                key={score.name}
                className="bg-surface border border-[#1e2d40] rounded-xl p-6 hover:border-accent/40 transition-all hover:-translate-y-0.5"
              >
                <div className="text-3xl font-bold text-primary mb-1">
                  {score.score}
                </div>
                <div className="text-base font-semibold text-accent">{score.name}</div>
                <div className="text-xs text-muted mt-1">{score.issuer}</div>
                <div className="text-xs text-accent/70 mt-0.5">{score.date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="mb-10">
          <h3 className="text-sm font-semibold text-muted uppercase tracking-wide mb-4">
            Languages
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {more.languages.map((lang) => (
              <div
                key={lang.name}
                className="bg-surface border border-[#1e2d40] rounded-xl p-5 hover:border-accent/30 transition-colors"
              >
                <div className="text-base font-bold text-primary mb-0.5">
                  {lang.name}
                </div>
                <div className="text-xs text-accent mb-3">{lang.level}</div>
                <div className="w-full h-1.5 bg-[#1e2d40] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-accent rounded-full transition-all"
                    style={{ width: `${lang.proficiency}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-sm font-semibold text-muted uppercase tracking-wide mb-4">
            Certifications
          </h3>
          <div className="flex flex-col gap-3">
            {more.certifications.map((cert, i) => (
              <div
                key={i}
                className="flex items-center justify-between bg-surface border border-[#1e2d40] rounded-xl px-5 py-4 hover:border-accent/30 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">🎖️</span>
                  <div>
                    <div className="text-sm font-semibold text-primary">{cert.name}</div>
                    <div className="text-xs text-muted">{cert.issuer}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-accent/70">{cert.date}</span>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-muted hover:text-accent transition-colors group-hover:translate-x-0.5"
                    >
                      ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
