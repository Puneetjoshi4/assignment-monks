import { motion } from 'framer-motion';
import { CreateBlogForm } from './CreateBlogForm';
import { Sparkles } from 'lucide-react';

export function Header() {
    return (
        <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60"
        >
            <div className="container mx-auto flex h-16 items-center justify-between px-6">
                <motion.div
                    className="flex items-center gap-2 group cursor-pointer"
                    whileHover={{ scale: 1.01 }}
                >
                    <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                        <Sparkles className="w-4 h-4" />
                    </div>
                    <div className="flex flex-col">
                        <h1 className="text-lg font-bold tracking-tight leading-none group-hover:text-primary transition-colors">
                            CA Monk
                        </h1>
                        <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest leading-none">
                            Insights
                        </span>
                    </div>
                </motion.div>

                <CreateBlogForm />
            </div>
        </motion.header>
    );
}
