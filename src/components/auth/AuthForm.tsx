"use client";

import { useState } from "react";
import { signIn, signUp } from "@/lib/actions/auth";

export default function AuthForm() {
    const [isLogin, setIsLogin] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState<{ type: "error" | "success"; text: string } | null>(null);

    async function handleSubmit(formData: FormData) {
        setIsLoading(true);
        setMessage(null);

        if (isLogin) {
            const result = await signIn(formData);
            if (result?.error) {
                setMessage({ type: "error", text: result.error });
                setIsLoading(false);
            }
        } else {
            const result = await signUp(formData);
            if (result?.error) {
                setMessage({ type: "error", text: result.error });
            } else if (result?.success) {
                setMessage({ type: "success", text: result.success });
                setTimeout(() => setIsLogin(true), 2000);
            }
            setIsLoading(false);
        }
    }

    return (
        <div className="relative bg-bg border-4 border-text p-12 shadow-[20px_20px_0_var(--primary)] group">
            {/* System Status Label */}
            <div className="absolute -top-5 left-10 bg-primary border-4 border-text px-4 py-1 flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full bg-black ${isLoading ? "animate-pulse" : ""}`} />
                <span className="text-[10px] font-black uppercase tracking-widest text-black">
                    {isLoading ? "PROCESSING_REQUEST..." : "SECURE_CHANNEL_READY"}
                </span>
            </div>

            <div className="text-center mb-12">
                <h1 className="text-4xl font-black mb-3 uppercase tracking-tighter">
                    {isLogin ? "Operator Auth" : "Register Node"}
                </h1>
                <p className="text-text-soft text-[10px] font-black uppercase tracking-[0.4em]">
                    {isLogin ? "ObserOne Control Center v2.1" : "Initialize Security Personnel"}
                </p>
            </div>

            {message && (
                <div className={`mb-8 p-4 border-4 border-text font-black uppercase text-[10px] tracking-widest ${message.type === "error" ? "bg-accent text-white" : "bg-primary text-black"}`}>
                    [{message.type === "error" ? "KERNEL_ERROR" : "SYSTEM_LOG"}]: {message.text}
                </div>
            )}

            <form className="space-y-8" action={handleSubmit}>
                {!isLogin && (
                    <div className="grid grid-cols-2 gap-6">
                        <div className="relative">
                            <label className="text-[10px] font-black uppercase tracking-widest mb-3 block text-primary">First Name</label>
                            <input name="firstName" type="text" placeholder="ADMIN" className="w-full bg-bg border-4 border-text p-5 font-black uppercase tracking-tighter focus:shadow-[8px_8px_0_rgba(255,255,255,0.1)] outline-none transition-all" required />
                        </div>
                        <div className="relative">
                            <label className="text-[10px] font-black uppercase tracking-widest mb-3 block text-primary">Last Name</label>
                            <input name="lastName" type="text" placeholder="OPS" className="w-full bg-bg border-4 border-text p-5 font-black uppercase tracking-tighter focus:shadow-[8px_8px_0_rgba(255,255,255,0.1)] outline-none transition-all" required />
                        </div>
                    </div>
                )}

                <div className="relative">
                    <label className="text-[10px] font-black uppercase tracking-widest mb-3 block text-primary">Operator Credential</label>
                    <input
                        name="email"
                        type="email"
                        placeholder="OPERATOR@OBSERONE.IO"
                        className="w-full bg-bg border-4 border-text p-5 font-black uppercase tracking-tighter focus:shadow-[8px_8px_0_rgba(255,255,255,0.1)] outline-none transition-all"
                        required
                    />
                </div>

                <div className="relative">
                    <div className="flex justify-between items-center mb-3">
                        <label className="text-[10px] font-black uppercase tracking-widest block text-primary">Security Key</label>
                        {isLogin && (
                            <button type="button" className="text-[8px] uppercase font-black tracking-widest text-text-soft hover:text-primary transition-colors underline decoration-2 underline-offset-4">
                                Auth Recovery
                            </button>
                        )}
                    </div>
                    <input
                        name="password"
                        type="password"
                        placeholder="••••••••"
                        className="w-full bg-bg border-4 border-text p-5 font-black tracking-tighter focus:shadow-[8px_8px_0_rgba(255,255,255,0.1)] outline-none transition-all"
                        required
                    />
                </div>

                <div className="pt-4">
                    <button 
                        type="submit" 
                        disabled={isLoading}
                        className="w-full bg-primary border-4 border-text p-6 text-black font-black uppercase tracking-[0.2em] shadow-[10px_10px_0_var(--text)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? "ESTABLISHING..." : (isLogin ? "Establish Connection" : "Verify & Deploy")}
                    </button>
                </div>

                <div className="text-center pt-8">
                    <button
                        type="button"
                        onClick={() => {
                            setIsLogin(!isLogin);
                            setMessage(null);
                        }}
                        className="text-[10px] text-text-soft uppercase font-black tracking-[0.2em] hover:text-primary transition-colors border-b-2 border-transparent hover:border-primary pb-1"
                    >
                        {isLogin ? ">> New Node Detected? Register Operator" : ">> Authorized Node? Return to Auth"}
                    </button>
                </div>
            </form>
        </div>
    );
}
