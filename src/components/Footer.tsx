import { Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export function Footer() {
    return (
        <footer className="bg-muted/30 border-t border-border/40 mt-auto">
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold tracking-tight">CA Monk</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Empowering the next generation of financial leaders with tools, community, and knowledge.
                        </p>
                        <div className="flex gap-2">
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary">
                                <Linkedin className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary">
                                <Twitter className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary">
                                <Instagram className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 hover:text-primary">
                                <Facebook className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-sm">Resources</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="hover:text-primary cursor-pointer transition-colors">Blog</li>
                            <li className="hover:text-primary cursor-pointer transition-colors">Webinars</li>
                            <li className="hover:text-primary cursor-pointer transition-colors">Case Studies</li>
                            <li className="hover:text-primary cursor-pointer transition-colors">E-books</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-sm">Platform</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="hover:text-primary cursor-pointer transition-colors">Job Board</li>
                            <li className="hover:text-primary cursor-pointer transition-colors">Practice Tests</li>
                            <li className="hover:text-primary cursor-pointer transition-colors">Mentorship</li>
                            <li className="hover:text-primary cursor-pointer transition-colors">Events</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-4 text-sm">Stay Updated</h4>
                        <div className="flex flex-col gap-2">
                            <p className="text-xs text-muted-foreground mb-2">
                                Subscribe to our newsletter for the latest insights.
                            </p>
                            <Button className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm">
                                Subscribe
                            </Button>
                        </div>
                    </div>
                </div>

                <Separator className="bg-border/40" />

                <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-8 text-xs text-muted-foreground">
                    <p>© 2026 CA Monk. All rights reserved.</p>
                    <div className="flex items-center gap-1">
                        <span>Made with</span>
                        <Heart className="w-3 h-3 text-red-500 fill-red-500" />
                        <span>for the community</span>
                    </div>
                    <div className="flex gap-4">
                        <span className="hover:text-primary cursor-pointer">Privacy Policy</span>
                        <span className="hover:text-primary cursor-pointer">Terms of Service</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
