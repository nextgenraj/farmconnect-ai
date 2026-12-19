export function SkeletonCard() {
  return (
    <div
      className="animate-pulse overflow-hidden rounded-2xl border border-soil-200 bg-white p-4 shadow-sm"
      aria-hidden="true"
    >
      <div className="h-44 w-full rounded-xl bg-soil-100" />
      <div className="mt-4 flex items-center justify-between">
        <div className="h-5 w-2/3 rounded bg-soil-100" />
        <div className="h-5 w-16 rounded bg-soil-100" />
      </div>
      <div className="mt-2 h-3.5 w-1/2 rounded bg-soil-100" />
      <div className="mt-4 space-y-2">
        <div className="h-3 w-full rounded bg-soil-100" />
        <div className="h-3 w-5/6 rounded bg-soil-100" />
      </div>
      <div className="mt-5 flex gap-2">
        <div className="h-9 flex-1 rounded-lg bg-soil-100" />
        <div className="h-9 w-24 rounded-lg bg-soil-100" />
      </div>
    </div>
  );
}
