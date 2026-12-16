"use client";
import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Loader2 } from "lucide-react";
import { signIn } from "next-auth/react";
import { GoogleIcon } from "@/components/auth/GoogleIcon";

// Email/password sign-up is disabled for now; accounts are created through Google.
export default function RegisterPage() {
    const [googleLoading, setGoogleLoading] = useState(false);

    const handleGoogleSignIn = async () => {
        setGoogleLoading(true);
        try {
            await signIn("google", { callbackUrl: "/dashboard" });
        } catch (err) {
            console.error("Google sign in error", err);
            setGoogleLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center h-screen overflow-y-auto px-4">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl text-slate-900">Create An Account</CardTitle>
                </CardHeader>
                <CardContent>
                    <button
                        type="button"
                        disabled={googleLoading}
                        onClick={handleGoogleSignIn}
                        className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-slate-300 rounded-lg text-slate-700 font-medium hover:bg-slate-50 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {googleLoading ? <Loader2 className="animate-spin w-5 h-5" /> : <GoogleIcon />}
                        {googleLoading ? "Please wait..." : "Continue with Google"}
                    </button>

                    <p className="text-center mt-6 text-sm text-slate-500">
                        Already have an account?{" "}
                        <Link href="/auth/login" className="text-slate-800 hover:underline font-bold">
                            Sign In
                        </Link>
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
