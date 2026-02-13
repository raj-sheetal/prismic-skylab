'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Server, Plus, ShieldCheck, Trash2, Play, CheckCircle, Loader2, X } from "lucide-react";
import { useState } from "react";

interface Gateway {
    id: string;
    name: string;
    host: string;
    port: number;
    user: string;
    status: 'Active' | 'Inactive';
    headers: { key: string; value: string }[];
}

export default function GatewaysPage() {
    const [gateways, setGateways] = useState<Gateway[]>([
        {
            id: '1',
            name: 'Primary SendGrid',
            host: 'smtp.sendgrid.net',
            port: 587,
            user: 'apikey',
            status: 'Active',
            headers: []
        },
        {
            id: '2',
            name: 'Backup SES',
            host: 'email-smtp.us-east-1.amazonaws.com',
            port: 587,
            user: 'AKIA...',
            status: 'Inactive',
            headers: []
        },
    ]);
    const [isAdding, setIsAdding] = useState(false);
    const [newGateway, setNewGateway] = useState({
        name: '',
        host: '',
        port: 587,
        user: '',
        pass: '',
        headers: [] as { key: string; value: string }[]
    });

    const [testingId, setTestingId] = useState<string | null>(null);
    const [testResult, setTestResult] = useState<{ id: string, success: boolean } | null>(null);

    const addGateway = () => {
        if (!newGateway.host) return;
        const gateway: Gateway = {
            id: Math.random().toString(),
            name: newGateway.name || 'Custom SMTP',
            // Fetch Gateways
            const fetchGateways = async () => {
                try {
                    setLoading(true);
                    const data = await api.get('/gateways');
                    setGateways(data);
                } catch (error) {
                    toast({ title: "Error", description: "Failed to fetch gateways", variant: "destructive" });
                } finally {
                    setLoading(false);
                }
            };

            useEffect(() => {
        fetchGateways();
    }, []);

    // Add Gateway
    const handleAddGateway = async () => {
        try {
            await api.post('/gateways', newGateway);
            toast({ title: "Success", description: "Gateway added successfully" });
            setIsAdding(false);
            fetchGateways();
            setNewGateway({ name: '', host: '', port: '587', user: '', pass: '' });
        } catch (error: any) {
            toast({ title: "Error", description: error.message, variant: "destructive" });
        }
    };

    // Verify Gateway
    const handleVerify = async (gateway: any) => {
        try {
            toast({ title: "Verifying...", description: "Testing connection to SMTP server." });
            await api.post('/gateways/verify', {
                host: gateway.host,
                port: gateway.port,
                user: gateway.username, // Note: Backend returns 'username'
                pass: gateway.pass
            });
            toast({ title: "Success", description: "Connection verified!", className: "bg-green-600 text-white" });
        } catch (error: any) {
            toast({ title: "Verification Failed", description: error.message, variant: "destructive" });
        }
    };

    // Delete Gateway
    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure?')) return;
        try {
            await api.delete(`/gateways/${id}`);
            toast({ title: "Deleted", description: "Gateway removed." });
            fetchGateways();
        } catch (error) {
            toast({ title: "Error", description: "Failed to delete gateway", variant: "destructive" });
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                                    ))}
                    {newGateway.headers.length === 0 && (
                        <p className="text-xs text-muted-foreground italic">No custom headers added.</p>
                    )}
                </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
                <Button variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
                <Button onClick={addGateway}>Connect Gateway</Button>
            </div>
        </CardContent>
                    </Card >
                </div >
            )
}

<div className="grid gap-4 md:grid-cols-2">
    {gateways.map((gateway) => (
        <Card key={gateway.id} className="bg-card/50 backdrop-blur-sm border-border group relative overflow-hidden transition-all hover:border-primary/50">
            <div className={`absolute left-0 top-0 bottom-0 w-1 ${gateway.status === 'Active' ? 'bg-green-500' : 'bg-gray-500'}`} />
            <CardContent className="p-6">
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-secondary rounded-md">
                            <Server className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-white">{gateway.name}</h3>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-xs font-mono text-muted-foreground">{gateway.host}:{gateway.port}</span>
                                <button
                                    onClick={() => toggleStatus(gateway.id)}
                                    className={`text-[10px] px-2 py-0.5 rounded-full border transition-all hover:scale-105 ${gateway.status === 'Active'
                                        ? 'border-green-500/30 text-green-500 bg-green-500/10 hover:bg-green-500/20'
                                        : 'border-gray-500/30 text-gray-500 bg-gray-500/10 hover:bg-gray-500/20'
                                        }`}>
                                    {gateway.status}
                                </button>
                            </div>
                        </div>
                    </div>
                    <Button variant="ghost" size="icon" className="hover:text-red-500">
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>

                {gateway.headers && gateway.headers.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                        {gateway.headers.map((h, i) => (
                            <span key={i} className="text-[10px] bg-secondary/50 px-2 py-0.5 rounded text-muted-foreground border border-border">
                                {h.key}
                            </span>
                        ))}
                    </div>
                )}

                <div className="mt-6 flex items-center justify-between">
                    <div className="flex flex-col text-xs text-muted-foreground">
                        <span className="mb-1 uppercase tracking-wider font-semibold opacity-70">Rate Limit</span>
                        <span className="text-white">Unlimited</span>
                    </div>

                    <Button
                        variant="secondary"
                        size="sm"
                        className={`gap-2 transition-all ${testResult?.id === gateway.id ? 'bg-green-500/20 text-green-500' : ''}`}
                        onClick={() => testConnection(gateway.id, gateway.host)}
                        disabled={!!testingId}
                    >
                        {testingId === gateway.id ? (
                            <>
                                <Loader2 className="h-3 w-3 animate-spin" />
                                Testing...
                            </>
                        ) : testResult?.id === gateway.id ? (
                            <>
                                <CheckCircle className="h-3 w-3" />
                                Connected
                            </>
                        ) : (
                            <>
                                <Play className="h-3 w-3" />
                                Test Connection
                            </>
                        )}
                    </Button>
                </div>
            </CardContent>
        </Card>
    ))}

    <button
        onClick={() => setIsAdding(true)}
        className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-border rounded-xl text-muted-foreground hover:text-white hover:border-primary/50 hover:bg-primary/5 transition-all min-h-[180px]"
    >
        <Plus className="h-8 w-8 mb-2" />
        <span className="font-medium">Connect New Gateway</span>
        <span className="text-xs text-muted-foreground/70 mt-1">AWS SES, SendGrid, Postfix, etc.</span>
    </button>
</div>
        </div >
    );
}
