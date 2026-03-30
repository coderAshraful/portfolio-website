"use client";

import { publications } from "@/data/content";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Publications() {
  return (
    <section id="publications" className="py-20">
      <div className="max-w-[900px] mx-auto px-6">
        <SectionHeader
          title="Publications"
          subtitle="Research papers, articles, and academic writing"
        />

        {publications.comingSoon && (
          <div className="bg-surface border border-[#1e2d40] rounded-xl p-12 text-center">
            <div className="text-4xl mb-4">📄</div>
            <h3 className="text-lg font-semibold text-primary mb-2">
              Coming Soon
            </h3>
            <p className="text-muted text-sm max-w-sm mx-auto">
              Research papers and articles are in progress. Check back soon!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
