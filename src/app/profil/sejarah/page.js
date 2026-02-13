"use client";

import SubPageLayout from "@/components/SubPageLayout";
import AnimatedSection from "@/components/AnimatedSection";
import {
    GraduationCap,
    Award,
    Code,
    Database,
    Globe,
    Cpu,
    Users,
    ChevronRight,
} from "lucide-react";

const keunggulan = [
    {
        icon: Code,
        title: "Kurikulum Modern",
        desc: "Kurikulum berbasis industri yang selalu diperbarui mengikuti perkembangan teknologi terkini.",
    },
    {
        icon: Database,
        title: "Lab Berstandar Tinggi",
        desc: "Fasilitas laboratorium komputer dengan perangkat modern dan software berlisensi.",
    },
    {
        icon: Globe,
        title: "Kerjasama Industri",
        desc: "Mitra kerja sama dengan perusahaan teknologi untuk magang dan penempatan kerja.",
    },
    {
        icon: Cpu,
        title: "Riset & Inovasi",
        desc: "Mendorong riset dan pengembangan di bidang AI, IoT, dan teknologi terdepan lainnya.",
    },
    {
        icon: Users,
        title: "Komunitas Aktif",
        desc: "HMIF dan berbagai komunitas mahasiswa yang aktif dalam kegiatan akademik dan non-akademik.",
    },
    {
        icon: Award,
        title: "Prestasi Gemilang",
        desc: "Mahasiswa berprestasi di kompetisi nasional dan internasional di bidang teknologi.",
    },
];

export default function SejarahPage() {
    return (
        <SubPageLayout
            title="Sejarah & Tentang Prodi"
            subtitle="Mengenal lebih dekat Program Studi Teknik Informatika UNIBALE"
            icon={GraduationCap}
            breadcrumbs={[
                { label: "Profil Jurusan", href: "/profil/kelompok-keahlian" },
                { label: "Sejarah" },
            ]}
        >
            {/* Tentang Section */}
            <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
                <div>
                    <AnimatedSection>
                        <span
                            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
                            style={{ background: "var(--green-50)", color: "var(--primary)" }}
                        >
                            Tentang Kami
                        </span>
                    </AnimatedSection>
                    <AnimatedSection delay={0.1}>
                        <h2 className="section-title">
                            Membangun Generasi{" "}
                            <span className="gradient-text">Digital Masa Depan</span>
                        </h2>
                    </AnimatedSection>
                    <AnimatedSection delay={0.2}>
                        <p className="section-subtitle mb-6">
                            Program Studi Teknik Informatika Universitas Bale Bandung berdedikasi
                            untuk menghasilkan lulusan yang tidak hanya menguasai teknologi tetapi
                            juga memiliki integritas dan kemampuan berpikir inovatif.
                        </p>
                    </AnimatedSection>
                    <AnimatedSection delay={0.3}>
                        <p className="text-base leading-relaxed mb-8" style={{ color: "var(--text-medium)" }}>
                            Dengan kurikulum yang terus diperbarui, dosen-dosen berpengalaman, dan
                            fasilitas laboratorium berstandar tinggi, kami mempersiapkan mahasiswa
                            untuk menjadi profesional IT yang siap menghadapi tantangan global.
                        </p>
                    </AnimatedSection>
                </div>

                <AnimatedSection animation="fadeRight" delay={0.2}>
                    <div className="relative">
                        <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-green-900/10 border border-green-100">
                            <div className="w-full h-full gradient-green flex items-center justify-center">
                                <div className="text-center text-white">
                                    <GraduationCap className="w-16 h-16 mx-auto mb-4 opacity-80" />
                                    <p className="text-lg font-semibold opacity-90">Foto Kampus</p>
                                    <p className="text-sm opacity-60">Placeholder</p>
                                </div>
                            </div>
                        </div>
                        <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl shadow-green-900/10 border border-green-50">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl gradient-green flex items-center justify-center">
                                    <Award className="w-6 h-6 text-white" />
                                </div>
                                <div>
                                    <div className="text-2xl font-black" style={{ color: "var(--primary)" }}>B</div>
                                    <div className="text-xs font-medium" style={{ color: "var(--text-medium)" }}>Akreditasi BAN-PT</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>
            </div>

            {/* Keunggulan Section */}
            <div className="mt-12">
                <AnimatedSection className="text-center mb-16">
                    <span
                        className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
                        style={{ background: "var(--green-50)", color: "var(--primary)" }}
                    >
                        Mengapa Kami
                    </span>
                    <h2 className="section-title text-center mx-auto">
                        Keunggulan <span className="gradient-text">Prodi Kami</span>
                    </h2>
                    <p className="section-subtitle mx-auto text-center mt-4">
                        Beberapa alasan mengapa Teknik Informatika UNIBALE adalah pilihan terbaik untuk masa depan Anda.
                    </p>
                </AnimatedSection>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {keunggulan.map((item, i) => (
                        <AnimatedSection key={i} delay={i * 0.1} animation="scaleUp">
                            <div className="card h-full group">
                                <div
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                                    style={{ background: "var(--green-50)", color: "var(--primary)" }}
                                >
                                    <item.icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-lg font-bold mb-3" style={{ color: "var(--text-dark)" }}>
                                    {item.title}
                                </h3>
                                <p className="text-sm leading-relaxed" style={{ color: "var(--text-medium)" }}>
                                    {item.desc}
                                </p>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>

            <p className="mt-8 text-xs italic text-center" style={{ color: "var(--text-light)" }}>
                * Konten bersifat placeholder — akan diperbarui dengan data resmi prodi
            </p>
        </SubPageLayout>
    );
}
