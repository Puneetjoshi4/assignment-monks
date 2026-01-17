import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Blog } from '@/types/blog';
import { Calendar } from 'lucide-react';

interface BlogCardProps {
    blog: Blog;
    isSelected: boolean;
    onClick: () => void;
}

export function BlogCard({ blog, isSelected, onClick }: BlogCardProps) {
    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -2 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
            <Card
                className={`group cursor-pointer transition-all duration-300 border-0 shadow-none bg-background/50 hover:bg-card hover:shadow-lg hover:shadow-primary/5 ${isSelected
                        ? 'bg-card ring-1 ring-primary/20 shadow-lg shadow-primary/5'
                        : 'hover:ring-1 hover:ring-border/50'
                    }`}
                onClick={onClick}
            >
                <CardHeader className="pb-3 pt-5 px-5">
                    <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex flex-wrap gap-1.5">
                            {blog.category.map((cat) => (
                                <Badge
                                    key={cat}
                                    variant="secondary"
                                    className={`text-[10px] font-semibold tracking-wider px-2 py-0.5 rounded-md transition-colors ${isSelected
                                            ? 'bg-primary/10 text-primary'
                                            : 'bg-secondary text-secondary-foreground group-hover:bg-primary/10 group-hover:text-primary'
                                        }`}
                                >
                                    {cat}
                                </Badge>
                            ))}
                        </div>
                        <span className="text-[10px] font-medium text-muted-foreground/60 flex items-center gap-1 bg-secondary/50 px-2 py-1 rounded-full">
                            <Calendar className="w-3 h-3" />
                            {formatDate(blog.date)}
                        </span>
                    </div>
                    <h3 className={`font-bold text-lg leading-snug tracking-tight transition-colors ${isSelected ? 'text-primary' : 'text-foreground group-hover:text-primary/80'
                        }`}>
                        {blog.title}
                    </h3>
                </CardHeader>
                <CardContent className="px-5 pb-5 pt-0">
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                        {blog.description}
                    </p>
                </CardContent>
            </Card>
        </motion.div>
    );
}
