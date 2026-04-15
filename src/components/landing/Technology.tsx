"use client";

import { useEffect, useState, useRef } from "react";

const TERMINAL_CONTENT = [
    { type: 'cmd', text: 'obserone --status' },
    { type: 'out', text: '<span class="text-emerald-500 font-bold">[ACTIVE]</span> ObserOne Security Engine v1.2.0-stable' },
    { type: 'out', text: '>> Uptime: 14 days, 6 hours, 22 minutes' },
    { type: 'out', text: '>> Local AI: Optimized | Cloud Mesh: Connected' },
    { type: 'cmd', text: 'obserone scan --fast /sys/kernel' },
    { type: 'out', text: '[SCAN] Analyzing kernel integrity...' },
    { type: 'out', text: '[SCAN] 142 modules checked. 0 hooks detected.' },
    { type: 'out', text: '<span class="text-emerald-500 font-bold">>> Result: CLEAN</span>' },
    { type: 'cmd', text: 'tail -f /var/log/obserone/behavioral.log' },
    { type: 'out', text: '[17:25:01] <span class="text-amber-500 font-bold">[ANOMALY]</span> Unauthorized memory read at 0x4F2A' },
    { type: 'out', text: '[17:25:02] PID 4402 (unknown_srv) attempted suspicious networking' },
    { type: 'out', text: '[17:25:02] <span class="text-emerald-500 font-bold">[ACTION]</span> Process isolated. Connection firewalled.' },
    { type: 'cmd', text: 'obserone --repo' }
];

export default function Technology() {
    const [lines, setLines] = useState<{ type: string; text: string; fullText?: string }[]>([]);
    const [contentIdx, setContentIdx] = useState(0);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let timeoutId: NodeJS.Timeout;

        const runSequence = async () => {
            if (contentIdx < TERMINAL_CONTENT.length) {
                const item = TERMINAL_CONTENT[contentIdx];

                if (item.type === 'cmd') {
                    // Push initial command line with empty text
                    setLines(prev => [...prev, { type: 'cmd', text: '' }]);

                    let typed = '';
                    for (let i = 0; i < item.text.length; i++) {
                        await new Promise(r => setTimeout(r, 30));
                        typed += item.text[i];
                        setLines(prev => {
                            const newLines = [...prev];
                            newLines[newLines.length - 1].text = typed;
                            return newLines;
                        });
                    }
                    await new Promise(r => setTimeout(r, 800));
                } else {
                    setLines(prev => [...prev, { type: 'out', text: item.text }]);
                    await new Promise(r => setTimeout(r, 400));
                }

                setContentIdx(prev => prev + 1);
            } else {
                timeoutId = setTimeout(() => {
                    setLines([]);
                    setContentIdx(0);
                }, 4000);
            }
        };

        runSequence();

        return () => clearTimeout(timeoutId);
    }, [contentIdx]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [lines]);

    return (
        <section id="technology" className="py-40 px-6 relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-px bg-border" />
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-32 items-center">
                    <div className="space-y-16">
                        <div className="relative">
                            <div className="absolute -left-12 top-0 text-[10px] font-mono opacity-20 vertical-text tracking-[1em] h-full flex items-center justify-center uppercase">0x4F // TECHNOLOGY</div>
                            <h2 className="text-primary text-[10px] font-black uppercase tracking-[0.8em] mb-10 ml-10">INTELLIGENT DETECTION</h2>
                            <h3 className="text-5xl md:text-8xl font-black tracking-[-0.05em] uppercase leading-[0.85] ml-10">
                                Hybrid AI <br />
                                <span className="text-transparent" style={{ WebkitTextStroke: '2px var(--text)' }}>Architecture</span>
                                <span className="inline-block bg-primary text-black px-4 py-1 ml-4 shadow-[10px_10px_0_var(--text)] text-3xl md:text-5xl align-middle italic">V2.0</span>
                            </h3>
                        </div>

                        <div className="space-y-12 ml-10">
                            {/* Local AI Card */}
                            <div className="group relative bg-bg border-4 border-text p-10 shadow-[15px_15px_0_rgba(255,255,255,0.05)] hover:shadow-[20px_20px_0_var(--primary)] transition-all">
                                <span className="absolute -top-6 -right-6 text-6xl font-black text-text/10 italic">01</span>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-8 h-8 bg-primary shadow-[4px_4px_0_var(--text)]" />
                                    <h4 className="text-3xl font-black uppercase tracking-tighter">Local AI: Real-time Guardian</h4>
                                </div>
                                <p className="text-text-soft font-black text-lg uppercase tracking-tight leading-tight">
                                    Runs directly on the endpoint to learn unique user behaviors and block anomalies instantly, even <span className="text-text underline decoration-primary decoration-4 underline-offset-4">without internet connection</span>.
                                </p>
                            </div>

                            {/* Cloud AI Card */}
                            <div className="group relative bg-bg border-4 border-text p-10 shadow-[15px_15px_0_rgba(255,255,255,0.05)] hover:shadow-[20px_20px_0_var(--accent)] transition-all">
                                <span className="absolute -top-6 -right-6 text-6xl font-black text-text/10 italic">02</span>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-8 h-8 bg-accent shadow-[4px_4px_0_var(--text)]" />
                                    <h4 className="text-3xl font-black uppercase tracking-tighter">Cloud AI: Global Context</h4>
                                </div>
                                <p className="text-text-soft font-black text-lg uppercase tracking-tight leading-tight">
                                    Correlates events across all endpoints to identify wide-scale attacks and delivers <span className="text-text underline decoration-accent decoration-4 underline-offset-4">global security updates</span> in milliseconds.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="terminal-window h-[450px] shadow-[10px_10px_0_rgba(0,0,0,0.2)]">
                        <div className="p-4 border-b border-white/10 flex items-center terminal-header-bg">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                                <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
                            </div>
                            <span className="text-[10px] opacity-30 ml-8 uppercase tracking-widest font-mono">obserone://threat-analyzer</span>
                        </div>
                        <div
                            ref={scrollRef}
                            className="terminal-body p-8 overflow-y-auto font-mono text-sm space-y-2 h-[calc(450px-52px)]"
                        >
                            {lines.map((line, i) => (
                                <div key={i}>
                                    {line.type === 'cmd' ? (
                                        <div className="flex gap-2">
                                            <span className="text-emerald-400 font-bold shrink-0">root@obserone:~#</span>
                                            <span className="terminal-text">{line.text}</span>
                                            {i === lines.length - 1 && <span className="w-2 h-5 bg-primary animate-pulse inline-block align-middle" />}
                                        </div>
                                    ) : (
                                        <div className="terminal-output pl-4 leading-relaxed" dangerouslySetInnerHTML={{ __html: line.text }} />
                                    )}
                                </div>
                            ))}
                            {lines.length > 0 && lines[lines.length - 1].type === 'out' && (
                                <div className="flex gap-2">
                                    <span className="text-emerald-400 font-bold shrink-0">root@obserone:~#</span>
                                    <span className="w-2 h-5 bg-primary animate-pulse inline-block align-middle" />
                                </div>
                            )}
                            {lines.length === 0 && (
                                <div className="flex gap-2">
                                    <span className="text-emerald-400 font-bold shrink-0">root@obserone:~#</span>
                                    <span className="w-2 h-5 bg-primary animate-pulse inline-block align-middle" />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
