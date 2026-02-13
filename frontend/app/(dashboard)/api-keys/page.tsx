'use client';

import { useState, useEffect } from "react";
import { Button } from "@/app/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Copy, Plus, Trash2, Eye, EyeOff } from "lucide-react";
import { api } from "@/app/lib/api";
import { useToast } from "@/app/components/ui/use-toast";

export default function ApiKeysPage() {
    const { toast } = useToast();
    const [keys, setKeys] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchKeys = async () => {
        try {
            setLoading(true);
            const data = await api.get('/api-keys');
            setKeys(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchKeys();
    }, []);

    const handleCreateKey = async () => {
        try {
            const newKey = await api.post('/api-keys', { name: `Key ${keys.length + 1}` });
            toast({ title: "Success", description: "API Key generated." });
            setKeys([newKey, ...keys]);
        } catch (error) {
            toast({ title: "Error", description: "Failed to create key", variant: "destructive" });
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Revoke this key?')) return;
        try {
            await api.delete(`/api-keys/${id}`);
            setKeys(keys.filter(k => k.id !== id));
            toast({ title: "Revoked", description: "API Key deleted." });
        } catch (error) {
            toast({ title: "Error", description: "Failed to delete key", variant: "destructive" });
        }
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        toast({ title: "Copied", description: "API Key copied to clipboard." });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">API Keys</h1>
                    <p className="text-muted-foreground mt-2">Manage your secret keys for accessing the sending API.</p>
                </div>
                <Button onClick={handleCreateKey} className="gap-2">
                    <Plus className="h-4 w-4" /> Generate New Key
                </Button>
            </div>

            <div className="grid gap-4">
                <Trash2 className="h-4 w-4" />
            </Button>
        </div>
                        </CardContent >
                    </Card >
                ))
}
            </div >

    <Card className="bg-blue-500/10 border-blue-500/20">
        <CardContent className="flex items-start gap-4 p-4">
            <AlertTriangle className="h-5 w-5 text-blue-500 mt-0.5" />
            <div>
                <h4 className="font-semibold text-white">How to use these keys?</h4>
                <p className="text-sm text-muted-foreground mt-1">
                    These API keys function as your <strong>SMTP Password</strong>.
                    Your SMTP Username is always <code>apikey</code>.
                </p>
            </div>
        </CardContent>
    </Card>
        </div >
    );
}
