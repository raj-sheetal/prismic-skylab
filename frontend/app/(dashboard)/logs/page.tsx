'use client';

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/app/components/ui/card";
import { Search, Filter, Loader2 } from "lucide-react";
import { api } from "@/app/lib/api";

export default function LogsPage() {
    const [logs, setLogs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLogs = async () => {
            try {
                const res = await api.get('/logs');
                setLogs(res.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchLogs();
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-white">Activity Logs</h1>
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search logs..."
                            className="pl-9 bg-secondary border-none rounded-md text-sm w-64 h-9 text-white placeholder:text-muted-foreground focus:ring-1 focus:ring-primary"
                        />
                    </div>
                    <button className="p-2 bg-secondary rounded-md text-muted-foreground hover:text-white transition-colors">
                        <Filter className="h-4 w-4" />
                    </button>
                </div>
            </div>

            <Card className="bg-card/50 backdrop-blur-sm border-border">
                <CardContent className="p-0">
                    <div className="relative w-full overflow-auto">
                        <table className="w-full caption-bottom text-sm text-left">
                            <thead className="[&_tr]:border-b [&_tr]:border-border bg-secondary/50">
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                    <th className="h-10 px-4 align-middle font-medium text-muted-foreground">Recipient</th>
                                    <th className="h-10 px-4 align-middle font-medium text-muted-foreground">Subject</th>
                                    <th className="h-10 px-4 align-middle font-medium text-muted-foreground">Status</th>
                                    <th className="h-10 px-4 align-middle font-medium text-muted-foreground text-right">Timestamp</th>
                                </tr>
                            </thead>
                            <tbody className="[&_tr:last-child]:border-0">
                                {loading ? (
                                    <tr>
                                        <td colSpan={4} className="p-8 text-center">
                                            <Loader2 className="h-6 w-6 animate-spin mx-auto" />
                                        </td>
                                    </tr>
                                ) : logs.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="p-8 text-center text-muted-foreground">
                                            No logs found. Send an email to see activity here.
                                        </td>
                                    </tr>
                                ) : (
                                    logs.map((log) => (
                                        <tr key={log.id} className="border-b border-border transition-colors hover:bg-secondary/20 cursor-pointer">
                                            <td className="p-4 align-middle text-white">{log.recipient}</td>
                                            <td className="p-4 align-middle text-muted-foreground">{log.subject}</td>
                                            <td className="p-4 align-middle">
                                                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${log.status === 'Delivered' ? 'bg-green-500/10 text-green-500' :
                                                        log.status === 'Bounced' ? 'bg-red-500/10 text-red-500' :
                                                            'bg-yellow-500/10 text-yellow-500'
                                                    }`}>
                                                    {log.status}
                                                </span>
                                            </td>
                                            <td className="p-4 align-middle text-right text-muted-foreground">
                                                {new Date(log.timestamp).toLocaleString()}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
