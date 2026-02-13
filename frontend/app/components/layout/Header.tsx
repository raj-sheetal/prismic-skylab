'use client';

import { Bell, Search } from 'lucide-react';

export function Header() {
    return (
        <header className="h-16 border-b border-border bg-card/50 backdrop-blur-sm flex items-center justify-between px-6 sticky top-0 z-10">
            <div className="flex-1 max-w-xl">
                <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <Search className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    </div>
                    <input
                        type="text"
                        className="block w-full rounded-md border-0 bg-secondary/50 py-1.5 pl-10 pr-3 text-white placeholder:text-muted-foreground focus:ring-1 focus:ring-primary sm:text-sm sm:leading-6"
                        placeholder="Search domains, logs, or settings..."
                    />
                </div>
            </div>
            <div className="flex items-center gap-4">
                <button className="relative p-2 text-muted-foreground hover:text-white transition-colors">
                    <Bell className="h-5 w-5" />
                    <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 block"></span>
                </button>
            </div>
        </header>
    );
}
