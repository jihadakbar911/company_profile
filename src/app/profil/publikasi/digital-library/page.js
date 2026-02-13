"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { Library, BookOpen, Search, Download, ExternalLink } from "lucide-react";

const koleksi = [
    { kategori: "Skripsi", jumlah: "850+", desc: "Tugas akhir mahasiswa Teknik Informatika" },
    { kategori: "Laporan KP", jumlah: "620+", desc: "Laporan kerja praktek mahasiswa" },
    { kategori: "Laporan Penelitian Dosen", jumlah: "180+", desc: "Penelitian dosen dan kolaborasi" },
    { kategori: "Prosiding Konferensi", jumlah: "95+", desc: "Paper yang dipresentasikan di konferensi" },
];

export default function DigitalLibraryPage() {
    return (
        <SubPageLayout
            title="Digital Library"
            subtitle="Perpustakaan digital koleksi karya ilmiah Teknik Informatika"
            icon={Library}
            breadcrumbs={[{ label: "Profil Jurusan" }, { label: "Publikasi" }, { label: "Digital Library" }]}
        >
            <div className="card mb-8" style={{ borderLeft: "4px solid var(--primary)" }}>
                <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--green-50)", color: "var(--primary)" }}>
                        <Library className="w-7 h-7" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold mb-2" style={{ color: "var(--text-dark)" }}>Tentang Digital Library</h2>
                        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-medium)" }}>
                            Perpustakaan digital UNIBALE menyediakan akses ke koleksi skripsi, tugas akhir, laporan penelitian,
                            dan karya ilmiah mahasiswa dan dosen Teknik Informatika. Seluruh dokumen tersedia dalam format digital
                            yang dapat diakses kapan saja dan di mana saja.
                        </p>
                        <a href="#" className="btn-primary inline-flex items-center gap-2" style={{ padding: "10px 24px", fontSize: "0.875rem" }}>
                            <Search className="w-4 h-4" /> Cari Koleksi
                        </a>
                    </div>
                </div>
            </div>

            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>Koleksi Digital</h3>
            <div className="grid md:grid-cols-2 gap-5">
                {koleksi.map((k, i) => (
                    <div key={i} className="card group hover:shadow-lg transition-shadow">
                        <div className="flex items-center justify-between mb-3">
                            <h4 className="font-bold" style={{ color: "var(--text-dark)" }}>{k.kategori}</h4>
                            <span className="text-2xl font-black" style={{ color: "var(--primary)" }}>{k.jumlah}</span>
                        </div>
                        <p className="text-sm mb-4" style={{ color: "var(--text-medium)" }}>{k.desc}</p>
                        <button className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: "var(--primary)" }}>
                            Lihat Koleksi <ExternalLink className="w-3 h-3" />
                        </button>
                    </div>
                ))}
            </div>

            <div className="card mt-8" style={{ background: "var(--green-50)" }}>
                <h4 className="font-bold mb-2" style={{ color: "var(--primary)" }}>📥 Cara Mengakses</h4>
                <ol className="space-y-2 text-sm" style={{ color: "var(--text-medium)" }}>
                    <li>1. Login menggunakan NIM dan password SIAKAD</li>
                    <li>2. Cari karya ilmiah berdasarkan judul, penulis, atau kata kunci</li>
                    <li>3. Klik dokumen untuk melihat abstrak dan metadata</li>
                    <li>4. Download file PDF (khusus civitas akademika UNIBALE)</li>
                </ol>
            </div>

            <p className="text-xs italic mt-8 text-center" style={{ color: "var(--text-light)" }}>
                * Data bersifat placeholder — akan diperbarui dengan data resmi
            </p>
        </SubPageLayout>
    );
}
