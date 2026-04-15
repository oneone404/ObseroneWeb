"use client";

import Hero from "@/components/landing/Hero";
import Technology from "@/components/landing/Technology";
import BentoGrid from "@/components/landing/BentoGrid";
import TeamSection from "@/components/team/TeamSection";
import TerminalKernel from "@/components/terminal/TerminalKernel";
import { useSpotlight } from "@/hooks/useSpotlight";

export default function Home() {
  useSpotlight();

  return (
    <div className="relative">

      {/* Hero Section */}
      <Hero />

      {/* Tech Section */}
      <Technology />

      {/* Features/Ecosystem Section */}
      <BentoGrid />

      {/* Team Section */}
      <TeamSection />

      {/* NPC Terminal (Initializes on load) */}
      <TerminalKernel />

      {/* FOOTER */}
      {/* FOOTER */}
      <footer className="relative pt-64 pb-20 px-6 bg-background overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-border" />

        {/* Decorative Grid Pattern - Ultra Sharp */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(var(--text) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* CTA Section */}
          <div className="glass p-16 rounded-[3rem] mb-32 flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl text-center md:text-left">
              <h4 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6 leading-tight">
                Ready to <span className="text-primary italic">evolve</span> your security?
              </h4>
              <p className="text-text-soft font-bold text-lg">Join 500+ security teams using ObserOne.</p>
            </div>
            <button className="px-10 py-5 rounded-2xl bg-primary text-black font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-[10px_10px_0_rgba(0,0,0,0.2)]">
              Get Started Now
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-20 mb-32">
            <div className="md:col-span-3">
              <div className="text-5xl font-black mb-10 flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center">
                  <svg className="w-8 h-8 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                Obser<span className="text-primary italic">One</span>
              </div>
              <p className="text-text-soft max-w-sm text-lg leading-relaxed font-bold italic">
                The next generation of Behavioral EDR. Secure, distributed, and intelligent by design.
              </p>
            </div>

            <div className="md:col-span-1">
              <h5 className="text-[10px] font-black uppercase tracking-[0.5em] mb-10 text-primary">Ecosystem</h5>
              <ul className="space-y-6 text-[10px] font-black uppercase tracking-[0.2em]">
                <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-px bg-text-soft group-hover:w-4 transition-all group-hover:bg-primary" /> Download
                </a></li>
                <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-px bg-text-soft group-hover:w-4 transition-all group-hover:bg-primary" /> Dashboard
                </a></li>
                <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-px bg-text-soft group-hover:w-4 transition-all group-hover:bg-primary" /> API Docs
                </a></li>
              </ul>
            </div>

            <div className="md:col-span-1">
              <h5 className="text-[10px] font-black uppercase tracking-[0.5em] mb-10 text-primary">Company</h5>
              <ul className="space-y-6 text-[10px] font-black uppercase tracking-[0.2em]">
                <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-px bg-text-soft group-hover:w-4 transition-all group-hover:bg-primary" /> Vision
                </a></li>
                <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-px bg-text-soft group-hover:w-4 transition-all group-hover:bg-primary" /> Security
                </a></li>
                <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-px bg-text-soft group-hover:w-4 transition-all group-hover:bg-primary" /> Contact
                </a></li>
              </ul>
            </div>

            <div className="md:col-span-1">
              <h5 className="text-[10px] font-black uppercase tracking-[0.5em] mb-10 text-primary">Social</h5>
              <ul className="space-y-6 text-[10px] font-black uppercase tracking-[0.2em]">
                <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-px bg-text-soft group-hover:w-4 transition-all group-hover:bg-primary" /> Twitter
                </a></li>
                <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2 group">
                  <span className="w-1.5 h-px bg-text-soft group-hover:w-4 transition-all group-hover:bg-primary" /> GitHub
                </a></li>
              </ul>
            </div>
          </div>

          <div className="pt-16 border-t border-border flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <p className="text-text-soft text-[10px] font-black uppercase tracking-[0.5em]">
                &copy; 2026 ObserOne Security.
              </p>
              <div className="flex gap-8 text-[9px] font-bold uppercase tracking-widest text-text-soft/50">
                <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              </div>
            </div>

            <div className="flex items-center gap-4 px-6 py-3 rounded-full bg-bg-soft border border-border shadow-[5px_5px_0_rgba(0,0,0,0.1)]">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-green-500">Node: Optimal</span>
              <span className="w-px h-4 bg-border" />
              <span className="text-[9px] font-mono text-text-soft">v1.2.0-STABLE</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
