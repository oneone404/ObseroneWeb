"use client";

import { useState } from "react";
import Link from "next/link";
import { useSpotlight } from "@/hooks/useSpotlight";
import { signIn } from "@/lib/actions/auth";

export default function LoginPage() {
    useSpotlight();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleSubmit(formData: FormData) {
        setIsLoading(true);
        setError(null);
        const result = await signIn(formData);
        if (result?.error) {
            setError(result.error);
            setIsLoading(false);
        }
    }

    return (
        <main className="auth-container relative overflow-hidden">

            <div className="relative z-20 w-full max-w-md pt-10">
                <div className="text-center mb-8">
                    <Link href="/" className="inline-flex items-center gap-3 hover:opacity-80 transition-opacity">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center p-1.5">
                            <svg className="w-full h-full text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            </svg>
                        </div>
                        <span className="text-2xl font-black tracking-tighter uppercase">
                            ObserOne
                        </span>
                    </Link>
                </div>

                <div className="auth-card glass">
                    <div className="flex gap-2 absolute top-6 left-8">
                        <div className="w-3 h-3 rounded-full bg-[#ff5f56] border-[0.5px] border-black/10"></div>
                        <div className="w-3 h-3 rounded-full bg-[#ffbd2e] border-[0.5px] border-black/10"></div>
                        <div className="w-3 h-3 rounded-full bg-[#27c93f] border-[0.5px] border-black/10"></div>
                    </div>

                    <div className="text-center mb-10">
                        <h1 className="text-3xl font-black mb-2">Welcome Back</h1>
                        <p className="text-text-soft text-[10px] font-black uppercase tracking-widest opacity-60">
                            Access the ObserOne Control Center
                        </p>
                    </div>

                    {error && (
                        <div className="mb-6 p-3 bg-accent/10 border border-accent/20 text-accent text-[10px] font-black uppercase tracking-widest text-center">
                            [ERROR]: {error}
                        </div>
                    )}

                    <form className="space-y-5" action={handleSubmit}>
                        <div>
                            <label className="input-label">Operator Credential</label>
                            <input name="email" type="email" placeholder="operator@obserone.io" className="input-field" required />
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-3">
                                <label className="input-label mb-0">Security Key</label>
                                <button type="button" className="text-[8px] uppercase font-black tracking-widest text-primary hover:opacity-70 transition-opacity">
                                    Reset Access
                                </button>
                            </div>
                            <input name="password" type="password" placeholder="••••••••" className="input-field" required />
                        </div>

                        <div className="pt-2">
                            <button 
                                type="submit" 
                                disabled={isLoading}
                                className="btn-primary disabled:opacity-50"
                            >
                                {isLoading ? "Initializing..." : "Initialize Access"}
                            </button>
                        </div>

                        <div className="text-center pt-8">
                            <p className="text-[10px] text-text-soft uppercase font-black tracking-widest">
                                New Node Detected?
                                <Link href="/signup" className="text-text hover:text-primary transition-colors underline ml-1">
                                    Register Operator
                                </Link>
                            </p>
                        </div>
                    </form>
                </div>

                <div className="mt-8 text-center">
                    <Link href="/" className="inline-flex items-center gap-2 text-text-soft text-[10px] uppercase font-black tracking-[0.3em] hover:text-primary transition-all group">
                        <svg className="w-3 h-3 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" />
                        </svg>
                        Return to Kernel
                    </Link>
                </div>
            </div>
        </main>
    );
}
