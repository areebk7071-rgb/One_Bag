export function DonorListSkeleton() {
  return (
    <div role="status" className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <span className="sr-only">Loading donors</span>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} aria-hidden="true" className="animate-pulse rounded-2xl border border-slate-200 bg-white p-4">
          <div className="flex gap-3">
            <div className="h-16 w-14 rounded-xl bg-slate-200" />
            <div className="flex-1 space-y-2.5 pt-1">
              <div className="h-4 w-2/3 rounded bg-slate-200" />
              <div className="h-3 w-1/2 rounded bg-slate-100" />
            </div>
          </div>
          <div className="mt-4 h-11 rounded-xl bg-slate-100" />
        </div>
      ))}
    </div>
  );
}
