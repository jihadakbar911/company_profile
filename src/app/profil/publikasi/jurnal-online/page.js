"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { BookOpen, ExternalLink, Calendar, User, FileText } from "lucide-react";

const artikelTerbaru = [
    { judul: "Implementasi Deep Learning untuk Deteksi Penyakit Tanaman Padi", penulis: "Dr. Ahmad Fauzi, M.Kom.", tahun: 2025, volume: "Vol. 10 No. 2" },
    { judul: "Analisis Performa Algoritma Sorting pada Dataset Berskala Besar", penulis: "Ir. Bambang Prasetyo, M.Sc.", tahun: 2025, volume: "Vol. 10 No. 1" },
    { judul: "Sistem Rekomendasi Berbasis Collaborative Filtering untuk E-Commerce", penulis: "Siti Nurhaliza, S.T., M.T.", tahun: 2024, volume: "Vol. 9 No. 2" },
    { judul: "Penerapan Metode Agile dalam Pengembangan Aplikasi Mobile Kesehatan", penulis: "Dewi Kartika, S.Kom., M.Kom.", tahun: 2024, volume: "Vol. 9 No. 1" },
];

export default function JurnalOnlinePage() {
    return (
        <SubPageLayout
            title="Jurnal Online Informatika"
            subtitle="Publikasi jurnal ilmiah Program Studi Teknik Informatika"
            icon={BookOpen}
            breadcrumbs={[{ label: "Profil Jurusan" }, { label: "Publikasi" }, { label: "Jurnal Online" }]}
        >
            <div className="card mb-8" style={{ borderLeft: "4px solid var(--primary)" }}>
                <div className="flex items-start gap-4 flex-wrap">
                    <div className="flex-1 min-w-[280px]">
                        <h2 className="text-xl font-bold mb-2" style={{ color: "var(--text-dark)" }}>Jurnal Informatika UNIBALE</h2>
                        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-medium)" }}>
                            Jurnal ilmiah online yang memuat artikel penelitian di bidang informatika, teknologi informasi,
                            dan ilmu komputer. Diterbitkan dua kali setahun (Januari dan Juli) oleh Program Studi Teknik
                            Informatika Universitas Bale Bandung.
                        </p>
                        <div className="flex gap-4 flex-wrap">
                            <span className="px-3 py-1.5 rounded-lg text-xs font-semibold" style={{ background: "var(--green-50)", color: "var(--primary)" }}>
                                ISSN: 2xxx-xxxx
                            </span>
                            <span className="px-3 py-1.5 rounded-lg text-xs font-semibold" style={{ background: "var(--green-50)", color: "var(--primary)" }}>
                                Terakreditasi SINTA 5
                            </span>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <a href="#" className="btn-primary inline-flex items-center gap-2" style={{ padding: "10px 20px", fontSize: "0.875rem" }}>
                            <ExternalLink className="w-4 h-4" /> Kunjungi Jurnal
                        </a>
                        <a href="#" className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all hover:bg-green-50" style={{ color: "var(--primary)", borderColor: "var(--green-200)" }}>
                            <FileText className="w-4 h-4" /> Submit Artikel
                        </a>
                    </div>
                </div>
            </div>

            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>Artikel Terbaru</h3>
            <div className="space-y-4">
                {artikelTerbaru.map((a, i) => (
                    <div key={i} className="card group hover:shadow-lg transition-shadow">
                        <h4 className="font-bold mb-2 group-hover:text-green-700 transition-colors" style={{ color: "var(--text-dark)" }}>
                            {a.judul}
                        </h4>
                        <div className="flex flex-wrap gap-4 text-xs" style={{ color: "var(--text-medium)" }}>
                            <span className="flex items-center gap-1"><User className="w-3 h-3" /> {a.penulis}</span>
                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {a.tahun}</span>
                            <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" /> {a.volume}</span>
                        </div>
                    </div>
                ))}
            </div>

            <p className="text-xs italic mt-8 text-center" style={{ color: "var(--text-light)" }}>
                * Data bersifat placeholder — akan diperbarui dengan data resmi
            </p>
        </SubPageLayout>
    );
}
