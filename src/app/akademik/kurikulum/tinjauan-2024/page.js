"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { RefreshCw, CheckCircle, ArrowRight } from "lucide-react";

const perubahan = [
    { area: "Mata Kuliah Baru", items: ["DevOps & CI/CD (Semester 5)", "Generative AI (Semester 6)", "Ethical AI & Governance (Pilihan)"] },
    { area: "Konten Diperbarui", items: ["Kecerdasan Buatan — penguatan konten AI Generatif & LLM", "Keamanan Sistem — integrasi Cybersecurity modern", "Pemrograman Web — update ke React/Next.js ecosystem"] },
    { area: "Program MBKM", items: ["Penambahan opsi magang di perusahaan tech unicorn", "Studi independen dengan tema riset dosen", "Pertukaran pelajar antar-prodi dan antar-kampus"] },
    { area: "Kompetensi Lulusan", items: ["Pembaruan CPL mengacu SKKNI 2024", "Penguatan soft skills dan entrepreneurship", "Sertifikasi kompetensi terintegrasi dalam kurikulum"] },
];

export default function TinjauanKurikulumPage() {
    return (
        <SubPageLayout
            title="Kurikulum OBE 2022 (Tinjauan 2024)"
            subtitle="Hasil evaluasi dan penyesuaian kurikulum berdasarkan kebutuhan terkini"
            icon={RefreshCw}
            breadcrumbs={[{ label: "Akademik" }, { label: "Kurikulum" }, { label: "Tinjauan 2024" }]}
        >
            <div className="card mb-8" style={{ borderLeft: "4px solid var(--secondary)" }}>
                <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                    <h2 className="text-xl font-bold" style={{ color: "var(--text-dark)" }}>Tinjauan Kurikulum 2024</h2>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "var(--green-50)", color: "var(--primary)" }}>Berlaku mulai 2024</span>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "var(--text-medium)" }}>
                    Hasil tinjauan dan penyesuaian kurikulum OBE 2022 berdasarkan evaluasi diri, masukan stakeholder,
                    tracer study alumni, dan perkembangan teknologi terkini. Tinjauan ini dilakukan untuk memastikan
                    relevansi kurikulum dengan kebutuhan industri dan perkembangan IPTEK.
                </p>
            </div>

            <div className="card mb-8" style={{ background: "var(--green-50)" }}>
                <h3 className="font-bold mb-2" style={{ color: "var(--primary)" }}>📋 Dasar Tinjauan</h3>
                <div className="grid md:grid-cols-2 gap-2 text-sm" style={{ color: "var(--text-medium)" }}>
                    <p>• Evaluasi diri program studi (EDPS) 2023</p>
                    <p>• Masukan dari Dewan Penasehat Industri</p>
                    <p>• Tracer study alumni angkatan 2019-2021</p>
                    <p>• Perkembangan teknologi (AI, Cloud, IoT)</p>
                    <p>• SKKNI bidang TI terbaru 2024</p>
                    <p>• Benchmark kurikulum PT lain (UI, ITB, ITS)</p>
                </div>
            </div>

            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>Perubahan Utama</h3>
            <div className="space-y-6">
                {perubahan.map((p, i) => (
                    <div key={i} className="card">
                        <h4 className="text-base font-bold mb-4 flex items-center gap-2" style={{ color: "var(--primary)" }}>
                            <ArrowRight className="w-4 h-4" /> {p.area}
                        </h4>
                        <ul className="space-y-2.5">
                            {p.items.map((item, j) => (
                                <li key={j} className="flex items-start gap-3 text-sm" style={{ color: "var(--text-medium)" }}>
                                    <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "var(--secondary)" }} />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <p className="text-xs italic mt-8 text-center" style={{ color: "var(--text-light)" }}>
                * Data bersifat placeholder — akan diperbarui dengan data resmi prodi
            </p>
        </SubPageLayout>
    );
}
