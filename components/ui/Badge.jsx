const BADGE_STYLES = {
  green: "bg-brand-100 text-brand-800 border-brand-200",
  amber: "bg-harvest-100 text-harvest-600 border-amber-200",
  stone: "bg-soil-100 text-soil-700 border-soil-200",
  purple: "bg-violet-100 text-violet-800 border-violet-200",
  red: "bg-red-100 text-red-700 border-red-200",
};

export function Badge({ children, tone = "stone", className = "" }) {
  const toneCls = BADGE_STYLES[tone] || BADGE_STYLES.stone;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${toneCls} ${className}`}
    >
      {children}
    </span>
  );
}
