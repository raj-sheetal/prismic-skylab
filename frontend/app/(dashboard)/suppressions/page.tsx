'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Ban, Trash2, Search, Filter, AlertTriangle } from "lucide-react";
import { useState } from "react";

interface Suppression {
    email: string;
    reason: 'Bounce' | 'Spam Complaint' | 'Unsubscribe';
    detail: string;
    date: string;
}

export default function SuppressionsPage() {
    const [suppressions, setSuppressions] = useState<Suppression[]>([
        { email: 'bounced@example.com', reason: 'Bounce', detail: '550 5.1.1 User unknown', date: 'Oct 12, 2023 14:30' },
        { email: 'spammer@bad.com', reason: 'Spam Complaint', detail: 'User marked as spam', date: 'Oct 15, 2023 09:12' },
        { email: 'full@inbox.com', reason: 'Bounce', detail: '552 5.2.2 Mailbox full', date: 'Oct 10, 2023 18:45' },
    ]);

    const unsuppress = (email: string) => {
        if (confirm(`Are you sure you want to unsuppress ${email}? This may damage your reputation if it bounces again.`)) {
            setSuppressions(suppressions.filter(s => s.email !== email));
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Suppressions</h1>
                    <p className="text-muted-foreground mt-2">Emails that are blocked from sending due to previous bounces or complaints.</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search email..."
                            className="pl-9 bg-secondary border-none rounded-md text-sm w-64 h-9 text-white placeholder:text-muted-foreground focus:ring-1 focus:ring-primary"
                        />
                    </div>
                    <Button variant="secondary" size="icon">
                        <Filter className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card className="bg-red-500/10 border-red-500/20">
                    <CardContent className="p-6 flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold text-white text-red-500">2</h3>
                            <p className="text-sm text-red-400">Hard Bounces</p>
                        </div>
                        <Ban className="h-8 w-8 text-red-500/50" />
                    </CardContent>
                </Card>
                <Card className="bg-orange-500/10 border-orange-500/20">
                    <CardContent className="p-6 flex items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold text-white text-orange-500">1</h3>
                            <p className="text-sm text-orange-400">Spam Complaints</p>
                        </div>
                        <AlertTriangle className="h-8 w-8 text-orange-500/50" />
                    </CardContent>
                </Card>
            </div>

            <Card className="bg-card/50 backdrop-blur-sm border-border">
                <CardContent className="p-0">
                    <table className="w-full caption-bottom text-sm text-left">
                        <thead className="[&_tr]:border-b [&_tr]:border-border bg-muted/20">
                            <tr className="border-b transition-colors">
                                <th className="h-12 px-6 align-middle font-medium text-muted-foreground">Email Address</th>
                                <th className="h-12 px-6 align-middle font-medium text-muted-foreground">Reason</th>
                                <th className="h-12 px-6 align-middle font-medium text-muted-foreground">Details</th>
                                <th className="h-12 px-6 align-middle font-medium text-muted-foreground">Date</th>
                                <th className="h-12 px-6 align-middle font-medium text-muted-foreground text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="[&_tr:last-child]:border-0">
                            {suppressions.map((item) => (
                                <tr key={item.email} className="border-b border-border transition-colors hover:bg-muted/10">
                                    <td className="p-6 align-middle text-white font-medium">{item.email}</td>
                                    <td className="p-6 align-middle">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${item.reason === 'Bounce' ? 'bg-red-500/10 text-red-500' :
                                                'bg-orange-500/10 text-orange-500'
                                            }`}>
                                            {item.reason}
                                        </span>
                                    </td>
                                    <td className="p-6 align-middle text-muted-foreground font-mono text-xs">{item.detail}</td>
                                    <td className="p-6 align-middle text-muted-foreground">{item.date}</td>
                                    <td className="p-6 align-middle text-right">
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => unsuppress(item.email)}
                                            className="text-muted-foreground hover:text-green-500 hover:bg-green-500/10"
                                        >
                                            Unsuppress
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                            {suppressions.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="p-6 text-center text-muted-foreground">No suppressions found. Great job!</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </CardContent>
            </Card>
        </div>
    );
}
