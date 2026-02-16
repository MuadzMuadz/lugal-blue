"use client";

export default function PortfolioSection() {
    const projects = [
        {
            title: "Strategic Digital Pivot",
            client: "Global Logistics Corp",
            year: "2025",
            image: "/portfolio-1.jpg", // Placeholder if image fails, but I'll try to put something
        },
        {
            title: "Secure Infrastructure Layer",
            client: "Alpha FinTech",
            year: "2026",
            image: "/portfolio-2.jpg",
        },
    ];

    return (
        <section className="py-32 px-4 bg-white text-midnight">
            <div className="max-w-6xl mx-auto">
                <div className="mb-24">
                    <h2 className="text-4xl md:text-5xl mb-4 tracking-tight">Proof of Mastery.</h2>
                    <div className="w-12 h-[1px] bg-midnight opacity-20" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
                    {projects.map((project, index) => (
                        <div key={index} className="group cursor-crosshair">
                            <div className="museum-frame mb-8 overflow-hidden">
                                <div className="aspect-[4/3] bg-soft-grey relative overflow-hidden">
                                    {/* Decorative element while image loads */}
                                    <div className="absolute inset-0 flex items-center justify-center opacity-10">
                                        <span className="text-8xl font-serif">~</span>
                                    </div>
                                </div>
                                <div className="museum-annotation">
                                    Ref No. 00{index + 1} / {project.year}
                                </div>
                            </div>

                            <div className="flex justify-between items-baseline">
                                <div>
                                    <h3 className="text-2xl mb-1">{project.title}</h3>
                                    <p className="text-sm uppercase tracking-widest text-midnight/60">{project.client}</p>
                                </div>
                                <div className="text-[10px] tabular-nums text-midnight/40 italic">
                                    Museum Edition 1/1
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
