'use client';

import { Button } from "@/app/components/ui/button";
import { Mail, ArrowLeft } from "lucide-react";
import { useSearchParams, useRouter } from "next/navigation";
import { Suspense } from "react";

function CheckEmailContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const email = searchParams.get('email') || 'your email';

  return (
    <div className="space-y-6 text-center">
      <div className="flex justify-center">
        <div className="h-16 w-16 bg-blue-500/10 rounded-full flex items-center justify-center">
          <Mail className="h-8 w-8 text-blue-500" />
        </div>
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Check your inbox</h1>
        <p className="text-muted-foreground">
          We have sent your **Login ID** and **Password** to:
        </p>
        <p className="text-xl text-white font-medium">{email}</p>
      </div>

      <div className="p-4 bg-secondary/30 rounded-lg text-sm text-muted-foreground">
        Tip: If you don't see the email within a few minutes, check your spam folder or try requesting again.
      </div>

      <div className="pt-4">
        <Button
          className="w-full gap-2"
          variant="outline"
          onClick={() => router.push('/login')}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Login
        </Button>
      </div>
    </div>
  );
}

export default function CheckEmailPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CheckEmailContent />
    </Suspense>
  );
}
