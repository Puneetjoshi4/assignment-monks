import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BlogList } from '@/components/BlogList';
import { BlogDetail } from '@/components/BlogDetail';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import type { Blog } from '@/types/blog';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      refetchOnWindowFocus: false,
    },
  },
});

function BlogApp() {
  const [selectedBlogId, setSelectedBlogId] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelectBlog = (blog: Blog) => {
    setSelectedBlogId(blog.id);
    setMobileOpen(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background font-sans">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8 md:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative text-center mb-16 space-y-6 py-12"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-full bg-primary/5 blur-3xl -z-10 rounded-full opacity-50 pointer-events-none" />

          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-primary/10 text-primary mb-4 backdrop-blur-sm border border-primary/20">
            <span className="relative flex h-2 w-2 mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Insights & Perspectives
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight lg:text-8xl bg-gradient-to-r from-foreground via-foreground/80 to-muted-foreground bg-clip-text text-transparent pb-2">
            The CA Monk Blog
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
            Stay ahead of the curve with expert analysis on <span className="text-foreground font-semibold">finance</span>, <span className="text-foreground font-semibold">accounting</span>, and <span className="text-foreground font-semibold">career growth</span>.
          </p>
        </motion.div>

        <div className="lg:hidden mb-6">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="gap-2 w-full justify-between">
                <span className="font-semibold">Browse Articles</span>
                <Menu className="w-4 h-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[85%] sm:w-[400px] p-0">
              <div className="h-full pt-12 flex flex-col">
                <div className="px-6 pb-6 border-b">
                  <h3 className="font-bold text-xl tracking-tight">Latest Articles</h3>
                  <p className="text-sm text-muted-foreground mt-1">Explore our collection</p>
                </div>
                <div className="flex-1 overflow-hidden bg-muted/10">
                  <BlogList
                    selectedBlogId={selectedBlogId}
                    onSelectBlog={handleSelectBlog}
                  />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="grid lg:grid-cols-[400px_1fr] gap-8 h-[calc(100vh-250px)] min-h-[600px]">
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="hidden lg:flex flex-col rounded-2xl border border-border/40 bg-card/50 backdrop-blur-sm overflow-hidden shadow-sm"
          >
            <div className="px-6 py-4 border-b border-border/40 bg-muted/20">
              <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">Latest Articles</h3>
            </div>
            <div className="flex-1 overflow-hidden">
              <BlogList
                selectedBlogId={selectedBlogId}
                onSelectBlog={handleSelectBlog}
              />
            </div>
          </motion.aside>

          <motion.section
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-border/40 bg-card/80 backdrop-blur-sm p-4 md:p-1 overflow-hidden shadow-sm"
          >
            <BlogDetail blogId={selectedBlogId} />
          </motion.section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BlogApp />
    </QueryClientProvider>
  );
}

export default App;
