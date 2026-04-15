"use client";

import { useEffect, useState } from "react";
import Link from "next/link";


export default function Navbar() {
    const [theme, setTheme] = useState<"dark" | "light">("dark");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const savedTheme = (localStorage.getItem("theme") as "dark" | "light") || "dark";
        setTheme(savedTheme);
        document.documentElement.setAttribute("data-theme", savedTheme);
    }, []);xxxx
    const toggleTheme = () => {
        const nextTheme = theme === "dark" ? "light" : "dark";
        setTheme(nextTheme);
        document.documentElement.setAttribute("data-theme", nextTheme);
        localStorage.setItem("theme", nextTheme);
    };

    return (
        <nav className="fixed top-4 md:top-8 inset-x-0 z-50 px-4 md:px-6">
            <div className="max-w-7xl mx-auto glass rounded-3xl md:rounded-[2.5rem] px-5 py-3 md:px-10 md:py-5 flex justify-between items-center transition-all duration-300">
                {/* Logo */}
                <Link href="/" className="text-xl md:text-2xl font-black tracking-tighter flex items-center gap-2 md:gap-3 shrink-0 group">
                    <span className="w-8 h-8 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-gradient-to-br from-primary to-accent group-hover:scale-110 transition-transform" />
                    Obser<span className="gradient-text">One</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-10 text-xs font-black uppercase tracking-[0.2em] text-text-soft">
                    <Link href="#vision" className="nav-btn hover:text-text transition-colors">Vision</Link>
                    <Link href="#technology" className="nav-btn hover:text-text transition-colors">Technology</Link>
                    <Link href="#ecosystem" className="nav-btn hover:text-text transition-colors">Ecosystem</Link>
                    <Link href="#team" className="nav-btn hover:text-text transition-colors">Team</Link>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 md:gap-4">
                    <button
                        onClick={toggleTheme}
                        className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl glass flex items-center justify-center hover:scale-110 active:scale-95 transition-all cursor-pointer"
                    >
                        {theme === "dark" ? (
                            <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                            </svg>
                        ) : (
                            <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.95 16.95l.707.707M7.05 7.05l.707.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                            </svg>
                        )}
                    </button>

                    <Link
                        href="/signin"
                        className="hidden sm:flex px-6 py-3 rounded-2xl glass font-black text-[10px] uppercase tracking-widest hover:bg-white/10 transition-all"
                    >
                        Sign In
                    </Link>

                    <button
                        className="hidden lg:flex bg-text text-bg px-8 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-primary transition-all cursor-pointer"
                    >
                        Get Started
                    </button>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden w-10 h-10 rounded-xl glass relative transition-all"
                    >
                        <div className="flex flex-col gap-1.5 items-center justify-center h-full">
                            <span className={`w-5 h-0.5 bg-current transition-all ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                            <span className={`w-5 h-0.5 bg-current transition-all ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
                            <span className={`w-5 h-0.5 bg-current transition-all ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                        </div>
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-[-1] md:hidden bg-background flex flex-col items-center justify-center p-10 animate-in fade-in duration-300">
                    <div className="flex flex-col items-center gap-10 text-center">
                        <Link href="#vision" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-black uppercase tracking-tighter">Vision</Link>
                        <Link href="#technology" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-black uppercase tracking-tighter">Technology</Link>
                        <Link href="#ecosystem" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-black uppercase tracking-tighter">Ecosystem</Link>
                        <Link href="#team" onClick={() => setIsMobileMenuOpen(false)} className="text-3xl font-black uppercase tracking-tighter">Team</Link>
                        <div className="pt-10 flex flex-col gap-4 w-full px-4">
                            <Link href="/signin" onClick={() => setIsMobileMenuOpen(false)} className="w-full py-5 rounded-3xl glass font-black uppercase tracking-widest text-xs">Sign In</Link>
                            <button className="w-full py-5 rounded-3xl bg-foreground text-background font-black uppercase tracking-widest text-xs cursor-pointer">Get Started</button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
