"use client";

import { useEffect } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Projects from "@/components/sections/Projects";
import Volunteering from "@/components/sections/Volunteering";
import Education from "@/components/sections/Education";
import Publications from "@/components/sections/Publications";
import Awards from "@/components/sections/Awards";
import UWC from "@/components/sections/UWC";
import More from "@/components/sections/More";

export default function Home() {
  useEffect(() => {
    const sections = document.querySelectorAll(".animate-section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("section-visible");
            entry.target.classList.remove("section-hidden");
          }
        });
      },
      { threshold: 0.1 }
    );
    sections.forEach((s) => {
      s.classList.add("section-hidden");
      observer.observe(s);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <Nav />
      <div className="animate-section">
        <Hero />
      </div>
      <div className="animate-section">
        <About />
      </div>
      <div className="animate-section">
        <Work />
      </div>
      <div className="animate-section">
        <Projects />
      </div>
      <div className="animate-section">
        <Volunteering />
      </div>
      <div className="animate-section">
        <Education />
      </div>
      <div className="animate-section">
        <Publications />
      </div>
      <div className="animate-section">
        <Awards />
      </div>
      <div className="animate-section">
        <UWC />
      </div>
      <div className="animate-section">
        <More />
      </div>
      <Footer />
    </main>
  );
}
