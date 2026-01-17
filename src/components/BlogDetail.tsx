import { motion } from 'framer-motion';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { BlogDetailSkeleton } from './BlogDetailSkeleton';
import { useBlog } from '@/hooks/useBlogs';
import { Calendar, Clock, BookOpen, AlertCircle, Share2, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BlogDetailProps {
    blogId: number | null;
}

export function BlogDetail({ blogId }: BlogDetailProps) {
    const { data: blog, isLoading, error } = useBlog(blogId);

    if (blogId === null) {
        return (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center h-full p-12 text-center bg-muted/5 rounded-2xl border border-dashed border-border/50"
            >
                <div className="w-20 h-20 bg-primary/5 rounded-2xl flex items-center justify-center mb-6">
                    <BookOpen className="w-10 h-10 text-primary/40" />
                </div>
                <h3 className="font-bold text-2xl mb-3 tracking-tight">Select an article</h3>
                <p className="text-muted-foreground text-base max-w-sm leading-relaxed">
                    Choose an article from the list to view its full content and insights.
                </p>
            </motion.div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center h-full p-8 text-center text-destructive">
                <AlertCircle className="w-12 h-12 mb-4 opacity-50" />
                <h3 className="font-semibold text-lg">Failed to load content</h3>
            </div>
        );
    }

    if (isLoading) {
        return <BlogDetailSkeleton />;
    }

    if (!blog) return null;

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
        });
    };

    const estimateReadTime = (content: string) => {
        return Math.ceil(content.split(/\s+/).length / 200);
    };

    return (
        <ScrollArea className="h-full">
            <motion.article
                key={blog.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="pb-20"
            >
                <div className="relative w-full aspect-[21/9] overflow-hidden rounded-2xl mb-8 group">
                    <motion.img
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.8 }}
                        src={blog.coverImage}
                        alt={blog.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />

                    <div className="absolute bottom-6 left-6 right-6">
                        <div className="flex flex-wrap gap-2 mb-3">
                            {blog.category.map((cat) => (
                                <Badge
                                    key={cat}
                                    className="bg-background/80 hover:bg-background text-foreground backdrop-blur-sm shadow-sm border-none"
                                >
                                    {cat}
                                </Badge>
                            ))}
                        </div>
                        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground drop-shadow-sm leading-tight max-w-3xl">
                            {blog.title}
                        </h1>
                    </div>
                </div>

                <div className="px-4 md:px-6 max-w-4xl mx-auto">
                    <div className="flex items-center justify-between mb-8 py-4 border-y border-border/40">
                        <div className="flex items-center gap-6 text-sm text-muted-foreground font-medium">
                            <span className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                {formatDate(blog.date)}
                            </span>
                            <span className="flex items-center gap-2">
                                <Clock className="w-4 h-4" />
                                {estimateReadTime(blog.content)} min read
                            </span>
                        </div>

                        <div className="flex gap-2">
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                                <ThumbsUp className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                                <Share2 className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>

                    <p className="text-xl md:text-2xl leading-relaxed text-foreground/80 font-serif italic border-l-4 border-primary/20 pl-6 mb-10">
                        {blog.description}
                    </p>

                    <div className="prose prose-lg prose-neutral dark:prose-invert max-w-none 
            prose-headings:font-bold prose-headings:tracking-tight 
            prose-p:leading-8 prose-p:text-muted-foreground/90
            prose-a:text-primary prose-a:no-underline hover:prose-a:underline
            prose-strong:text-foreground
            prose-li:marker:text-primary/50">
                        {blog.content.split('\n\n').map((paragraph, index) => {
                            if (paragraph.trim().startsWith('•')) {
                                return (
                                    <ul key={index} className="list-none space-y-2 my-6">
                                        {paragraph.split('\n').map((item, i) => (
                                            <li key={i} className="flex gap-3">
                                                <span className="text-primary mt-1.5">•</span>
                                                <span>{item.replace('•', '').trim()}</span>
                                            </li>
                                        ))}
                                    </ul>
                                );
                            }
                            if (paragraph.length < 50 && !paragraph.endsWith('.')) {
                                return <h3 key={index} className="text-2xl mt-8 mb-4 text-foreground">{paragraph}</h3>;
                            }

                            return (
                                <p key={index} className="mb-6">
                                    {paragraph}
                                </p>
                            );
                        })}
                    </div>

                    <Separator className="my-12 opacity-50" />

                    <div className="flex flex-col items-center justify-center p-8 bg-muted/30 rounded-2xl text-center">
                        <h4 className="font-semibold text-lg mb-2">Enjoyed this article?</h4>
                        <p className="text-muted-foreground text-sm mb-4">Stay tuned for more insights from CA Monk</p>
                        <Button>Subscribe to Newsletter</Button>
                    </div>
                </div>
            </motion.article>
        </ScrollArea>
    );
}
