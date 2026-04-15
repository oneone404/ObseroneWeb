"use client";

import { useState } from "react";
import Link from "next/link";
import { useSpotlight } from "@/hooks/useSpotlight";
import { signUp } from "@/lib/actions/auth";

export default function RegisterPage() {
    useSpotlight();
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);

    async function handleSubmit(formData: FormData) {
        setIsLoading(true);
        setMessage(null);
        const result = await signUp(formData);
        if (result?.error) {
            setMessage({ type: "error", text: result.error });
            setIsLoading(false);
        } else if (result?.success) {
            setMessage({ type: "success", text: result.success });
            setIsLoading(false);
            // Optional: redirect to signin after success
        }
    }

    return (
        <main className="auth-container relative overflow-hidden">

            <div className="relative z-20 w-full max-w-md pt-10">
                <div className="text-center mb-10">
                    <Link href="/" className="inline-flex items-center gap-3 mb-8 hover:opacity-80 transition-opacity">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center p-2.5">
                            <svg className="w-full h-full text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            </svg>
                        </div>
                        <span className="text-2xl font-black tracking-tighter uppercase">
                            ObserOne
                        </span>
                    </Link>
                    <h1 className="text-4xl font-black mb-3 italic">Join the Ecosystem</h1>
                    <p className="text-text-soft text-sm font-medium">Create your operator credentials</p>
                </div>

                <div className="glass p-10 rounded-[2.5rem]">
                    {message && (
                        <div className={`mb-6 p-4 border-2 font-black uppercase text-[10px] tracking-widest text-center ${message.type === "error" ? "bg-accent/10 border-accent/20 text-accent" : "bg-primary/10 border-primary/20 text-primary"}`}>
                            [{message.type === "error" ? "KERNEL_ERROR" : "SYSTEM_LOG"}]: {message.text}
                        </div>
                    )}

                    <form className="space-y-5" action={handleSubmit}>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="input-label">First Name</label>
                                <input name="firstName" type="text" placeholder="John" className="input-field" required />
                            </div>
                            <div>
                                <label className="input-label">Last Name</label>
                                <input name="lastName" type="text" placeholder="Doe" className="input-field" required />
                            </div>
                        </div>

                        <div>
                            <label className="input-label">Email Address</label>
                            <input name="email" type="email" placeholder="name@security.com" className="input-field" required />
                        </div>

                        <div>
                            <label className="input-label">Master Password</label>
                            <input name="password" type="password" placeholder="Create a strong key" className="input-field" required />
                        </div>

                        <div className="flex items-start gap-4 py-3">
                            <input
                                type="checkbox"
                                className="mt-1 w-4 h-4 rounded border-white/10 bg-white/5 text-primary focus:ring-primary"
                                required
                            />
                            <label className="text-[10px] text-text-soft font-medium leading-tight">
                                I agree to the <Link href="#" className="text-text underline">Terms of Service</Link> and <Link href="#" className="text-text underline">Security Policy</Link> of ObserOne.
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="btn-primary disabled:opacity-50"
                        >
                            {isLoading ? "Initializing..." : "Initialize Account"}
                        </button>
                    </form>

                    <div className="mt-10 pt-8 border-t border-white/[0.05] text-center">
                        <p className="text-text-soft text-xs font-medium uppercase tracking-tighter">
                            Already an Operator?
                            <Link href="/signin" className="text-text font-black hover:text-primary transition-colors ml-1 underline">
                                Sign In
                            </Link>
                        </p>
                    </div>
                </div>

                <div className="mt-10 text-center pb-10">
                    <Link
                        href="/"
                        className="text-text-soft text-[10px] uppercase font-black tracking-[0.3em] hover:text-primary transition-colors inline-flex items-center gap-3 group"
                    >
                        <svg className="w-3 h-3 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Terminal
                    </Link>
                </div>
            </div>
        </main>
    );
}
