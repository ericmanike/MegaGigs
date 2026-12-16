"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Loader2, ArrowLeft } from "lucide-react";
import { GoogleIcon } from "@/components/auth/GoogleIcon";

// Email/password sign-in is disabled for now; only Google sign-in is offered.
export default function LoginPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get("callbackUrl") || "/dashboard";

    const [googleLoading, setGoogleLoading] = useState(false);

    const handleGoogleSignIn = async () => {
        setGoogleLoading(true);
        try {
            await signIn("google", { callbackUrl });
        } catch (err) {
            console.error("Google sign in error", err);
            setGoogleLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen overflow-y-auto px-4 relative">
            <button
                onClick={() => router.back()}
                className="absolute top-6 left-6 p-2 rounded-full border border-slate-200 bg-white text-slate-500 hover:text-slate-900 hover:bg-slate-50 transition-all cursor-pointer shadow-sm z-10"
                aria-label="Go back"
            >
                <ArrowLeft className="w-5 h-5" />
            </button>

            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl text-slate-950 font-bold">Welcome Back</CardTitle>
                    <p className="text-slate-500 text-[10px] mt-2">Sign in to your account to continue</p>
                </CardHeader>
                <CardContent>
                    <button
                        type="button"
                        disabled={googleLoading}
                        onClick={handleGoogleSignIn}
                        className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-slate-50 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {googleLoading ? <Loader2 className="animate-spin w-5 h-5" /> : <GoogleIcon />}
                        {googleLoading ? "Connecting..." : "Continue with Google"}
                    </button>

                    <p className="text-center mt-6 text-sm text-slate-500">
                        Don't have an account?{" "}
                        <Link href="/auth/register" className="text-slate-800 hover:underline font-bold">
                            Create an Account
                        </Link>
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
