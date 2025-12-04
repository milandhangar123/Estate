export function SkeletonCard() {
  return (
    <div className="bg-slate-200 dark:bg-slate-700 rounded-2xl overflow-hidden animate-pulse">
      <div className="h-56 w-full bg-slate-300 dark:bg-slate-600"></div>
      <div className="p-4 space-y-3">
        <div className="h-4 bg-slate-300 dark:bg-slate-600 rounded w-3/4"></div>
        <div className="h-4 bg-slate-300 dark:bg-slate-600 rounded w-1/2"></div>
        <div className="h-4 bg-slate-300 dark:bg-slate-600 rounded w-2/3"></div>
      </div>
    </div>
  );
}

export function SkeletonText({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-4 bg-slate-200 dark:bg-slate-700 rounded animate-pulse w-full"
        />
      ))}
    </div>
  );
}