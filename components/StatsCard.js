const tones = {
  primary: "bg-primary/10 text-primary",
  info: "bg-info/15 text-info",
  warning: "bg-warning/20 text-warning-content",
  success: "bg-success/15 text-success",
  error: "bg-error/15 text-error",
};

export default function StatsCard({ icon: Icon, label, value, tone = "primary" }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-base-300 bg-base-100 p-5 shadow-sm">
      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${tones[tone]}`}>
        <Icon size={20} />
      </span>
      <div>
        <p className="text-sm opacity-70">{label}</p>
        <p className="text-2xl font-bold">{value}</p>
      </div>
    </div>
  );
}
