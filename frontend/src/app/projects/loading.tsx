import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <section className="pt-28 sm:pt-32">
      <div className="page-shell py-10">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="mt-10 h-14 w-3/4 max-w-2xl sm:h-20" />
        <Skeleton className="mt-5 h-4 w-full max-w-xl" />
        <Skeleton className="mt-3 h-4 w-2/3 max-w-md" />

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-[1.6rem] border border-line/70 bg-panel/40"
            >
              <Skeleton className="aspect-[16/10] rounded-none" />
              <div className="space-y-3 p-5">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-6 w-2/3" />
                <Skeleton className="h-4 w-full" />
                <div className="flex gap-2 pt-2">
                  <Skeleton className="h-5 w-16 rounded-full" />
                  <Skeleton className="h-5 w-16 rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
