"use client";

import { useEffect, useRef, useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface Log {
    status: string;
    msg: string;
    timestamp: string;
}

const DIALOGUES = [
    { status: 'OK', msg: "Connection established. Secure tunnel active." },
    { status: 'SYS', msg: "Vitals detected... Accessing neural pathways... Hello, Operator." },
    { status: 'INFO', msg: "I am Obser, the core intelligence of this security ecosystem." },
    { status: 'INFO', msg: "My behavioral algorithms are now active on your endpoint." },
    { status: 'SYS', msg: "The architecture is ready. Shall we begin the evolution?" }
];

export default function TerminalKernel() {
    const [logs, setLogs] = useState<Log[]>([]);
    const [inputValue, setInputValue] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [dialogueIdx, setDialogueIdx] = useState(0);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const timer = setTimeout(() => setIsOpen(true), 1500);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (isOpen && logs.length === 0) {
            const runBoot = async () => {
                const bootLines = [
                    { s: 'SYS', m: 'Initializing Obser Kernel v1.2.0...' },
                    { s: 'OK', m: 'Neural modules loaded.' },
                    { s: 'OK', m: 'Behavioral database synchronized.' },
                    { s: 'SYS', m: 'Decrypting operator handshake...' },
                    { s: 'INFO', m: 'Node: /dev/operator-01 detected.' }
                ];

                for (const line of bootLines) {
                    await new Promise(r => setTimeout(r, 400));
                    appendLog(line.s, line.m);
                }

                await new Promise(r => setTimeout(r, 600));
                playNextDialogue();
            };
            runBoot();
        }
    }, [isOpen]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [logs]);

    const appendLog = (status: string, msg: string) => {
        const timestamp = `[ ${new Date().toLocaleTimeString('en-GB', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })} ]`;
        setLogs(prev => [...prev, { status, msg, timestamp }]);
    };

    const typeLog = async (status: string, msg: string) => {
        const timestamp = `[ ${new Date().toLocaleTimeString('en-GB', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' })} ]`;
        setLogs(prev => [...prev, { status, msg: "", timestamp }]);

        let typed = "";
        for (let i = 0; i < msg.length; i++) {
            await new Promise(r => setTimeout(r, 30));
            typed += msg[i];
            setLogs(prev => {
                const newLogs = [...prev];
                newLogs[newLogs.length - 1].msg = typed;
                return newLogs;
            });
        }
    };

    const playNextDialogue = async () => {
        if (dialogueIdx < DIALOGUES.length) {
            const d = DIALOGUES[dialogueIdx];
            setDialogueIdx(prev => prev + 1);
            await typeLog(d.status, d.msg);
        }
    };

    const processCommand = async (cmd: string) => {
        const cleanCmd = cmd.trim().toLowerCase();
        if (!cleanCmd) return;

        appendLog('USER', cmd);

        switch (cleanCmd) {
            case 'help':
                await typeLog('INFO', 'Available: help, status, clear, exit, whoami, version');
                break;
            case 'status':
                await typeLog('OK', 'All systems operational. Neural mesh at 98.4% capacity.');
                break;
            case 'clear':
                setLogs([]);
                break;
            case 'exit':
                setIsOpen(false);
                break;
            case 'whoami':
                await typeLog('SYS', 'Identity: ROOT_OPERATOR. Access: UNRESTRICTED.');
                break;
            case 'version':
                await typeLog('INFO', 'Obser Kernel v1.2.0-stable (Linux x macOS Hybrid Architecture)');
                break;
            default:
                await typeLog('SYS', `Command not found: ${cleanCmd}. Type 'help' for options.`);
        }
    };

    if (!isOpen) return null;

    return (
        <>
            <div
                className="fixed inset-0 bg-black/95 z-[999] animate-in fade-in duration-700"
                onClick={() => setIsOpen(false)}
            />
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-2rem)] max-w-[650px] z-[1000] animate-in zoom-in duration-500">
                <div className="terminal-box border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.5)]">
                    <div className="terminal-header bg-white/5 border-b border-white/5 p-4 flex justify-between items-center cursor-move">
                        <div className="terminal-dots flex gap-2">
                            <div className="dot dot-red w-3 h-3 rounded-full bg-[#ff5f56] hover:brightness-110 cursor-pointer" onClick={() => setIsOpen(false)} />
                            <div className="dot dot-yellow w-3 h-3 rounded-full bg-[#ffbd2e]" />
                            <div className="dot dot-green w-3 h-3 rounded-full bg-[#27c93f]" />
                        </div>
                        <div className="terminal-title flex items-center gap-2 text-[11px] font-bold text-slate-400">
                            <svg className="w-3.5 h-3.5 text-primary opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            </svg>
                            Obser Terminal — Kernel v1.2
                        </div>
                        <div className="w-12 text-[8px] font-mono text-slate-600">v1.2.0</div>
                    </div>

                    <div ref={scrollRef} className="terminal-body h-[450px] overflow-y-auto p-6 font-mono text-xs md:text-sm">
                        {logs.map((log, i) => (
                            <div key={i} className="flex gap-4 mb-2">
                                <span className="text-slate-500 shrink-0 font-bold">{log.timestamp}</span>
                                <span className={cn(
                                    "font-black shrink-0 uppercase w-16",
                                    log.status === 'OK' && "text-emerald-500",
                                    log.status === 'SYS' && "text-primary",
                                    log.status === 'INFO' && "text-blue-500",
                                    log.status === 'USER' && "text-white"
                                )}>[ {log.status} ]</span>
                                <div className="terminal-text leading-relaxed break-words flex-1">
                                    {log.msg}
                                    {(i === logs.length - 1 && log.status !== 'USER') && <span className="w-2 h-4 bg-primary animate-pulse inline-block align-middle ml-1" />}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="terminal-input-area px-6 py-4 terminal-input-bg border-t border-white/5 flex items-center gap-3">
                        <span className="text-primary font-black font-mono text-sm">obser@kernel:~$</span>
                        <input
                            type="text"
                            className="bg-transparent border-none outline-none terminal-text font-mono text-sm flex-1 placeholder:text-white/10"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                    processCommand(inputValue);
                                    setInputValue("");
                                }
                                if (e.code === 'Space' && !inputValue) {
                                    playNextDialogue();
                                }
                            }}
                            autoFocus
                            placeholder="Enter command (or SPACE to continue)..."
                        />
                    </div>

                    <div className="terminal-footer p-3 bg-black/20 border-t border-white/5 text-center">
                        <div className="text-[8px] font-mono text-slate-600 uppercase tracking-[0.4em]">
                            Neural Node: Obser-1.2.0 | Status: Decrypting...
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
