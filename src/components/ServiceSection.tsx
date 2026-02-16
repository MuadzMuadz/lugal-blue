"use client";

export default function ServiceSection() {
    const services = [
        {
            title: "Elite Frontend Mastery",
            description: "Membangun antarmuka yang tidak hanya indah, tapi memiliki presisi teknis dan performa ekstrem yang mendefinisikan standar industri.",
            benefit: "Digital elegance, perfected."
        },
        {
            title: "Architectural Authority",
            description: "Infrastruktur web yang aman, skalabel, dan tangguh. Memastikan kedaulatan digital Anda tetap kokoh di bawah tekanan pasar global.",
            benefit: "Invisible power, felt."
        },
        {
            title: "High-Ticket Conversion",
            description: "Arsitektur perjalanan pengguna (UX) yang dirancang khusus untuk memandu pengambil keputusan B2B menuju konversi bernilai tinggi.",
            benefit: "Strategic ROI, proven."
        }
    ];

    return (
        <section className="py-32 bg-white text-midnight">
            <div className="max-w-6xl mx-auto px-4">
                <div className="mb-20">
                    <h2 className="text-4xl md:text-5xl mb-4 tracking-tight">Modular Solutions.</h2>
                    <div className="w-12 h-[1px] bg-midnight opacity-20" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {services.map((service, index) => (
                        <div key={index} className="p-8 border border-midnight/5 hover:border-midnight/20 transition-colors duration-500 group">
                            <div className="text-[10px] text-midnight/40 mb-8 font-mono">0{index + 1}</div>
                            <h3 className="text-2xl mb-4 group-hover:translate-x-2 transition-transform duration-500">{service.title}</h3>
                            <p className="text-midnight/60 font-light mb-8 leading-relaxed">
                                {service.description}
                            </p>
                            <div className="text-[10px] uppercase tracking-widest text-midnight font-bold">
                                {service.benefit}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
