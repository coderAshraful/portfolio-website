type Props = {
  children: React.ReactNode;
  variant?: "default" | "hl" | "sl" | "gold" | "silver" | "bronze";
};

export default function PillBadge({ children, variant = "default" }: Props) {
  const styles: Record<string, string> = {
    default: "border-accent/30 text-accent",
    hl: "border-accent/60 text-accent bg-accent/10",
    sl: "border-muted/40 text-muted bg-muted/10",
    gold: "border-badge-gold/40 text-badge-gold bg-badge-gold/10",
    silver: "border-badge-silver/40 text-badge-silver bg-badge-silver/10",
    bronze: "border-badge-bronze/40 text-badge-bronze bg-badge-bronze/10",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[variant]}`}
    >
      {children}
    </span>
  );
}
