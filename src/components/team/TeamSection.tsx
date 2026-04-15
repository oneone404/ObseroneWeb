import Image from "next/image";

interface Member {
    name: string;
    role: string;
    image: string;
    span?: string;
    pos?: string;
}

const TEAM: Member[] = [
    {
        name: "Anh Khoa",
        role: "CEO & System Architect",
        image: "https://i.postimg.cc/zvfGgsqZ/IMG-20260205-101213.jpg",
        span: "md:col-span-2 md:row-span-2",
        pos: "50% 20%",
    },
    {
        name: "Van Thien",
        role: "Lead Product Designer",
        image: "https://i.postimg.cc/T32j7wQp/Gemini-Generated-Image-muz85mmuz85mmuz8.png",
        span: "md:col-span-2",
        pos: "50% 5%",
    },
    {
        name: "Duy Khoa",
        role: "Core Engine",
        image: "https://i.postimg.cc/t41J4Ggb/IMG-20260205-104735.jpg",
        pos: "50% 15%",
    },
    {
        name: "Huu The",
        role: "Security R&D",
        image: "https://i.postimg.cc/TYJRfs3k/IMG-20260205-145038.jpg",
        pos: "50% 15%",
    },
    {
        name: "Duy Hung",
        role: "Cloud Infrastructure",
        image: "https://i.postimg.cc/L8sMR67T/IMG-20260205-145141.jpg",
        span: "md:col-span-2",
        pos: "50% 15%",
    },
];

export default function TeamSection() {
    return (
        <section id="team" className="py-40 px-6 max-w-7xl mx-auto relative overflow-hidden">
            {/* Background Tech Grid */}
            <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
                style={{ backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)', backgroundSize: '100px 100px' }} />

            <div className="absolute left-0 top-1/4 w-1 h-64 bg-primary/20" />

            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end mb-40 gap-16">
                <div className="relative">
                    <div className="absolute -left-12 top-0 text-[10px] font-mono opacity-20 vertical-text tracking-[1em] h-full flex items-center justify-center uppercase">0x0F2E // ARCHITECTS</div>
                    <h2 className="text-primary text-[10px] font-black uppercase tracking-[0.8em] mb-10">PERSONNEL DB</h2>
                    <h3 className="text-7xl md:text-[11rem] font-black tracking-[-0.06em] uppercase leading-[0.8] mb-4">
                        The Core <br />
                        <span className="text-transparent" style={{ WebkitTextStroke: '2px var(--text)' }}>Visionaries</span>
                        <span className="inline-block bg-primary text-black px-6 py-2 ml-6 shadow-[15px_15px_0_var(--text)] text-4xl md:text-6xl align-middle italic">SYST. ARCH</span>
                    </h3>
                </div>
                <div className="max-w-xs space-y-6">
                    <div className="w-12 h-1 bg-primary" />
                    <p className="text-text-soft font-black text-xl italic leading-relaxed uppercase tracking-tighter">
                        Distributed intelligence built by the world's most <span className="text-text underline decoration-primary decoration-4 underline-offset-8">vicious</span> architects.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[380px] gap-10">
                {TEAM.map((member, i) => (
                    <div key={i} className={`group relative overflow-hidden bg-bg border-4 border-text ${member.span || ""} shadow-[20px_20px_0_rgba(255,255,255,0.05)] hover:-translate-x-2 hover:-translate-y-2 hover:shadow-[30px_30px_0_var(--primary)] transition-all duration-700`}>
                        {/* Member Image with Mask */}
                        <Image
                            src={member.image}
                            alt={member.name}
                            fill
                            className="object-cover transition-all duration-1000 group-hover:scale-110 contrast-110"
                            style={{ objectPosition: member.pos }}
                        />

                        {/* Scanline Effect on Hover */}
                        <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none overflow-hidden">
                            <div className="absolute inset-x-0 h-1 bg-primary shadow-[0_0_20px_var(--primary)] animate-[scanline_2s_linear_infinite]" />
                        </div>

                        {/* Subtle Background Gradient Overlay for Text Readability */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />

                        <div className="absolute inset-x-0 bottom-0 p-10 z-10">
                            <div className="relative">
                                {/* Technical Metadata Label */}
                                <div className="absolute -top-12 left-0 text-[8px] font-mono bg-primary text-black px-2 py-0.5 font-bold uppercase tracking-widest translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                                    LVL. 5 ACCESS GRANTED
                                </div>

                                <h4 className="text-4xl font-black tracking-tighter uppercase leading-none group-hover:text-primary transition-colors">{member.name}</h4>
                                <div className="mt-4 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-6 h-[4px] bg-primary group-hover:w-12 transition-all" />
                                        <p className="text-text text-[10px] font-black uppercase tracking-[0.4em]">{member.role}</p>
                                    </div>
                                    <span className="text-[10px] font-mono opacity-20 group-hover:opacity-100 transition-opacity">00{i + 1} // VERIFIED</span>
                                </div>
                            </div>
                        </div>

                        {/* Corner Deco */}
                        <div className="absolute top-6 left-6 w-4 h-4 border-t-2 border-l-2 border-primary/20 group-hover:border-primary transition-colors" />
                        <div className="absolute top-6 right-6 w-4 h-4 border-t-2 border-r-2 border-primary/20 group-hover:border-primary transition-colors" />
                    </div>
                ))}
            </div>
        </section>
    );
}
