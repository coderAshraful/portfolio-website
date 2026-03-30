"use client";

import { projects } from "@/data/content";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-[900px] mx-auto px-6">
        <SectionHeader
          title="Projects"
          subtitle="Software I've built — personal and collaborative"
        />

        <div className="flex flex-col gap-6">
          {projects.map((project, i) => (
            <div
              key={i}
              className="relative bg-surface border border-[#1e2d40] rounded-xl p-6 pl-8 transition-all hover:border-accent/40 hover:shadow-[0_0_20px_#00b4d826] hover:-translate-y-0.5 group"
            >
              {/* Left accent border */}
              <div className="absolute left-0 top-4 bottom-4 w-0.5 bg-accent/30 rounded-full group-hover:bg-accent/60 transition-colors" />

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-base font-bold text-primary group-hover:text-accent transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-accent text-sm mt-0.5">{project.org}</p>
                </div>
                <span className="text-xs text-muted whitespace-nowrap bg-[#0a0f1a] px-3 py-1 rounded-full border border-[#1e2d40]">
                  {project.date}
                </span>
              </div>

              <p className="text-sm text-muted mb-3 leading-relaxed">
                {project.description}
              </p>

              <ul className="space-y-1 mb-4">
                {project.bullets.map((b, j) => (
                  <li key={j} className="flex gap-2 text-sm text-muted">
                    <span className="text-accent mt-1 flex-shrink-0">›</span>
                    {b}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag-pill">{tag}</span>
                ))}
              </div>

              <div className="flex gap-4">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-muted hover:text-accent transition-colors flex items-center gap-1"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                    </svg>
                    GitHub ↗
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-muted hover:text-accent transition-colors"
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
