'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Users, MoreHorizontal, Shield, UserCheck, UserX, Search } from "lucide-react";
import { useState } from "react";

interface User {
    id: string;
    name: string;
    email: string;
    role: 'Admin' | 'Customer';
    plan: 'Free' | 'Pro' | 'Enterprise';
    status: 'Active' | 'Suspended';
    volume: string;
}

export default function UsersPage() {
    const [users, setUsers] = useState<User[]>([
        { id: '1', name: 'Raj Sheetal', email: 'admin@skylab.io', role: 'Admin', plan: 'Enterprise', status: 'Active', volume: '∞' },
        { id: '2', name: 'John Doe', email: 'john@startup.com', role: 'Customer', plan: 'Pro', status: 'Active', volume: '50k/mo' },
        { id: '3', name: 'Jane Smith', email: 'jane@agency.net', role: 'Customer', plan: 'Free', status: 'Suspended', volume: '1k/mo' },
        { id: '4', name: 'Acme Corp', email: 'it@acme.inc', role: 'Customer', plan: 'Enterprise', status: 'Active', volume: '1M/mo' },
    ]);

    const toggleStatus = (id: string) => {
        setUsers(users.map(u =>
            u.id === id && u.role !== 'Admin'
                ? { ...u, status: u.status === 'Active' ? 'Suspended' : 'Active' }
                : u
        ));
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <Shield className="h-8 w-8 text-purple-500" />
                        User Management
                    </h1>
                    <p className="text-muted-foreground mt-2">Super Admin view to manage customers and their quotas.</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search users..."
                            className="pl-9 w-64 border-none bg-secondary text-white"
                        />
                    </div>
                    <Button>Invite User</Button>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card className="bg-purple-500/10 border-purple-500/20">
                    <CardContent className="p-6">
                        <h3 className="text-2xl font-bold text-white text-purple-500">{users.length}</h3>
                        <p className="text-sm text-purple-400">Total Users</p>
                    </CardContent>
                </Card>
                <Card className="bg-green-500/10 border-green-500/20">
                    <CardContent className="p-6">
                        <h3 className="text-2xl font-bold text-white text-green-500">
                            {users.filter(u => u.status === 'Active').length}
                        </h3>
                        <p className="text-sm text-green-400">Active Accounts</p>
                    </CardContent>
                </Card>
                <Card className="bg-red-500/10 border-red-500/20">
                    <CardContent className="p-6">
                        <h3 className="text-2xl font-bold text-white text-red-500">
                            {users.filter(u => u.status === 'Suspended').length}
                        </h3>
                        <p className="text-sm text-red-400">Suspended</p>
                    </CardContent>
                </Card>
            </div>

            <Card className="bg-card/50 backdrop-blur-sm border-border">
                <CardContent className="p-0">
                    <table className="w-full caption-bottom text-sm text-left">
                        <thead className="[&_tr]:border-b [&_tr]:border-border bg-muted/20">
                            <tr className="border-b transition-colors">
                                <th className="h-12 px-6 align-middle font-medium text-muted-foreground">User</th>
                                <th className="h-12 px-6 align-middle font-medium text-muted-foreground">Role</th>
                                <th className="h-12 px-6 align-middle font-medium text-muted-foreground">Plan</th>
                                <th className="h-12 px-6 align-middle font-medium text-muted-foreground">Volume</th>
                                <th className="h-12 px-6 align-middle font-medium text-muted-foreground">Status</th>
                                <th className="h-12 px-6 align-middle font-medium text-muted-foreground text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="[&_tr:last-child]:border-0">
                            {users.map((user) => (
                                <tr key={user.id} className="border-b border-border transition-colors hover:bg-muted/10">
                                    <td className="p-6 align-middle">
                                        <div className="flex flex-col">
                                            <span className="font-medium text-white">{user.name}</span>
                                            <span className="text-xs text-muted-foreground">{user.email}</span>
                                        </div>
                                    </td>
                                    <td className="p-6 align-middle">
                                        <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${user.role === 'Admin'
                                                ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                                                : 'text-muted-foreground'
                                            }`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="p-6 align-middle">
                                        <span className="inline-flex items-center px-2 py-1 rounded-md bg-secondary/50 text-white text-xs font-mono">
                                            {user.plan}
                                        </span>
                                    </td>
                                    <td className="p-6 align-middle text-muted-foreground font-mono text-xs">
                                        {user.volume}
                                    </td>
                                    <td className="p-6 align-middle">
                                        <span className={`flex items-center gap-1.5 text-xs font-medium ${user.status === 'Active' ? 'text-green-500' : 'text-red-500'
                                            }`}>
                                            <span className={`h-1.5 w-1.5 rounded-full ${user.status === 'Active' ? 'bg-green-500' : 'bg-red-500'
                                                }`} />
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="p-6 align-middle text-right">
                                        {user.role !== 'Admin' && (
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => toggleStatus(user.id)}
                                                className={user.status === 'Active' ? "hover:text-red-500 hover:bg-red-500/10" : "hover:text-green-500 hover:bg-green-500/10"}
                                            >
                                                {user.status === 'Active' ? <UserX className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />}
                                            </Button>
                                        )}
                                        <Button variant="ghost" size="sm" className="ml-1">
                                            <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                                        </Button>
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
