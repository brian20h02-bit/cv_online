export default function Loading() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 bg-background">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-surface">
        <span className="text-sm font-semibold tracking-tight text-primary">
          BH
        </span>
      </div>
      <p className="text-sm text-muted">
        <span className="inline-block animate-pulse">Loading...</span>
      </p>
    </div>
  );
}
