'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/app/components/ui/card";

export default function SettingsPage() {
    return (
        <div className="space-y-6 max-w-4xl">
            <h1 className="text-3xl font-bold text-white">Settings</h1>

            <Card className="bg-card/50 backdrop-blur-sm border-border">
                <CardHeader>
                    <CardTitle>Profile Information</CardTitle>
                    <CardDescription>Update your account details and email preferences.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">First Name</label>
                            <input type="text" defaultValue="Raj" className="w-full bg-secondary border-none rounded-md px-3 py-2 text-white" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground">Last Name</label>
                            <input type="text" defaultValue="Sheetal" className="w-full bg-secondary border-none rounded-md px-3 py-2 text-white" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-muted-foreground">Email Address</label>
                        <input type="email" defaultValue="raj.sheetal@example.com" className="w-full bg-secondary border-none rounded-md px-3 py-2 text-white" />
                    </div>
                    <button className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors">
                        Save Changes
                    </button>
                </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur-sm border-border">
                <CardHeader>
                    <CardTitle>Notification Preferences</CardTitle>
                    <CardDescription>Choose what updates you want to receive.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-white">Daily Summary</p>
                            <p className="text-sm text-muted-foreground">Receive a daily digest of your email stats.</p>
                        </div>
                        <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" />
                    </div>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-white">Bounce Alerts</p>
                            <p className="text-sm text-muted-foreground">Get notified immediately when bounce rate exceeds 5%.</p>
                        </div>
                        <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" />
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
