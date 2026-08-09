import Skeleton from "@/components/ui/Skeleton";
import DashboardSkeleton from "@/components/dashboard/DashboardSkeleton";

export default function DashboardSkeleton() {
    if (loading) {
  return (
    <main className="mx-auto max-w-7xl px-6 py-8">
      <DashboardHeader />
      <DashboardSkeleton />
    </main>
  );
}
  return (
    <div className="space-y-8">
      {/* Stats */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="rounded-2xl border bg-white p-6 shadow-sm"
          >
            <Skeleton className="h-5 w-36" />

            <Skeleton className="mt-6 h-12 w-24" />

            <Skeleton className="mt-4 h-4 w-40" />
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <Skeleton className="mb-6 h-5 w-52" />

        <Skeleton className="h-80 w-full" />
      </div>

      {/* Table */}
      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <Skeleton className="mb-6 h-5 w-44" />

        {[1, 2, 3, 4, 5].map((row) => (
          <div
            key={row}
            className="mb-4 flex items-center gap-6"
          >
            <Skeleton className="h-5 w-36" />

            <Skeleton className="h-5 w-28" />

            <Skeleton className="h-5 w-24" />

            <Skeleton className="h-5 w-40" />

            <Skeleton className="ml-auto h-9 w-32" />
          </div>
        ))}
      </div>
    </div>
  );
}