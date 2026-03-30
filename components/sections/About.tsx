"use client";

import Image from "next/image";
import { about } from "@/data/content";
import SectionHeader from "@/components/ui/SectionHeader";
import SocialLinkRow from "@/components/ui/SocialLink";

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="max-w-[900px] mx-auto px-6">
        <SectionHeader
          title="About Me"
          subtitle="Learn more about my background, interests, and how to get in touch"
        />

        <div className="grid md:grid-cols-[1fr_340px] gap-10 items-start">
          {/* Left: bio + badges */}
          <div>
            {/* Profile name block */}
            <div className="mb-6">
              <h3 className="text-xl font-bold text-primary mb-1">{about.name}</h3>
              <p className="text-accent text-sm">{about.credential}</p>
              <p className="text-muted text-sm mt-1">
                {about.location} · {about.pronouns}
              </p>
            </div>

            {/* Bio paragraphs */}
            <div className="space-y-4 mb-8">
              {about.bio.map((para, i) => (
                <p key={i} className="text-muted leading-relaxed text-sm">
                  {para}
                </p>
              ))}
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              {about.badges.map((badge) => (
                <span
                  key={badge.label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-[#1e2d40] text-sm text-primary hover:border-accent/40 transition-colors"
                >
                  <span>{badge.icon}</span>
                  {badge.label}
                </span>
              ))}
            </div>
          </div>

          {/* Right: photo + social links */}
          <div className="flex flex-col gap-4">
            {/* Photo */}
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden border border-[#1e2d40] bg-surface">
              <Image
                src={about.photo}
                alt={about.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 340px"
                priority
              />
            </div>

            {/* Social links */}
            <div className="bg-surface border border-[#1e2d40] rounded-xl p-2">
              <p className="text-xs font-semibold text-muted uppercase tracking-wide px-3 pt-2 pb-1">
                Connect With Me
              </p>
              {about.socialLinks.map((link) => (
                <SocialLinkRow key={link.label} link={link} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
