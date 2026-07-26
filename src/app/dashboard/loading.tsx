import { Skeleton } from "@/shared/ui/skeleton"

export default function DashboardLoading() {
  return (
    <div className="px-6 py-8 space-y-8 max-w-7xl mx-auto">
      {/* Welcome banner skeleton */}
      <div className="space-y-2">
        <Skeleton className="h-8 w-56 border-none bg-bg-elevated" />
        <Skeleton className="h-5 w-96 border-none bg-bg-surface" />
      </div>

      {/* Stats bar skeleton */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-border-default bg-bg-glass shadow-level-1 p-6 space-y-4 animate-pulse">
            <div className="h-10 w-10 rounded-lg bg-bg-elevated" />
            <div className="h-8 w-16 rounded-md bg-bg-elevated" />
            <div className="h-4 w-32 rounded bg-bg-surface" />
          </div>
        ))}
      </div>

      {/* Quick prompt skeleton */}
      <div className="rounded-xl border border-border-default bg-bg-glass shadow-level-2 p-5 space-y-4 animate-pulse">
        <div className="flex gap-3">
          <div className="h-10 w-10 rounded-xl bg-bg-elevated" />
          <div className="flex-1 h-10 rounded-xl bg-bg-surface" />
        </div>
        <div className="flex justify-between">
          <div className="h-8 w-24 rounded-lg bg-bg-surface" />
          <div className="h-8 w-32 rounded-lg bg-bg-elevated" />
        </div>
      </div>

      {/* Section header */}
      <div className="flex justify-between items-center mb-5 animate-pulse">
        <div className="h-6 w-48 rounded-lg bg-bg-elevated" />
        <div className="h-5 w-20 rounded bg-bg-surface" />
      </div>

      {/* Workspace cards skeleton */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-border-default bg-bg-glass shadow-level-1 overflow-hidden animate-pulse">
            <div className="p-6 space-y-3">
              <div className="h-6 w-40 rounded bg-bg-elevated" />
              <div className="h-4 w-56 rounded bg-bg-surface" />
              <div className="flex gap-2 mt-4">
                <div className="h-5 w-16 rounded-sm bg-bg-elevated" />
                <div className="h-5 w-12 rounded-sm bg-bg-surface" />
              </div>
            </div>
            <div className="border-t border-border-default bg-bg-surface px-6 py-4 flex justify-between items-center">
              <div className="h-4 w-24 rounded bg-bg-elevated" />
              <div className="h-8 w-16 rounded-md bg-brand-subtle" />
            </div>
          </div>
        ))}
      </div>

      {/* Activity skeleton */}
      <div className="rounded-xl border border-border-default bg-bg-glass shadow-level-1 overflow-hidden animate-pulse mt-8">
        <div className="px-5 py-4 border-b border-border-default bg-bg-surface">
          <div className="h-5 w-32 rounded bg-bg-elevated" />
        </div>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-start gap-3.5 px-5 py-3.5 border-b border-border-subtle last:border-0">
            <div className="h-7 w-7 rounded-lg bg-bg-elevated shrink-0" />
            <div className="flex-1 space-y-1.5">
              <div className="h-4 w-3/4 rounded bg-bg-elevated" />
              <div className="h-3 w-1/3 rounded bg-bg-surface" />
            </div>
            <div className="h-4 w-16 rounded bg-bg-surface shrink-0" />
          </div>
        ))}
      </div>
    </div>
  )
}
