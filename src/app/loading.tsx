export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-base">
      <div className="flex flex-col items-center gap-4">
        {/* Spinner */}
        <div
          className="w-8 h-8 rounded-full border-2 border-border-default border-t-brand-primary animate-spin"
          role="status"
          aria-label="Loading"
        />
        <p className="text-body text-text-secondary font-medium">Loading…</p>
      </div>
    </div>
  )
}
