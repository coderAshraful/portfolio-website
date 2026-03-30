"use client";

import { useState, useEffect } from "react";
const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  {
    label: "Experience",
    href: "#work",
    dropdown: [
      { label: "Work Experience", subtitle: "Professional roles", href: "#work", icon: "💼" },
      { label: "Projects", subtitle: "Software I've built", href: "#projects", icon: "🚀" },
      { label: "Volunteering", subtitle: "Community service", href: "#volunteering", icon: "🤝" },
    ],
  },
  {
    label: "Academics",
    href: "#education",
    dropdown: [
      { label: "Education", subtitle: "Academic journey", href: "#education", icon: "🎓" },
      { label: "Publications", subtitle: "Research & articles", href: "#publications", icon: "📄" },
    ],
  },
  { label: "Awards", href: "#awards" },
  { label: "UWC", href: "#uwc" },
  { label: "More", href: "#more" },
];

export default function Nav() {
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const isActive = (href: string) => {
    const id = href.replace("#", "");
    if (id === "work" || id === "projects" || id === "volunteering") {
      return ["work", "projects", "volunteering"].includes(active);
    }
    if (id === "education" || id === "publications") {
      return ["education", "publications"].includes(active);
    }
    return active === id;
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-[#1e2d40] bg-[#0a0f1a]/90">
        <div className="max-w-[900px] mx-auto px-6 h-14 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="font-bold text-lg tracking-tight text-primary hover:opacity-80 transition-opacity">
            Ashraful{" "}
            <span className="text-accent">A</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) =>
              item.dropdown ? (
                <div key={item.label} className="nav-group relative">
                  <button
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-md text-sm transition-colors hover:text-accent ${
                      isActive(item.href) ? "text-accent" : "text-muted"
                    }`}
                  >
                    {item.label}
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <div className="nav-dropdown absolute top-full left-0 mt-2 w-56 bg-surface border border-[#1e2d40] rounded-xl shadow-xl py-2 z-50">
                    {item.dropdown.map((sub) => (
                      <a
                        key={sub.href}
                        href={sub.href}
                        className="flex items-start gap-3 px-4 py-2.5 hover:bg-accent/5 hover:border-l-2 hover:border-accent transition-all group"
                      >
                        <span className="text-base mt-0.5">{sub.icon}</span>
                        <div>
                          <div className="text-sm font-medium text-primary group-hover:text-accent transition-colors">
                            {sub.label}
                          </div>
                          <div className="text-xs text-muted">{sub.subtitle}</div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className={`px-3 py-1.5 rounded-md text-sm transition-colors hover:text-accent ${
                    isActive(item.href) ? "text-accent" : "text-muted"
                  }`}
                >
                  {item.label}
                </a>
              )
            )}
          </div>

          {/* Right icons */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#about"
              title="Contact"
              className="text-muted hover:text-accent transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/ashraful132/"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              className="text-muted hover:text-accent transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden text-muted hover:text-primary transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-[#0a0f1a] pt-14 overflow-y-auto md:hidden">
          <div className="px-6 py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <div key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors hover:text-accent hover:bg-accent/5 ${
                    isActive(item.href) ? "text-accent" : "text-primary"
                  }`}
                >
                  {item.label}
                </a>
                {item.dropdown && (
                  <div className="ml-4 mt-1 mb-1 flex flex-col gap-1">
                    {item.dropdown.map((sub) => (
                      <a
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-muted hover:text-accent hover:bg-accent/5 transition-colors"
                      >
                        <span>{sub.icon}</span>
                        {sub.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="border-t border-[#1e2d40] mt-4 pt-4 flex gap-4">
              <a
                href="https://www.linkedin.com/in/ashraful132/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-accent transition-colors text-sm"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/coderAshraful"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-accent transition-colors text-sm"
              >
                GitHub ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
