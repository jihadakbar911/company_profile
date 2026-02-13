"use client";

import SubPageLayout from "@/components/SubPageLayout";
import AnimatedSection from "@/components/AnimatedSection";
import { Eye, Target } from "lucide-react";

export default function VisiMisiPage() {
    return (
        <SubPageLayout
            title="Visi, Misi, Tujuan dan Sasaran"
            subtitle="Arah dan tujuan Program Studi Teknik Informatika UNIBALE"
            icon={Eye}
            breadcrumbs={[
                { label: "Profil Jurusan", href: "/profil/kelompok-keahlian" },
                { label: "Visi, Misi, Tujuan dan Sasaran" },
            ]}
        >
            <div className="grid lg:grid-cols-2 gap-8 mb-12">
                {/* Visi */}
                <AnimatedSection delay={0.1}>
                    <div className="card h-full" style={{ borderLeft: "4px solid var(--primary)" }}>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-14 h-14 rounded-2xl gradient-green flex items-center justify-center shadow-lg shadow-green-700/20">
                                <Eye className="w-7 h-7 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold" style={{ color: "var(--primary)" }}>Visi</h3>
                        </div>
                        <p className="text-base leading-relaxed" style={{ color: "var(--text-medium)" }}>
                            Menjadi program studi unggulan di bidang teknologi informasi yang menghasilkan
                            lulusan kompeten, inovatif, dan berkarakter, serta mampu bersaing di tingkat
                            nasional dan internasional pada tahun 2030.
                        </p>
                        <p className="mt-4 text-xs italic" style={{ color: "var(--text-light)" }}>
                            * Placeholder — akan diperbarui dengan visi resmi prodi
                        </p>
                    </div>
                </AnimatedSection>

                {/* Misi */}
                <AnimatedSection delay={0.2}>
                    <div className="card h-full" style={{ borderLeft: "4px solid var(--secondary)" }}>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg shadow-green-700/20" style={{ background: "var(--secondary)" }}>
                                <Target className="w-7 h-7 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold" style={{ color: "var(--primary)" }}>Misi</h3>
                        </div>
                        <ul className="space-y-4">
                            {[
                                "Menyelenggarakan pendidikan berkualitas di bidang teknik informatika.",
                                "Melaksanakan penelitian dan pengembangan di bidang teknologi informasi.",
                                "Membangun kerjasama dengan industri dan institusi dalam dan luar negeri.",
                                "Menghasilkan lulusan yang memiliki kompetensi dan etika profesional.",
                                "Mendorong inovasi dan kewirausahaan di bidang teknologi.",
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <div
                                        className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5 flex-shrink-0"
                                        style={{ background: "var(--secondary)" }}
                                    >
                                        {i + 1}
                                    </div>
                                    <span className="text-sm leading-relaxed" style={{ color: "var(--text-medium)" }}>
                                        {item}
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <p className="mt-4 text-xs italic" style={{ color: "var(--text-light)" }}>
                            * Placeholder — akan diperbarui dengan misi resmi prodi
                        </p>
                    </div>
                </AnimatedSection>
            </div>

            {/* Tujuan */}
            <AnimatedSection delay={0.3}>
                <div className="card mb-8" style={{ borderLeft: "4px solid var(--accent)" }}>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg" style={{ background: "var(--accent)" }}>
                            <Target className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold" style={{ color: "var(--primary)" }}>Tujuan</h3>
                    </div>
                    <ul className="space-y-4">
                        {[
                            "Menghasilkan lulusan yang memiliki kompetensi di bidang teknik informatika dan mampu bersaing di dunia kerja.",
                            "Menghasilkan karya penelitian dan pengabdian masyarakat yang bermanfaat bagi perkembangan ilmu pengetahuan dan teknologi.",
                            "Membangun jejaring kerjasama dengan berbagai pihak di tingkat nasional dan internasional.",
                            "Menyelenggarakan tata kelola program studi yang baik, transparan, dan akuntabel.",
                        ].map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <div
                                    className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5 flex-shrink-0"
                                    style={{ background: "var(--accent)" }}
                                >
                                    {i + 1}
                                </div>
                                <span className="text-sm leading-relaxed" style={{ color: "var(--text-medium)" }}>
                                    {item}
                                </span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-4 text-xs italic" style={{ color: "var(--text-light)" }}>
                        * Placeholder — akan diperbarui dengan tujuan resmi prodi
                    </p>
                </div>
            </AnimatedSection>

            {/* Sasaran */}
            <AnimatedSection delay={0.4}>
                <div className="card" style={{ borderLeft: "4px solid var(--primary)" }}>
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-14 h-14 rounded-2xl gradient-green flex items-center justify-center shadow-lg shadow-green-700/20">
                            <Eye className="w-7 h-7 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold" style={{ color: "var(--primary)" }}>Sasaran</h3>
                    </div>
                    <ul className="space-y-4">
                        {[
                            "IPK rata-rata lulusan minimal 3,00 dan masa studi rata-rata 4 tahun.",
                            "Minimal 80% lulusan terserap di dunia kerja dalam 6 bulan setelah lulus.",
                            "Minimal 3 publikasi ilmiah dosen per tahun pada jurnal terakreditasi.",
                            "Minimal 2 kegiatan kerjasama baru dengan industri atau institusi per tahun.",
                            "Peningkatan akreditasi program studi menjadi akreditasi unggul.",
                        ].map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                                <div
                                    className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold mt-0.5 flex-shrink-0"
                                    style={{ background: "var(--primary)" }}
                                >
                                    {i + 1}
                                </div>
                                <span className="text-sm leading-relaxed" style={{ color: "var(--text-medium)" }}>
                                    {item}
                                </span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-4 text-xs italic" style={{ color: "var(--text-light)" }}>
                        * Placeholder — akan diperbarui dengan sasaran resmi prodi
                    </p>
                </div>
            </AnimatedSection>
        </SubPageLayout>
    );
}
