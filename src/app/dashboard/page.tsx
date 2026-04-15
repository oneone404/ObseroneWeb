import { getSession, signOut } from "@/lib/actions/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function DashboardPage() {
    const session = await getSession();

    if (!session) {
        redirect("/signin");
    }

    // Mock data for simulation
    const stats = [
        { label: "Active Agents", value: "1,284", change: "+12.5%", status: "UP" },
        { label: "Neural Load", value: "42.8%", change: "-2.1%", status: "STABLE" },
        { label: "Threat Level", value: "LOW", change: "SECURE", status: "NORMAL" },
        { label: "Kernel Uptime", value: "156d 4h", change: "100%", status: "MAX" },
    ];

    const logs = [
        { id: "LOG-001", time: "12:45:01", source: "KERNEL", event: "SYS_CALL_INTERCEPT", status: "VERIFIED" },
        { id: "LOG-002", time: "12:45:05", source: "NETWORK", event: "SSL_HANDSHAKE_PFS", status: "SECURE" },
        { id: "LOG-003", time: "12:46:12", source: "AI_CORE", event: "NEURAL_SYNC_COMPLETE", status: "OPTIMIZED" },
        { id: "LOG-004", time: "12:48:33", source: "MEMORY", event: "HEURISTIC_SCAN_PASS", status: "CLEAN" },
    ];

    return (
        <div className="min-h-screen bg-bg text-text p-6 lg:p-10 font-black uppercase tracking-tighter">
            {/* Header / Top Navigation */}
            <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-12">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary border-4 border-text flex items-center justify-center shadow-[6px_6px_0_var(--text)]">
                        <svg className="w-6 h-6 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                    </div>
                    <div>
                        <h1 className="text-3xl font-black tracking-[-0.08em]">OB SER ONE CONSOLE</h1>
                        <p className="text-[10px] text-text-soft tracking-[0.4em] mt-1 opacity-50">NODE_ID: {session.id.substring(0, 12)}</p>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="text-right hidden sm:block">
                        <p className="text-[10px] text-text-soft mb-1">CURRENT_OPERATOR</p>
                        <p className="text-sm font-black text-primary">{session.name || session.email}</p>
                    </div>
                    <form action={signOut}>
                        <button className="bg-bg border-4 border-text px-6 py-3 text-[10px] tracking-widest shadow-[4px_4px_0_var(--accent)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                            ABORT_SESSION
                        </button>
                    </form>
                </div>
            </header>

            {/* Main Dashboard Grid */}
            <main className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                
                {/* Statistics Row */}
                {stats.map((stat, i) => (
                    <div key={i} className="bg-bg border-4 border-text p-8 shadow-[12px_12px_0_var(--primary)] group relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 -rotate-45 translate-x-10 -translate-y-10 group-hover:bg-primary/10 transition-colors" />
                        <p className="text-[10px] text-text-soft mb-4 tracking-[0.2em]">{stat.label}</p>
                        <div className="flex justify-between items-end">
                            <p className="text-4xl font-black italic">{stat.value}</p>
                            <p className={`text-[10px] font-black ${stat.status === "UP" ? "text-primary" : "text-text"}`}>[{stat.change}]</p>
                        </div>
                    </div>
                ))}

                {/* System Activity Chart Simulation */}
                <div className="lg:col-span-3 bg-bg border-4 border-text p-10 shadow-[16px_16px_0_var(--text)] relative">
                    <div className="flex justify-between items-start mb-10">
                        <div>
                            <h2 className="text-xl font-black italic mb-2 tracking-tight">NEURAL_THREAT_ANALYSIS</h2>
                            <p className="text-[10px] text-text-soft tracking-[0.3em]">REAL-TIME HEURISTIC TELEMETRY</p>
                        </div>
                        <div className="flex gap-2">
                            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                            <span className="text-[8px] tracking-widest text-primary">LIVE_FEED</span>
                        </div>
                    </div>

                    <div className="h-64 border-l-4 border-b-4 border-text/10 relative flex items-end gap-1 px-4">
                        {/* Fake Bar Chart */}
                        {Array.from({ length: 24 }).map((_, i) => (
                            <div 
                                key={i} 
                                className="flex-1 bg-primary/20 border-t-4 border-primary hover:bg-primary/40 transition-all cursor-crosshair group relative"
                                style={{ height: `${Math.random() * 80 + 20}%` }}
                            >
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-text text-bg text-[8px] px-2 py-1 transition-opacity">
                                    {(Math.random() * 100).toFixed(1)}%
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Side Panel: Security Alerts */}
                <div className="bg-accent border-4 border-text p-10 shadow-[16px_16px_0_var(--text)] text-white">
                    <h2 className="text-xl font-black italic mb-8">SEC_ALERTS</h2>
                    <div className="space-y-6">
                        <div className="border-b-4 border-black/20 pb-4">
                            <p className="text-[8px] font-black tracking-widest opacity-60 mb-2">CRITICAL_VULN</p>
                            <p className="text-sm font-black leading-tight uppercase">External attempt blocked on port 8080</p>
                        </div>
                        <div className="border-b-4 border-black/20 pb-4">
                            <p className="text-[8px] font-black tracking-widest opacity-60 mb-2">AI_RECOMMENDATION</p>
                            <p className="text-sm font-black leading-tight uppercase">Update kernel headers to v5.14</p>
                        </div>
                    </div>
                    <button className="mt-8 w-full bg-black border-4 border-black p-4 text-xs font-black tracking-widest hover:bg-transparent hover:text-black transition-all">
                        VIEW_ALL_THREATS
                    </button>
                </div>

                {/* Bottom Row: Logs Table */}
                <div className="lg:col-span-4 bg-bg border-4 border-text overflow-hidden shadow-[20px_20px_0_rgba(255,255,255,0.05)]">
                    <div className="bg-text text-bg p-4 flex justify-between items-center">
                        <h2 className="text-sm font-black tracking-widest uppercase">KERNEL_EVENT_LOGS</h2>
                        <span className="text-[8px] font-mono">ENCRYPTED_UDP_STREAM_ACTIVE</span>
                    </div>
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b-4 border-text/10">
                                <th className="p-6 text-[10px] tracking-widest opacity-40">TIME</th>
                                <th className="p-6 text-[10px] tracking-widest opacity-40">SOURCE</th>
                                <th className="p-6 text-[10px] tracking-widest opacity-40">EVENT_TYPE</th>
                                <th className="p-6 text-[10px] tracking-widest opacity-40 text-right">STATUS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.map((log) => (
                                <tr key={log.id} className="border-b-4 border-text/10 hover:bg-white/[0.02] transition-colors group">
                                    <td className="p-6 text-xs italic opacity-60">{log.time}</td>
                                    <td className="p-6 text-xs text-primary">{log.source}</td>
                                    <td className="p-6 text-xs font-black">{log.event}</td>
                                    <td className="p-6 text-xs text-right text-primary group-hover:animate-pulse">[{log.status}]</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>

            {/* Footer Tech Info */}
            <footer className="mt-20 flex flex-col sm:flex-row justify-between items-center gap-6 opacity-30 text-[8px] tracking-[0.5em] pb-10">
                <p>© 2026 OBSERONE SECURITY INFRASTRUCTURE</p>
                <div className="flex gap-10">
                    <p>SYSTEM_HEALTH: 100%</p>
                    <p>LATENCY: 0.2ms</p>
                    <p>REGION: ASIA_PACIFIC</p>
                </div>
            </footer>
        </div>
    );
}
