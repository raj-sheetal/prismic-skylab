'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/app/components/ui/card";
import { useState } from "react";
import { Copy, Check, Server, Globe, ChevronDown, Network, ArrowRight, MessageSquare, AlertTriangle } from "lucide-react";
import { cn } from "@/app/lib/utils";

const languages = [
    { id: 'node', name: 'Node.js' },
    { id: 'php', name: 'PHP' },
    { id: 'python', name: 'Python' },
    { id: 'ruby', name: 'Ruby' },
    { id: 'csharp', name: 'C#' },
    { id: 'curl', name: 'cURL' },
];

const mockGateways = [
    { id: 'default', name: 'System Default (Optimal Route)' },
    { id: 'gw_123', name: 'Primary SendGrid', host: 'smtp.sendgrid.net' },
    { id: 'gw_456', name: 'Backup AWS SES', host: 'email-smtp.us-east-1.amazonaws.com' },
];

export default function IntegrationPage() {
    const [activeMode, setActiveMode] = useState<'smtp' | 'api'>('smtp');
    const [activeTab, setActiveTab] = useState('node');
    const [selectedGateway, setSelectedGateway] = useState('default');
    const [copied, setCopied] = useState(false);

    const currentGateway = mockGateways.find(g => g.id === selectedGateway);

    const getGatewayHeader = () => {
        if (selectedGateway === 'default') return '';
        return `\n    "x-skylab-gateway": "${selectedGateway}",`;
    };

    const getSmtpSnippet = () => {
        const headerComment = selectedGateway !== 'default' ? `\n  // Header to route via ${currentGateway?.name}` : '';
        const smtpHeader = selectedGateway !== 'default' ? `\n  headers: { "X-Skylab-Gateway": "${selectedGateway}" },` : '';

        switch (activeTab) {
            case 'node': return `// using Nodemailer
const nodemailer = require("nodemailer");

// ALWAYS connect to Skylab first
const transporter = nodemailer.createTransport({
  host: "smtp.skylab.io",
  port: 587,
  auth: { user: "apikey", pass: "YOUR_API_KEY" }
});

const info = await transporter.sendMail({
  from: "sender@example.com",
  to: "receiver@example.com",
  subject: "Hello from Skylab",
  html: "<b>Hello from ${currentGateway?.name}!</b>",${smtpHeader}${headerComment}
});

console.log("Message ID:", info.messageId); 
// Output: <msg_123456789@skylab.io>`;
            case 'curl': return `# SMTP via swaks
swaks --server smtp.skylab.io --port 587 --auth-user apikey --auth-password YOUR_KEY ${selectedGateway !== 'default' ? `--header "X-Skylab-Gateway: ${selectedGateway}"` : ''}`;
            default: return `// Connect to smtp.skylab.io:587
// User: apikey
// Pass: YOUR_API_KEY
${selectedGateway !== 'default' ? `// Header: X-Skylab-Gateway: ${selectedGateway}` : ''}`;
        }
    };

    const getApiSnippet = () => {
        const gatewayHeader = selectedGateway === 'default' ? '' : `\n    'x-skylab-gateway': '${selectedGateway}', // Route via ${currentGateway?.name}`;

        switch (activeTab) {
            case 'node': return `const response = await fetch('https://api.skylab.io/v1/send', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': 'YOUR_API_KEY',${gatewayHeader}
  },
  body: JSON.stringify({
    from: 'sender@example.com',
    to: 'receiver@example.com',
    subject: 'Hello',
    html: '<b>Hello via ${currentGateway?.name}</b>'
  })
});

const data = await response.json();
console.log(data);`;
            case 'curl': return `curl -X POST "https://api.skylab.io/v1/send" \\
  -H "Content-Type: application/json" \\
  -H "x-api-key: YOUR_API_KEY" \\${selectedGateway !== 'default' ? `\n  -H "x-skylab-gateway: ${selectedGateway}" \\` : ''}
  -d '{
    "from": "sender@example.com",
    "to": "receiver@example.com",
    "subject": "Hello",
    "html": "<b>Hello via ${currentGateway?.name}</b>"
  }'`;
            case 'python': return `import requests

requests.post('https://api.skylab.io/v1/send',
    headers={
        'x-api-key': 'YOUR_API_KEY',${selectedGateway !== 'default' ? `\n        'x-skylab-gateway': '${selectedGateway}',` : ''}
    },
    json={
        'from': 'sender@example.com',
        'to': 'receiver@example.com',
        'subject': 'Hello',
        'html': '<b>Hello via ${currentGateway?.name}</b>'
    }
)`;
            default: return `// POST https://api.skylab.io/v1/send
// Headers:
// x-api-key: YOUR_API_KEY${selectedGateway !== 'default' ? `\n// x-skylab-gateway: ${selectedGateway}` : ''}`;
        }
    };

    const currentSnippet = activeMode === 'smtp' ? getSmtpSnippet() : getApiSnippet();

    const handleCopy = () => {
        navigator.clipboard.writeText(currentSnippet);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="space-y-6 max-w-5xl">
            <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold text-white">Integration Guide</h1>
                        <p className="text-muted-foreground mt-2">Connect via SMTP Relay or Web API.</p>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Sending Route</span>
                        <div className="relative">
                            <select
                                className="appearance-none bg-card border border-border rounded-md pl-4 pr-10 py-2 text-sm text-white focus:ring-1 focus:ring-primary outline-none cursor-pointer min-w-[240px]"
                                value={selectedGateway}
                                onChange={(e) => setSelectedGateway(e.target.value)}
                            >
                                {mockGateways.map(g => (
                                    <option key={g.id} value={g.id}>{g.name}</option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-3 top-2.5 h-4 w-4 text-muted-foreground pointer-events-none" />
                        </div>
                    </div>
                </div>

                <div className="flex gap-2 p-1 bg-secondary/30 rounded-lg w-fit">
                    <button
                        onClick={() => setActiveMode('smtp')}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all",
                            activeMode === 'smtp'
                                ? "bg-primary text-primary-foreground shadow-sm"
                                : "text-muted-foreground hover:text-white"
                        )}
                    >
                        <Server className="h-4 w-4" />
                        SMTP Relay
                    </button>
                    <button
                        onClick={() => setActiveMode('api')}
                        className={cn(
                            "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all",
                            activeMode === 'api'
                                ? "bg-primary text-primary-foreground shadow-sm"
                                : "text-muted-foreground hover:text-white"
                        )}
                    >
                        <Globe className="h-4 w-4" />
                        Web API
                    </button>
                </div>
            </div>

            {activeMode === 'smtp' ? (
                <div className="space-y-6">
                    <Card className="bg-card/50 backdrop-blur-sm border-border">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Server className="h-5 w-5 text-blue-500" />
                                SMTP Configuration
                            </CardTitle>
                            <CardDescription>
                                Using standard SMTP credentials.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div className="grid grid-cols-3 gap-4 items-center border-b border-border/50 pb-3">
                                        <span className="text-sm font-medium text-muted-foreground">Host</span>
                                        <span className="col-span-2 text-sm text-white font-mono bg-secondary/30 px-2 py-1 rounded">smtp.skylab.io</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4 items-center border-b border-border/50 pb-3">
                                        <span className="text-sm font-medium text-muted-foreground">Port</span>
                                        <span className="col-span-2 text-sm text-white font-mono bg-secondary/30 px-2 py-1 rounded">587 (TLS)</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4 items-center border-b border-border/50 pb-3">
                                        <span className="text-sm font-medium text-muted-foreground">Username</span>
                                        <span className="col-span-2 text-sm text-white font-mono bg-secondary/30 px-2 py-1 rounded">apikey</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4 items-center">
                                        <span className="text-sm font-medium text-muted-foreground">Password</span>
                                        <span className="col-span-2 text-sm text-white font-mono bg-secondary/30 px-2 py-1 rounded">YOUR_API_KEY</span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="grid md:grid-cols-2 gap-4">
                        <Card className="bg-green-500/5 border-green-500/20">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm text-green-500 flex items-center gap-2">
                                    <Check className="h-4 w-4" /> Success Response
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <code className="text-xs font-mono text-green-100">
                                    250 2.0.0 OK id=msg_123456789 (queued)
                                </code>
                                <p className="text-xs text-muted-foreground mt-2">
                                    Standard SMTP 250 OK code. The <code>id</code> returned is the Message ID you can use to track in Logs.
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="bg-red-500/5 border-red-500/20">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm text-red-500 flex items-center gap-2">
                                    <AlertTriangle className="h-4 w-4" /> Failure Response
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <code className="text-xs font-mono text-red-100">
                                    550 5.1.1 The email account that you tried to reach does not exist.
                                </code>
                                <p className="text-xs text-muted-foreground mt-2">
                                    Standard SMTP 4xx or 5xx codes depending on the error type (Auth failed, User unknown, etc).
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            ) : (
                <div className="space-y-6">
                    <Card className="bg-card/50 backdrop-blur-sm border-border">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Globe className="h-5 w-5 text-purple-500" />
                                REST API Configuration
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div className="grid grid-cols-3 gap-4 items-center border-b border-border/50 pb-3">
                                        <span className="text-sm font-medium text-muted-foreground">Base URL</span>
                                        <span className="col-span-2 text-sm text-white font-mono bg-secondary/30 px-2 py-1 rounded">https://api.skylab.io/v1</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-4 items-center border-b border-border/50 pb-3">
                                        <span className="text-sm font-medium text-muted-foreground">Auth Header</span>
                                        <span className="col-span-2 text-sm text-white font-mono bg-secondary/30 px-2 py-1 rounded">x-api-key: ...</span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="grid md:grid-cols-2 gap-4">
                        <Card className="bg-green-500/5 border-green-500/20">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm text-green-500 flex items-center gap-2">
                                    <Check className="h-4 w-4" /> Success Response (200 OK)
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <pre className="p-2 bg-black/40 rounded text-xs font-mono text-green-100 overflow-x-auto">
                                    {`{
  "id": "msg_987654321",
  "status": "queued",
  "message": "Email queued successfully"
}`}
                                </pre>
                            </CardContent>
                        </Card>

                        <Card className="bg-red-500/5 border-red-500/20">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm text-red-500 flex items-center gap-2">
                                    <AlertTriangle className="h-4 w-4" /> Error Response (400/401)
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <pre className="p-2 bg-black/40 rounded text-xs font-mono text-red-100 overflow-x-auto">
                                    {`{
  "error": "Invalid API Key",
  "code": "auth_failed"
}`}
                                </pre>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            )}

            <Card className="bg-card/50 backdrop-blur-sm border-border">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle>Code Examples</CardTitle>
                        <div className="flex bg-secondary/30 rounded-lg p-1">
                            {languages.map((lang) => (
                                <button
                                    key={lang.id}
                                    onClick={() => setActiveTab(lang.id)}
                                    className={cn(
                                        "px-3 py-1.5 text-xs font-medium rounded-md transition-all",
                                        activeTab === lang.id
                                            ? "bg-secondary text-white shadow-sm"
                                            : "text-muted-foreground hover:text-white"
                                    )}
                                >
                                    {lang.name}
                                </button>
                            ))}
                        </div>
                    </div>
                    <CardDescription>
                        Copy and paste this snippet into your application.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="relative group">
                        <div className="absolute right-4 top-4 z-10">
                            <button
                                onClick={handleCopy}
                                className="p-2 bg-secondary/80 backdrop-blur-sm rounded-md text-muted-foreground hover:text-white transition-colors border border-white/5"
                            >
                                {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                            </button>
                        </div>
                        <div className="rounded-lg bg-[#0d1117] border border-border overflow-hidden">
                            <div className="px-4 py-2 border-b border-border bg-secondary/10 flex items-center justify-between">
                                <span className="text-xs text-muted-foreground font-mono">example.{activeTab === 'node' ? 'js' : activeTab === 'python' ? 'py' : activeTab === 'php' ? 'php' : 'txt'}</span>
                            </div>
                            <pre className="p-4 overflow-x-auto">
                                <code className="text-sm font-mono text-gray-300 leading-relaxed">
                                    {currentSnippet}
                                </code>
                            </pre>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
