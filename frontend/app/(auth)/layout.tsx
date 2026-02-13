export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left: Branding */}
            <div className="hidden lg:flex flex-col justify-between bg-[#0B0E14] text-white p-10 border-r border-white/10">
                <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                        <span className="font-bold text-lg text-primary-foreground">S</span>
                    </div>
                    <span className="font-bold text-xl">Skylab</span>
                </div>

                <div className="relative z-10">
                    <blockquote className="space-y-2">
                        <p className="text-lg">
                            "Skylab has completely transformed how we handle transactional emails. The reliability and speed are unmatched."
                        </p>
                        <footer className="text-sm text-muted-foreground">
                            Sofia Davis, CTO at Acme Inc
                        </footer>
                    </blockquote>
                </div>

                <div className="text-sm text-muted-foreground">
                    © 2024 Skylab Inc. All rights reserved.
                </div>
            </div>

            {/* Right: Form */}
            <div className="flex items-center justify-center p-8 bg-[#020817] text-white">
                <div className="mx-auto w-full max-w-md space-y-6">
                    {children}
                </div>
            </div>
        </div>
    )
}
