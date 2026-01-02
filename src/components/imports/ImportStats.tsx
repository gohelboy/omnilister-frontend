interface ImportStatsProps {
  stats: {
    total: number;
    completed: number;
    skipped: number;
    failed: number;
  };
}

export function ImportStats({ stats }: ImportStatsProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
      <div className="p-3 sm:p-4 rounded-xl bg-stone-50/80 border border-stone-200/60">
        <div className="text-xl sm:text-2xl font-semibold text-stone-900">
          {stats.total}
        </div>
        <div className="text-xs sm:text-sm text-stone-500 mt-1">Total</div>
      </div>
      <div className="p-3 sm:p-4 rounded-xl bg-green-50/80 border border-green-200/60">
        <div className="text-xl sm:text-2xl font-semibold text-green-700">
          {stats.completed}
        </div>
        <div className="text-xs sm:text-sm text-green-600 mt-1">Imported</div>
      </div>
      <div className="p-3 sm:p-4 rounded-xl bg-amber-50/80 border border-amber-200/60">
        <div className="text-xl sm:text-2xl font-semibold text-amber-700">
          {stats.skipped}
        </div>
        <div className="text-xs sm:text-sm text-amber-600 mt-1">Skipped</div>
      </div>
      <div className="p-3 sm:p-4 rounded-xl bg-red-50/80 border border-red-200/60">
        <div className="text-xl sm:text-2xl font-semibold text-red-700">
          {stats.failed}
        </div>
        <div className="text-xs sm:text-sm text-red-600 mt-1">Failed</div>
      </div>
    </div>
  );
}
