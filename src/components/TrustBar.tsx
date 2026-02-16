"use client";

export default function TrustBar() {
    return (
        <section className="py-12 bg-soft-grey border-y border-midnight/5">
            <div className="max-w-6xl mx-auto px-4">
                <p className="text-[10px] uppercase tracking-[0.3em] text-midnight/40 text-center mb-8">
                    Trusted by Global Visionaries
                </p>
                <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-50 grayscale transition-all duration-700 hover:grayscale-0 hover:opacity-100">
                    {/* Placeholder for Logos - following PRD monochromatic blue navy style */}
                    <div className="text-xl font-bold text-midnight tracking-tighter">LOGISTICS_CO</div>
                    <div className="text-xl font-bold text-midnight tracking-tighter">FINANCE_A</div>
                    <div className="text-xl font-bold text-midnight tracking-tighter">TECH_VANGUARD</div>
                    <div className="text-xl font-bold text-midnight tracking-tighter">ELITE_SYSTEMS</div>
                </div>
            </div>
        </section>
    );
}
