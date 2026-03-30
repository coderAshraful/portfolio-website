type Props = {
  value: string;
  label: string;
};

export default function StatCard({ value, label }: Props) {
  return (
    <div className="bg-surface border border-[#1e2d40] rounded-xl p-6 text-center hover:border-accent/40 transition-colors">
      <div className="text-2xl font-bold text-accent mb-1">{value}</div>
      <div className="text-sm text-muted">{label}</div>
    </div>
  );
}
