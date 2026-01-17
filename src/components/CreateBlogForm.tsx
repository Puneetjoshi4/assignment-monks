import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useCreateBlog } from '@/hooks/useBlogs';
import { Plus, X, Loader2, Check, PenTool } from 'lucide-react';

interface CreateBlogFormProps {
    onSuccess?: () => void;
}

export function CreateBlogForm({ onSuccess }: CreateBlogFormProps) {
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [content, setContent] = useState('');
    const [coverImage, setCoverImage] = useState('');
    const [categoryInput, setCategoryInput] = useState('');
    const [categories, setCategories] = useState<string[]>([]);
    const [showSuccess, setShowSuccess] = useState(false);

    const createBlog = useCreateBlog();

    const handleAddCategory = () => {
        const trimmed = categoryInput.trim().toUpperCase();
        if (trimmed && !categories.includes(trimmed)) {
            setCategories([...categories, trimmed]);
            setCategoryInput('');
        }
    };

    const handleRemoveCategory = (cat: string) => {
        setCategories(categories.filter((c) => c !== cat));
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddCategory();
        }
    };

    const resetForm = () => {
        setTitle('');
        setDescription('');
        setContent('');
        setCoverImage('');
        setCategories([]);
        setCategoryInput('');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!title || !description || !content || categories.length === 0) {
            return;
        }

        try {
            await createBlog.mutateAsync({
                title,
                description,
                content,
                coverImage: coverImage || 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg',
                category: categories,
            });

            setShowSuccess(true);
            setTimeout(() => {
                setShowSuccess(false);
                resetForm();
                setOpen(false);
                onSuccess?.();
            }, 1500);
        } catch (error) {
            console.error('Failed to create blog:', error);
        }
    };

    const isValid = title && description && content && categories.length > 0;

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="gap-2 shadow-sm rounded-full px-5 hover:shadow-md transition-all bg-primary text-primary-foreground hover:bg-primary/90">
                    <Plus className="w-4 h-4" />
                    <span className="hidden sm:inline">New Blog</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[650px] max-h-[90vh] overflow-y-auto border-0 shadow-2xl rounded-2xl p-0 gap-0 bg-card">
                <AnimatePresence mode="wait">
                    {showSuccess ? (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center justify-center py-20 bg-background/50 backdrop-blur-sm h-full min-h-[400px]"
                        >
                            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mb-6">
                                <Check className="w-10 h-10 text-green-500" />
                            </div>
                            <h3 className="text-2xl font-bold bg-gradient-to-br from-foreground to-muted-foreground bg-clip-text text-transparent">Published!</h3>
                            <p className="text-muted-foreground mt-2 font-medium">
                                Your creative work is now live.
                            </p>
                        </motion.div>
                    ) : (
                        <div className="flex flex-col h-full">
                            <div className="px-6 py-6 border-b border-border/40 bg-muted/20">
                                <DialogHeader>
                                    <DialogTitle className="text-2xl font-bold flex items-center gap-2">
                                        <PenTool className="w-5 h-5 text-primary" />
                                        Write a Story
                                    </DialogTitle>
                                    <DialogDescription className="text-base">
                                        Share your expertise with the community.
                                    </DialogDescription>
                                </DialogHeader>
                            </div>

                            <div className="px-6 py-6 overflow-y-auto flex-1 bg-background">
                                <form id="create-blog-form" onSubmit={handleSubmit} className="space-y-6">
                                    <div className="space-y-2 group">
                                        <Label htmlFor="title" className="text-sm font-semibold text-muted-foreground group-focus-within:text-primary transition-colors">Title</Label>
                                        <Input
                                            id="title"
                                            placeholder="Give your blog a catchy title"
                                            value={title}
                                            onChange={(e) => setTitle(e.target.value)}
                                            className="h-12 text-lg font-medium border-border/50 bg-muted/20 focus-visible:bg-background focus-visible:ring-1 transition-all rounded-xl"
                                        />
                                    </div>

                                    <div className="space-y-2 group">
                                        <Label htmlFor="category" className="text-sm font-semibold text-muted-foreground group-focus-within:text-primary transition-colors">Categories</Label>
                                        <div className="flex gap-2">
                                            <Input
                                                id="category"
                                                placeholder="Add tags (Finance, Tech...)"
                                                value={categoryInput}
                                                onChange={(e) => setCategoryInput(e.target.value)}
                                                onKeyDown={handleKeyDown}
                                                className="h-11 border-border/50 bg-muted/20 focus-visible:bg-background rounded-l-xl rounded-r-none focus-visible:ring-1 focus-visible:ring-offset-0"
                                            />
                                            <Button
                                                type="button"
                                                variant="secondary"
                                                onClick={handleAddCategory}
                                                className="h-11 px-5 rounded-r-xl rounded-l-none border-l-0"
                                            >
                                                Add
                                            </Button>
                                        </div>
                                        {categories.length > 0 && (
                                            <motion.div className="flex flex-wrap gap-2 mt-3 p-1">
                                                {categories.map((cat) => (
                                                    <Badge
                                                        key={cat}
                                                        variant="secondary"
                                                        className="gap-1.5 pl-3 pr-2 py-1.5 bg-primary/5 hover:bg-destructive/10 hover:text-destructive cursor-pointer transition-colors border-transparent text-foreground/80"
                                                        onClick={() => handleRemoveCategory(cat)}
                                                    >
                                                        {cat}
                                                        <X className="w-3 h-3 opacity-50" />
                                                    </Badge>
                                                ))}
                                            </motion.div>
                                        )}
                                    </div>

                                    <div className="space-y-2 group">
                                        <Label htmlFor="coverImage" className="text-sm font-semibold text-muted-foreground group-focus-within:text-primary transition-colors">Cover Image</Label>
                                        <Input
                                            id="coverImage"
                                            placeholder="https://..."
                                            value={coverImage}
                                            onChange={(e) => setCoverImage(e.target.value)}
                                            className="h-11 border-border/50 bg-muted/20 focus-visible:bg-background rounded-xl"
                                        />
                                    </div>

                                    <div className="space-y-2 group">
                                        <Label htmlFor="description" className="text-sm font-semibold text-muted-foreground group-focus-within:text-primary transition-colors">Summary</Label>
                                        <Textarea
                                            id="description"
                                            placeholder="What is this article about?"
                                            value={description}
                                            onChange={(e) => setDescription(e.target.value)}
                                            rows={2}
                                            className="min-h-[80px] border-border/50 bg-muted/20 focus-visible:bg-background rounded-xl resize-none"
                                        />
                                    </div>

                                    <div className="space-y-2 group">
                                        <Label htmlFor="content" className="text-sm font-semibold text-muted-foreground group-focus-within:text-primary transition-colors">Content</Label>
                                        <Textarea
                                            id="content"
                                            placeholder="Start writing..."
                                            value={content}
                                            onChange={(e) => setContent(e.target.value)}
                                            rows={8}
                                            className="min-h-[200px] border-border/50 bg-muted/20 focus-visible:bg-background rounded-xl resize-none p-4 leading-relaxed"
                                        />
                                    </div>
                                </form>
                            </div>

                            <div className="px-6 py-4 border-t border-border/40 bg-muted/20 flex justify-end gap-3 sticky bottom-0">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    onClick={() => setOpen(false)}
                                    className="hover:bg-background/80"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    form="create-blog-form"
                                    disabled={!isValid || createBlog.isPending}
                                    className="min-w-[130px] rounded-full shadow-lg hover:shadow-xl transition-all"
                                >
                                    {createBlog.isPending ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Publishing...
                                        </>
                                    ) : (
                                        'Publish Blog'
                                    )}
                                </Button>
                            </div>
                        </div>
                    )}
                </AnimatePresence>
            </DialogContent>
        </Dialog>
    );
}
