import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}

function SkeletonProfile() {
  return (
    <div className="flex w-fit items-center">
      <Skeleton className="size-7 shrink-0 rounded-full" />
    </div>
  )
}


export { Skeleton, SkeletonProfile }
