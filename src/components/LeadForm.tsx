"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function LeadForm() {
    const [focused, setFocused] = useState<string | null>(null);

    const fields = [
        { id: "name", label: "Full Name", type: "text" },
        { id: "company", label: "Company Name", type: "text" },
        { id: "email", label: "Email Address", type: "email" },
        { id: "scope", label: "Project Scope", type: "text" },
    ];

    return (
        <section className="py-32 px-4 bg-soft-grey">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl mb-6">Initiate Consultation.</h2>
                    <p className="text-midnight/60 font-light max-w-lg mx-auto">
                        Hanya untuk mitra yang mencari level penguasaan teknis yang melampaui standar industri.
                    </p>
                </div>

                <form className="space-y-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
                        {fields.map((field) => (
                            <div key={field.id} className="relative">
                                <label
                                    htmlFor={field.id}
                                    className={`absolute left-0 -top-6 text-[10px] uppercase tracking-widest transition-opacity duration-300 ${focused === field.id ? "opacity-100" : "opacity-40"
                                        }`}
                                >
                                    {field.label}
                                </label>
                                <input
                                    id={field.id}
                                    type={field.type}
                                    onFocus={() => setFocused(field.id)}
                                    onBlur={() => setFocused(null)}
                                    className="w-full bg-transparent border-b border-midnight/10 py-2 focus:outline-none focus:border-midnight transition-colors duration-500"
                                    placeholder={focused === field.id ? "" : field.label}
                                />
                            </div>
                        ))}
                    </div>

                    <div className="pt-12 flex justify-center">
                        <button className="group relative px-12 py-4 bg-midnight text-white overflow-hidden transition-all duration-500 hover:px-16">
                            <span className="relative z-10 flex items-center gap-4 text-sm uppercase tracking-widest">
                                Request Briefing <ArrowRight size={16} className="transition-transform group-hover:translate-x-2" />
                            </span>
                            <div className="absolute inset-0 bg-blue-800 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}
