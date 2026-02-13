'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { ArrowUpRight, ArrowDownRight, Mail, CheckCircle, AlertTriangle, XCircle } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: '00:00', sent: 400, delivered: 240 },
    { name: '04:00', sent: 300, delivered: 139 },
    { name: '08:00', sent: 200, delivered: 980 },
    { name: '12:00', sent: 278, delivered: 390 },
    { name: '16:00', sent: 189, delivered: 480 },
    { name: '20:00', sent: 239, delivered: 380 },
    { name: '23:59', sent: 349, delivered: 430 },
];

export default function DashboardPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight text-white">Dashboard</h1>
                <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">Last updated: Just now</span>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatsCard
                    title="Total Sent"
                    value="12,345"
                    icon={Mail}
                    trend="+12% from last week"
                    trendUp={true}
                />
                <StatsCard
                    title="Delivered"
                    value="98.2%"
                    icon={CheckCircle}
                    trend="+0.1% from last week"
                    trendUp={true}
                />
                <StatsCard
                    title="Bounce Rate"
                    value="1.4%"
                    icon={XCircle}
                    trend="-0.2% from last week"
                    trendUp={true}
                />
                <StatsCard
                    title="Complaints"
                    value="0.02%"
                    icon={AlertTriangle}
                    trend="+0.01% from last week"
                    trendUp={false}
                />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4 bg-card/50 backdrop-blur-sm border-border">
                    <CardHeader>
                        <CardTitle className="text-white">Email Traffic</CardTitle>
                    </CardHeader>
                    <CardContent className="pl-2">
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data}
                                    margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorSent" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="colorDelivered" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#82ca9d" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#82ca9d" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                                    <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#f3f4f6' }}
                                        itemStyle={{ color: '#f3f4f6' }}
                                    />
                                    <Area type="monotone" dataKey="sent" stroke="#8884d8" fillOpacity={1} fill="url(#colorSent)" />
                                    <Area type="monotone" dataKey="delivered" stroke="#82ca9d" fillOpacity={1} fill="url(#colorDelivered)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card className="col-span-3 bg-card/50 backdrop-blur-sm border-border">
                    <CardHeader>
                        <CardTitle className="text-white">Recent Activity</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-8">
                            {[
                                { email: 'user@example.com', status: 'Delivered', time: '2m ago' },
                                { email: 'admin@test.com', status: 'Bounced', time: '5m ago' },
                                { email: 'hello@world.com', status: 'Sent', time: '12m ago' },
                                { email: 'support@skylab.com', status: 'Delivered', time: '1h ago' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center">
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium leading-none text-white">{item.email}</p>
                                        <p className="text-xs text-muted-foreground">{item.time}</p>
                                    </div>
                                    <div className={`ml-auto font-medium text-xs px-2 py-1 rounded-full ${item.status === 'Delivered' ? 'bg-green-500/10 text-green-500' :
                                            item.status === 'Bounced' ? 'bg-red-500/10 text-red-500' :
                                                'bg-blue-500/10 text-blue-500'
                                        }`}>
                                        {item.status}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

function StatsCard({ title, value, icon: Icon, trend, trendUp }: any) {
    return (
        <Card className="bg-card/50 backdrop-blur-sm border-border">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                    {title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold text-white">{value}</div>
                <p className={`text-xs flex items-center mt-1 ${trendUp ? 'text-green-500' : 'text-red-500'}`}>
                    {trendUp ? <ArrowUpRight className="h-3 w-3 mr-1" /> : <ArrowDownRight className="h-3 w-3 mr-1" />}
                    {trend}
                </p>
            </CardContent>
        </Card>
    );
}
