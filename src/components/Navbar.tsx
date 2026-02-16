"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-midnight/90 backdrop-blur-md py-4 border-b border-white/5" : "bg-transparent py-8"
            }`}>
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
                <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="relative w-8 h-8 transition-transform duration-500 group-hover:rotate-[360deg]">
                        <Image
                            src="/logo-white.png"
                            alt="Lugal Blue Logo"
                            fill
                            className="object-contain"
                        />
                    </div>
                    <span className="text-white text-sm uppercase tracking-[0.4em] font-light opacity-80 group-hover:opacity-100 transition-opacity">
                        PT. LUGALBLUE
                    </span>
                </div>

                <div className="hidden md:flex items-center gap-12">
                    {["Services", "Portfolio", "Consultation"].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className="text-[10px] uppercase tracking-[0.3em] text-white/60 hover:text-white transition-colors duration-300"
                        >
                            {item}
                        </a>
                    ))}
                    <button className="px-6 py-2 border border-white/20 text-[10px] uppercase tracking-[0.3em] text-white hover:bg-white hover:text-midnight transition-all duration-500">
                        Inquiry
                    </button>
                </div>
            </div>
        </nav>
    );
}
