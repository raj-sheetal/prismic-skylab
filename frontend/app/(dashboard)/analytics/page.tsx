'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Mon', opened: 4000, clicked: 2400 },
    { name: 'Tue', opened: 3000, clicked: 1398 },
    { name: 'Wed', opened: 2000, clicked: 9800 },
    { name: 'Thu', opened: 2780, clicked: 3908 },
    { name: 'Fri', opened: 1890, clicked: 4800 },
    { name: 'Sat', opened: 2390, clicked: 3800 },
    { name: 'Sun', opened: 3490, clicked: 4300 },
];

export default function AnalyticsPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-white">Analytics</h1>

            <div className="grid gap-4 md:grid-cols-2">
                <Card className="bg-card/50 backdrop-blur-sm border-border">
                    <CardHeader>
                        <CardTitle>Engagement Overview</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={data}
                                    margin={{
                                        top: 20,
                                        right: 30,
                                        left: 20,
                                        bottom: 5,
                                    }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                                    <XAxis dataKey="name" stroke="#888888" />
                                    <YAxis stroke="#888888" />
                                    <Tooltip
                                        cursor={{ fill: '#1f2937' }}
                                        contentStyle={{ backgroundColor: '#111827', borderColor: '#374151', color: '#f3f4f6' }}
                                    />
                                    <Legend />
                                    <Bar dataKey="opened" stackId="a" fill="#8884d8" />
                                    <Bar dataKey="clicked" stackId="a" fill="#82ca9d" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card className="bg-card/50 backdrop-blur-sm border-border">
                    <CardHeader>
                        <CardTitle>Device Stats</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-white">Desktop</span>
                                <div className="flex items-center gap-2">
                                    <div className="w-32 h-2 bg-secondary rounded-full overflow-hidden">
                                        <div className="h-full bg-blue-500 w-[65%]"></div>
                                    </div>
                                    <span className="text-sm text-muted-foreground">65%</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-white">Mobile</span>
                                <div className="flex items-center gap-2">
                                    <div className="w-32 h-2 bg-secondary rounded-full overflow-hidden">
                                        <div className="h-full bg-green-500 w-[25%]"></div>
                                    </div>
                                    <span className="text-sm text-muted-foreground">25%</span>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-white">Tablet</span>
                                <div className="flex items-center gap-2">
                                    <div className="w-32 h-2 bg-secondary rounded-full overflow-hidden">
                                        <div className="h-full bg-purple-500 w-[10%]"></div>
                                    </div>
                                    <span className="text-sm text-muted-foreground">10%</span>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
