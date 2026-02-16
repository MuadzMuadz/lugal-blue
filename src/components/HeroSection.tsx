"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";

export default function HeroSection() {
    const tildeRef = useRef(null);

    useEffect(() => {
        gsap.to(tildeRef.current, {
            y: -15,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut",
        });
    }, []);

    return (
        <section className="relative h-screen flex flex-col items-center justify-center bg-midnight text-white overflow-hidden">
            <div className="z-10 text-center px-4 max-w-4xl flex flex-col items-center">
                <div className="mb-12 opacity-90 hover:opacity-100 transition-opacity duration-700">
                    <Image
                        src="/logo-white.png"
                        alt="Lugal Blue Logo"
                        width={120}
                        height={120}
                        className="object-contain"
                    />
                </div>
                <h1 className="text-6xl md:text-8xl mb-6 tracking-tight leading-tight">
                    Digital <span className="italic">Authority.</span>
                </h1>
                <p className="text-xl md:text-2xl text-soft-grey/80 font-light tracking-wide max-w-2xl mx-auto mb-12">
                    Membangun kedaulatan digital melalui penguasaan pengembangan web yang mendalam, dibalut dalam keanggunan yang fungsional.
                </p>

                <div className="flex flex-col items-center mt-20 select-none">
                    <span
                        ref={tildeRef}
                        className="text-4xl font-serif text-white/50 mb-4 cursor-pointer hover:text-white transition-colors duration-500"
                        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                    >
                        ~
                    </span>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-white/40 animate-pulse">
                        Scroll to Explore
                    </p>
                </div>
            </div>

            {/* Subtle Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-900 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-slate-900 rounded-full blur-[120px]" />
            </div>
        </section>
    );
}
