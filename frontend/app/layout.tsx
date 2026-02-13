import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/app/lib/utils';
import { Toaster } from "@/app/components/ui/toaster"

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Skylab - Email Delivery Platform',
  description: 'High-performance transactional email delivery.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={cn(inter.className, 'bg-background text-foreground antialiased')}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
