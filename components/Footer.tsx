"use client";

import { footer } from "@/data/content";

export default function Footer() {
  return (
    <footer className="border-t border-[#1e2d40] mt-20 pt-16 pb-8">
      <div className="max-w-[900px] mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="font-bold text-lg text-primary mb-1">
              {footer.name}
            </div>
            <div className="text-sm text-accent mb-1">{footer.tagline}</div>
            <div className="text-xs text-muted mb-4">{footer.location}</div>
            <div className="flex flex-wrap gap-2">
              {footer.chips.map((chip) => (
                <span
                  key={chip}
                  className="text-xs px-2.5 py-1 rounded-full bg-surface border border-[#1e2d40] text-muted"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold text-muted uppercase tracking-widest mb-3">
              Navigation
            </h4>
            <ul className="flex flex-col gap-2">
              {footer.navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Profiles */}
          <div>
            <h4 className="text-xs font-semibold text-muted uppercase tracking-widest mb-3">
              Profiles
            </h4>
            <ul className="flex flex-col gap-2">
              {footer.profileLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted hover:text-accent transition-colors"
                  >
                    {link.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1e2d40] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted">
            © 2026 Ashraful Alam. Built with Next.js & Tailwind.
          </p>
          <div className="flex gap-4">
            {footer.profileLinks.slice(0, 3).map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted hover:text-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
