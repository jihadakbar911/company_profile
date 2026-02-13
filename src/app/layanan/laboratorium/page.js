"use client";

import SubPageLayout from "@/components/SubPageLayout";
import AnimatedSection from "@/components/AnimatedSection";
import { Monitor, Server, Cpu, Database, Microscope, Wifi } from "lucide-react";

const fasilitas = [
    { icon: Monitor, name: "Lab Pemrograman", desc: "Dilengkapi 40 PC dengan spesifikasi tinggi untuk praktikum pemrograman, basis data, dan pengembangan perangkat lunak." },
    { icon: Server, name: "Lab Jaringan", desc: "Perangkat Cisco dan MikroTik untuk praktikum jaringan komputer, administrasi sistem, dan keamanan jaringan." },
    { icon: Cpu, name: "Lab IoT & Embedded", desc: "Arduino, Raspberry Pi, dan berbagai sensor IoT untuk pengembangan proyek Internet of Things dan embedded systems." },
    { icon: Database, name: "Lab Database", desc: "Server database Oracle dan MySQL untuk praktikum basis data, data warehouse, dan sistem informasi." },
    { icon: Microscope, name: "Lab Riset", desc: "Fasilitas riset AI dan Machine Learning dengan GPU computing untuk proyek dan tugas akhir mahasiswa." },
    { icon: Wifi, name: "Ruang Co-Working", desc: "Area kolaborasi dengan WiFi super cepat, proyektor, dan whiteboard untuk diskusi kelompok dan brainstorming." },
];

const sop = [
    {
        no: 1,
        title: "Peminjaman Ruang Lab",
        desc: "Mahasiswa mengajukan permohonan paling lambat 3 hari sebelum penggunaan melalui formulir online.",
    },
    {
        no: 2,
        title: "Penggunaan Peralatan",
        desc: "Pengguna wajib mengisi log penggunaan alat dan mengembalikan peralatan dalam kondisi baik setelah selesai.",
    },
    {
        no: 3,
        title: "Keamanan Laboratorium",
        desc: "Dilarang membawa makanan dan minuman ke dalam lab. Tas wajib disimpan di loker yang tersedia.",
    },
    {
        no: 4,
        title: "Laporan Kerusakan",
        desc: "Jika menemukan kerusakan pada peralatan, segera laporkan ke laboran atau teknisi melalui sistem ticketing.",
    },
    {
        no: 5,
        title: "Jam Operasional",
        desc: "Lab buka Senin - Jumat pukul 08:00 - 21:00 WIB dan Sabtu pukul 08:00 - 15:00 WIB.",
    },
];

export default function LaboratoriumPage() {
    return (
        <SubPageLayout
            title="Laboratorium (SOP)"
            subtitle="Fasilitas laboratorium modern dan standar operasional prosedur penggunaannya"
            icon={Monitor}
            breadcrumbs={[
                { label: "Layanan", href: "/layanan/administrasi" },
                { label: "Laboratorium (SOP)" },
            ]}
        >
            {/* Daftar Fasilitas */}
            <AnimatedSection className="mb-12">
                <span
                    className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
                    style={{ background: "var(--green-50)", color: "var(--primary)" }}
                >
                    Fasilitas Laboratorium
                </span>
                <h2 className="section-title mb-4">
                    Fasilitas <span className="gradient-text">Berstandar Tinggi</span>
                </h2>
                <p className="section-subtitle mb-10">
                    Dilengkapi dengan fasilitas modern untuk menunjang proses pembelajaran dan riset.
                </p>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
                {fasilitas.map((f, i) => (
                    <AnimatedSection key={i} delay={i * 0.08} animation="slideUp">
                        <div className="card group h-full">
                            <div className="flex items-start gap-4">
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                                    style={{ background: "var(--green-50)", color: "var(--primary)" }}
                                >
                                    <f.icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold mb-2" style={{ color: "var(--text-dark)" }}>
                                        {f.name}
                                    </h3>
                                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-medium)" }}>
                                        {f.desc}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                ))}
            </div>

            {/* SOP Section */}
            <AnimatedSection>
                <span
                    className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
                    style={{ background: "var(--green-50)", color: "var(--primary)" }}
                >
                    Standar Operasional Prosedur
                </span>
                <h2 className="section-title mb-4">
                    SOP <span className="gradient-text">Penggunaan Lab</span>
                </h2>
                <p className="section-subtitle mb-10">
                    Aturan dan tata cara penggunaan fasilitas laboratorium Program Studi Teknik Informatika.
                </p>
            </AnimatedSection>

            <div className="space-y-4">
                {sop.map((item, i) => (
                    <AnimatedSection key={i} delay={i * 0.08}>
                        <div className="card group">
                            <div className="flex items-start gap-4">
                                <div
                                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-white font-bold text-sm"
                                    style={{ background: "var(--primary)" }}
                                >
                                    {item.no}
                                </div>
                                <div>
                                    <h3 className="text-base font-bold mb-1" style={{ color: "var(--text-dark)" }}>
                                        {item.title}
                                    </h3>
                                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-medium)" }}>
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                ))}
            </div>

            <p className="mt-8 text-xs italic text-center" style={{ color: "var(--text-light)" }}>
                * Konten bersifat placeholder — akan diperbarui dengan data resmi prodi
            </p>
        </SubPageLayout>
    );
}
