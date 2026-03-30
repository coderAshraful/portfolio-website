"use client";

type Props = {
  title: string;
  subtitle?: string;
};

export default function SectionHeader({ title, subtitle }: Props) {
  return (
    <div className="mb-10">
      <h2 className="text-2xl font-bold text-accent mb-1">{title}</h2>
      {subtitle && <p className="text-muted text-sm">{subtitle}</p>}
    </div>
  );
}
