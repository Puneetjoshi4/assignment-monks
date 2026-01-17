import { Skeleton } from '@/components/ui/skeleton';

export function BlogDetailSkeleton() {
    return (
        <div className="h-full flex flex-col">
            {/* Cover Image Skeleton */}
            <Skeleton className="w-full h-64 rounded-xl" />

            {/* Content Skeleton */}
            <div className="flex-1 p-6 space-y-6">
                {/* Title */}
                <Skeleton className="h-10 w-3/4" />

                {/* Meta info */}
                <div className="flex items-center gap-4">
                    <div className="flex gap-2">
                        <Skeleton className="h-6 w-20 rounded-full" />
                        <Skeleton className="h-6 w-16 rounded-full" />
                    </div>
                    <Skeleton className="h-5 w-32" />
                </div>

                {/* Description */}
                <div className="space-y-2">
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-5 w-4/5" />
                </div>

                {/* Content paragraphs */}
                <div className="space-y-4 pt-4">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <Skeleton key={i} className="h-4 w-full" />
                    ))}
                    <Skeleton className="h-4 w-3/4" />
                </div>
            </div>
        </div>
    );
}
