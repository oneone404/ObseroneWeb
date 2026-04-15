"use client";

import AuthForm from "@/components/auth/AuthForm";
import Link from "next/link";
import { useSpotlight } from "@/hooks/useSpotlight";

export default function AuthPage() {
    useSpotlight();

    return (
        <main className="min-h-screen relative overflow-hidden bg-bg flex items-center justify-center p-6">
            {/* Background Tech Infrastructure */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'linear-gradient(var(--text) 1px, transparent 1px), linear-gradient(90deg, var(--text) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />

            {/* Decorative Corner Accents */}
            <div className="absolute top-10 left-10 w-20 h-20 border-t-4 border-l-4 border-primary opacity-20" />
            <div className="absolute bottom-10 right-10 w-20 h-20 border-b-4 border-r-4 border-primary opacity-20" />

            <div className="absolute left-1/4 top-0 w-px h-full bg-primary/10 hidden lg:block" />
            <div className="absolute left-3/4 top-0 w-px h-full bg-primary/10 hidden lg:block" />

            <div className="relative z-20 w-full max-w-2xl py-20 flex flex-col items-center">
                {/* Branding - Technical Style */}
                <div className="mb-20 relative group">
                    <Link href="/" className="inline-flex flex-col items-center gap-4">
                        <div className="w-16 h-16 bg-primary border-4 border-text flex items-center justify-center shadow-[8px_8px_0_var(--text)] transition-all group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none">
                            <svg className="w-8 h-8 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            </svg>
                        </div>
                        <div className="text-center">
                            <h2 className="text-4xl font-black tracking-[-0.05em] uppercase">ObserOne</h2>
                            <p className="text-[10px] font-mono opacity-40 tracking-[0.5em] mt-2">TERMINAL_AUTH v2.1</p>
                        </div>
                    </Link>
                </div>

                <div className="w-full max-w-md">
                    <AuthForm />
                </div>

                <div className="mt-20">
                    <Link
                        href="/"
                        className="group relative px-8 py-4 bg-bg border-4 border-text text-text font-black uppercase tracking-[0.3em] text-[10px] transition-all hover:-translate-x-1 hover:-translate-y-1 shadow-[8px_8px_0_var(--primary)] hover:shadow-[12px_12px_0_var(--primary)] active:translate-x-0 active:translate-y-0 active:shadow-none flex items-center gap-3"
                    >
                        <svg className="w-3 h-3 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                        Abort & Return to Kernel
                    </Link>
                </div>
            </div>
        </main>
    );
}
