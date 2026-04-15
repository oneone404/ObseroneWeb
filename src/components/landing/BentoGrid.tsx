"use client";



export default function BentoGrid() {
    return (
        <section id="ecosystem" className="py-40 px-6 relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-px bg-border" />
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-24 gap-10 text-center md:text-left">
                    <div className="max-w-2xl">
                        <h2 className="text-primary text-[10px] font-black uppercase tracking-[0.6em] mb-6">CORE FEATURES</h2>
                        <h3 className="text-5xl md:text-7xl font-black tracking-tight uppercase leading-[0.9]">The Three-Layer Defense</h3>
                    </div>
                    <p className="text-text-soft font-medium max-w-sm text-lg italic">
                        Comprehensive protection for investors, operators, and end-users alike.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    {/* AGENT */}
                    <div className="md:col-span-8 glass p-12 rounded-[3rem] relative overflow-hidden group">
                        <div className="relative z-10 space-y-6">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeWidth="2" />
                                </svg>
                            </div>
                            <h4 className="text-4xl font-black uppercase tracking-tight">Endpoint Agent</h4>
                            <p className="text-text-soft text-lg max-w-md">Lightweight, silent, and powerful. Monitors processes, files, and network traffic with zero performance overhead.</p>
                            <div className="flex gap-4">
                                <span className="px-4 py-2 rounded-full glass text-[10px] font-bold uppercase tracking-widest text-primary">Real-time Blocking</span>
                                <span className="px-4 py-2 rounded-full glass text-[10px] font-bold uppercase tracking-widest text-primary">Offline Defense</span>
                            </div>
                        </div>
                        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary opacity-5" />
                    </div>

                    {/* DASHBOARD */}
                    <div className="md:col-span-4 glass p-12 rounded-[3rem] flex flex-col justify-between hover:border-primary transition-colors group">
                        <h4 className="text-3xl font-black uppercase tracking-tight group-hover:text-primary transition-colors">Web Dashboard</h4>
                        <p className="text-text-soft font-medium">Centralized command center for SecOps. Kill processes, isolate hosts, and investigate logs with sub-second latency.</p>
                    </div>

                    {/* ANALYTICS */}
                    <div className="md:col-span-12 glass p-12 rounded-[3rem] text-center bg-primary/5">
                        <h4 className="text-3xl font-black mb-10 italic uppercase tracking-tighter">Precision Analytics</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
                            <div>
                                <p className="text-5xl font-black text-primary mb-2">0.1s</p>
                                <p className="text-[10px] font-black uppercase tracking-widest opacity-50">Reaction Time</p>
                            </div>
                            <div>
                                <p className="text-5xl font-black mb-2">99.9%</p>
                                <p className="text-[10px] font-black uppercase tracking-widest opacity-50">Decision Accuracy</p>
                            </div>
                            <div>
                                <p className="text-5xl font-black mb-2">100%</p>
                                <p className="text-[10px] font-black uppercase tracking-widest opacity-50">Offline Security</p>
                            </div>
                            <div>
                                <p className="text-5xl font-black mb-2">5MB</p>
                                <p className="text-[10px] font-black uppercase tracking-widest opacity-50">Agent Footprint</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
