'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { CheckCircle, AlertCircle, RefreshCw, Trash2, Plus, X, Copy } from "lucide-react";
import { useState } from "react";

interface Domain {
    name: string;
    status: 'Verified' | 'Pending' | 'Failed';
    date: string;
}

export default function DomainsPage() {
    const [domains, setDomains] = useState<Domain[]>([
        { name: 'skylab.io', status: 'Verified', date: 'Oct 12, 2023' },
    ]);
    const [isAdding, setIsAdding] = useState(false);
    const [newDomain, setNewDomain] = useState('');
    const [showDns, setShowDns] = useState<string | null>(null);

    const addDomain = () => {
        if (!newDomain) return;
        const domain: Domain = { name: newDomain, status: 'Pending', date: 'Just now' };
        setDomains([domain, ...domains]);
        setIsAdding(false);
        setShowDns(newDomain);
        setNewDomain('');
    };

    const verifyDomain = (name: string) => {
        // Mock verification
        setDomains(domains.map(d => d.name === name ? { ...d, status: 'Verified' } : d));
        setShowDns(null);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Domains</h1>
                    <p className="text-muted-foreground mt-2">Add and verify domains to send emails from.</p>
                </div>
                <Button onClick={() => setIsAdding(true)} className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Domain
                </Button>
            </div>

            {isAdding && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <Card className="w-full max-w-md bg-card border-border">
                        <CardHeader>
                            <CardTitle>Add New Domain</CardTitle>
                            <CardDescription>Enter the domain you want to send emails from.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Domain Name</Label>
                                <Input
                                    placeholder="e.g. myapp.com"
                                    value={newDomain}
                                    onChange={(e) => setNewDomain(e.target.value)}
                                />
                            </div>
                            <div className="flex justify-end gap-2">
                                <Button variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
                                <Button onClick={addDomain}>Add Domain</Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            {showDns && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <Card className="w-full max-w-2xl bg-card border-border">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Verify {showDns}</CardTitle>
                                <Button variant="ghost" size="icon" onClick={() => setShowDns(null)}><X className="h-4 w-4" /></Button>
                            </div>
                            <CardDescription>Add these records to your DNS provider to verify ownership.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label className="text-muted-foreground">TXT Record (SPF)</Label>
                                <div className="flex items-center gap-2">
                                    <code className="flex-1 bg-secondary/50 p-2 rounded text-sm font-mono text-white">v=spf1 include:spf.skylab.io ~all</code>
                                    <Button size="icon" variant="ghost"><Copy className="h-4 w-4" /></Button>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label className="text-muted-foreground">TXT Record (DKIM)</Label>
                                <div className="flex items-center gap-2">
                                    <code className="flex-1 bg-secondary/50 p-2 rounded text-sm font-mono text-white">k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQ...</code>
                                    <Button size="icon" variant="ghost"><Copy className="h-4 w-4" /></Button>
                                </div>
                            </div>
                            <div className="bg-yellow-500/10 p-4 rounded-md flex gap-3">
                                <AlertCircle className="h-5 w-5 text-yellow-500 flex-shrink-0" />
                                <p className="text-sm text-yellow-500">DNS changes may take up to 24 hours to propagate.</p>
                            </div>
                            <div className="flex justify-end gap-2">
                                <Button variant="outline" onClick={() => setShowDns(null)}>Close</Button>
                                <Button onClick={() => verifyDomain(showDns)}>Verify Records</Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            <Card className="bg-card/50 backdrop-blur-sm border-border">
                <CardContent className="p-0">
                    <table className="w-full caption-bottom text-sm text-left">
                        <thead className="[&_tr]:border-b [&_tr]:border-border bg-muted/20">
                            <tr className="border-b transition-colors">
                                <th className="h-12 px-6 align-middle font-medium text-muted-foreground">Domain</th>
                                <th className="h-12 px-6 align-middle font-medium text-muted-foreground">Status</th>
                                <th className="h-12 px-6 align-middle font-medium text-muted-foreground">Added On</th>
                                <th className="h-12 px-6 align-middle font-medium text-muted-foreground text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="[&_tr:last-child]:border-0">
                            {domains.map((domain) => (
                                <tr key={domain.name} className="border-b border-border transition-colors hover:bg-muted/10">
                                    <td className="p-6 align-middle text-white font-medium">{domain.name}</td>
                                    <td className="p-6 align-middle">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${domain.status === 'Verified' ? 'bg-green-500/10 text-green-500' :
                                                domain.status === 'Pending' ? 'bg-yellow-500/10 text-yellow-500' :
                                                    'bg-red-500/10 text-red-500'
                                            }`}>
                                            {domain.status === 'Verified' && <CheckCircle className="h-3 w-3" />}
                                            {domain.status === 'Pending' && <RefreshCw className="h-3 w-3" />}
                                            {domain.status}
                                        </span>
                                    </td>
                                    <td className="p-6 align-middle text-muted-foreground">{domain.date}</td>
                                    <td className="p-6 align-middle text-right">
                                        <div className="flex justify-end gap-2">
                                            {domain.status === 'Pending' && (
                                                <Button variant="secondary" size="sm" onClick={() => setShowDns(domain.name)}>Check DNS</Button>
                                            )}
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-red-500">
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </CardContent>
            </Card>
        </div>
    );
}
