import { motion, AnimatePresence } from 'framer-motion';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BlogCard } from './BlogCard';
import { BlogCardSkeleton } from './BlogCardSkeleton';
import { useBlogs } from '@/hooks/useBlogs';
import { AlertCircle, Newspaper } from 'lucide-react';
import type { Blog } from '@/types/blog';

interface BlogListProps {
    selectedBlogId: number | null;
    onSelectBlog: (blog: Blog) => void;
}

export function BlogList({ selectedBlogId, onSelectBlog }: BlogListProps) {
    const { data: blogs, isLoading, error } = useBlogs();

    if (error) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center h-full p-8 text-center"
            >
                <AlertCircle className="w-12 h-12 text-destructive mb-4 opacity-80" />
                <h3 className="font-semibold text-lg mb-2">Unavailable</h3>
                <p className="text-muted-foreground text-sm">
                    Unable to load articles at the moment.
                </p>
            </motion.div>
        );
    }

    if (isLoading) {
        return (
            <div className="p-4 space-y-4">
                {Array.from({ length: 5 }).map((_, i) => (
                    <BlogCardSkeleton key={i} />
                ))}
            </div>
        );
    }

    if (!blogs || blogs.length === 0) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center h-full p-8 text-center"
            >
                <div className="bg-muted/30 p-4 rounded-full mb-4">
                    <Newspaper className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-1">No articles found</h3>
                <p className="text-muted-foreground text-sm max-w-[200px]">
                    Be the first to publish a story on CA Monk.
                </p>
            </motion.div>
        );
    }

    return (
        <ScrollArea className="h-full pr-4">
            <div className="px-1 py-1 space-y-3 pb-20">
                <AnimatePresence>
                    {blogs.map((blog, index) => (
                        <motion.div
                            key={blog.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05, duration: 0.3 }}
                        >
                            <BlogCard
                                blog={blog}
                                isSelected={selectedBlogId === blog.id}
                                onClick={() => onSelectBlog(blog)}
                            />
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </ScrollArea>
    );
}
