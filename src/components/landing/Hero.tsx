"use client";

import Link from "next/link";

export default function Hero() {
    return (
        <header id="vision" className="relative pt-64 pb-32 px-6 flex flex-col items-center text-center overflow-hidden">
            {/* Living AI Core Entity - Detailed Neural Brain */}
            <div className="relative w-80 h-80 flex items-center justify-center mb-16 group">
                {/* Background Atmosphere */}
                <div className="absolute inset-10 bg-primary/5 rounded-full animate-[brain-pulse_4s_ease-in-out_infinite]" />

                {/* Neural Ribcage - Protective Layers */}
                <div className="absolute inset-0 border border-primary/20 rounded-full animate-[spin_40s_linear_infinite]" />
                <div className="absolute inset-6 border border-white/5 rounded-full animate-[spin_25s_linear_infinite_reverse]" />

                {/* The "Breathing" Rings */}
                <div className="absolute inset-12 border-2 border-primary/30 rounded-full animate-[brain-pulse_3s_ease-in-out_infinite]" />
                <div className="absolute inset-20 border border-primary/50 rounded-full animate-[brain-pulse_3s_ease-in-out_infinite_500ms]" />

                {/* The Core Entity - Neural Brain Container */}
                <div className="relative z-10 w-52 h-52 bg-bg rounded-full border-2 border-primary/40 shadow-[0_0_60px_rgba(56,189,248,0.3)] animate-[brain-pulse_3s_ease-in-out_infinite] flex items-center justify-center overflow-hidden text-primary">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/25 to-transparent" />

                    {/* Detailed Literal Brain SVG */}
                    <svg className="w-32 h-32 relative z-20" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                        {/* Brain Hemispheres Wrinkles */}
                        <g className="opacity-40" strokeWidth="1.5">
                            <path d="M48 25 C40 25 35 30 35 35 M30 45 C30 40 35 38 38 38 M30 55 C35 55 35 60 40 60 M35 70 C40 70 45 65 48 75" />
                            <path d="M52 25 C60 25 65 30 65 35 M70 45 C70 40 65 38 62 38 M70 55 C65 55 65 60 60 60 M65 70 C60 70 55 65 52 75" />
                        </g>

                        {/* Main Brain Structure with detailed lobes */}
                        <path
                            d="M50 20 C35 20 22 30 22 50 C22 65 35 75 45 78 L50 82 L55 78 C65 75 78 65 78 50 C78 30 65 20 50 20 Z"
                            strokeWidth="2.5"
                            className="drop-shadow-[0_0_8px_var(--primary)]"
                        />

                        {/* Middle Brain Split */}
                        <path d="M50 25 V75" strokeWidth="1" strokeDasharray="2 4" className="opacity-30" />

                        {/* Synaptic Electrical Flow */}
                        <g strokeWidth="0.8" className="opacity-60">
                            <path d="M40 35 L60 65" className="animate-[flow-line_2s_linear_infinite]" strokeDasharray="4 8" />
                            <path d="M60 35 L40 65" className="animate-[flow-line_2.5s_linear_infinite]" strokeDasharray="4 8" />
                            <path d="M30 50 H70" className="animate-[flow-line_1.5s_linear_infinite_reverse]" strokeDasharray="4 8" />
                        </g>

                        {/* Core Intelligence Hub */}
                        <circle cx="50" cy="50" r="6" className="fill-primary animate-pulse shadow-lg" />
                        <circle cx="50" cy="50" r="12" stroke="currentColor" strokeWidth="0.5" className="animate-ping opacity-20" />

                        {/* Neural Sparks - Brain Activity */}
                        <g fill="currentColor">
                            <circle cx="35" cy="45" r="1">
                                <animate attributeName="opacity" values="0;1;0" dur="1.5s" repeatCount="indefinite" />
                            </circle>
                            <circle cx="65" cy="45" r="1">
                                <animate attributeName="opacity" values="0;1;0" dur="1.8s" repeatCount="indefinite" begin="0.5s" />
                            </circle>
                            <circle cx="40" cy="60" r="1">
                                <animate attributeName="opacity" values="0;1;0" dur="2.2s" repeatCount="indefinite" begin="1s" />
                            </circle>
                            <circle cx="60" cy="60" r="1">
                                <animate attributeName="opacity" values="0;1;0" dur="1.2s" repeatCount="indefinite" begin="0.3s" />
                            </circle>
                        </g>
                    </svg>

                    {/* Energy Liquid Overlay */}
                    <div className="absolute inset-0 bg-primary/5 mix-blend-color-dodge animate-pulse" />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-primary/10 to-transparent" />
                </div>

                {/* Satellite Neural Nodes */}
                <div className="absolute w-3 h-3 bg-primary rounded-full animate-[neural-orbit_5s_linear_infinite]" />
                <div className="absolute w-2 h-2 bg-accent rounded-full animate-[neural-orbit_7s_linear_infinite_reverse]" />
                <div className="absolute w-1.5 h-1.5 bg-white rounded-full animate-[neural-orbit_10s_linear_infinite_1s]" />
            </div>

            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass text-[10px] uppercase font-black tracking-[0.3em] mb-8 animate-pulse text-primary">
                <span className="w-2 h-2 rounded-full bg-primary ring-2 ring-primary/30" />
                Behavioral EDR Intelligence
            </div>

            <h1 className="text-7xl md:text-[11rem] font-black mb-14 leading-[0.8] tracking-[-0.06em] uppercase relative">
                <span className="block text-transparent hover:translate-x-4 transition-transform duration-500" style={{ WebkitTextStroke: '2px var(--text)' }}>Stop Threats</span>
                <span className="block text-primary italic hover:-translate-x-4 transition-transform duration-500">Before</span>
                <span className="inline-block hover:translate-x-4 transition-transform duration-500 bg-text text-bg px-8 py-2 mt-6 shadow-[20px_20px_0_var(--primary)] text-5xl md:text-8xl italic">They Start</span>

                {/* Visual Metadata Decoration */}
                <div className="absolute -right-24 top-1/2 -rotate-90 hidden xl:block text-[10px] font-mono opacity-20 tracking-[1em] whitespace-nowrap">
                    SYST_ACTIVE // 0x2A // PRE-EMPTIVE
                </div>
            </h1>

            <div className="max-w-2xl mx-auto mb-16 relative">
                <div className="absolute -left-10 top-0 w-1 h-full bg-primary" />
                <p className="text-text-soft text-lg font-black leading-relaxed pl-10 text-left uppercase tracking-tighter">
                    <span className="text-text font-black uppercase tracking-widest text-sm block mb-4 border-b border-primary w-fit">KERNEL v1.2.0 DEPLOYED</span>
                    ObserOne is a next-generation <strong className="text-primary">Endpoint Detection and Response</strong> ecosystem.
                    By fusing Hybrid AI with real-time behavioral analysis, we secure your digital perimeter with absolute precision.
                </p>
            </div>

            <div className="flex flex-wrap justify-center gap-10 mt-6">
                <Link
                    href="#download"
                    className="group relative px-12 py-6 rounded-2xl bg-primary text-black font-black uppercase tracking-[0.2em] text-xs transition-all hover:-translate-x-1 hover:-translate-y-1 shadow-[10px_10px_0_rgba(255,255,255,1)] hover:shadow-[15px_15px_0_rgba(255,255,255,1)] active:translate-x-0 active:translate-y-0 active:shadow-none flex items-center gap-3"
                >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                    </svg>
                    Deploy Agent
                </Link>

                <button
                    className="group relative px-12 py-6 rounded-2xl bg-bg border-2 border-text text-text font-black uppercase tracking-[0.2em] text-xs transition-all hover:-translate-x-1 hover:-translate-y-1 shadow-[10px_10px_0_rgba(255,255,255,0.1)] hover:shadow-[15px_15px_0_rgba(255,255,255,0.1)] active:translate-x-0 active:translate-y-0 active:shadow-none flex items-center gap-3"
                >
                    <svg className="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M4 19.5A2.5 2.5 0 0 0 6.5 22H20M4 19.5V3a2.4 2.4 0 0 1 2.4-2.4H20v10.6l-5-2.5-5 2.5V3.1" />
                    </svg>
                    Documentation
                </button>
            </div>
        </header>
    );
}
