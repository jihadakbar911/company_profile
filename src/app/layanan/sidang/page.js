"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { Scale, Calendar, CheckCircle, Users } from "lucide-react";

const jenisSidang = [
    {
        nama: "Sidang Kerja Praktek",
        syarat: ["Laporan KP telah disetujui pembimbing", "Surat keterangan selesai KP dari instansi", "Logbook kegiatan KP", "KRS semester berjalan"],
        jadwal: "Setiap bulan, minggu ke-3",
        penguji: "2 dosen penguji",
    },
    {
        nama: "Sidang Seminar Proposal",
        syarat: ["Proposal TA disetujui pembimbing", "Minimal 100 SKS lulus", "Bukti bebas tanggungan perpustakaan", "KRS semester berjalan"],
        jadwal: "Setiap bulan, minggu ke-2 dan ke-4",
        penguji: "2 dosen penguji + 1 pembimbing",
    },
    {
        nama: "Sidang Tugas Akhir (Skripsi)",
        syarat: ["Naskah skripsi disetujui pembimbing", "Minimal 130 SKS lulus", "Sertifikat TOEFL (min. 450)", "Bukti upload jurnal / artikel", "Bukti bebas tanggungan"],
        jadwal: "Setiap bulan, minggu ke-1 dan ke-3",
        penguji: "3 dosen penguji + 1 pembimbing",
    },
];

export default function SidangPage() {
    return (
        <SubPageLayout
            title="Sidang"
            subtitle="Informasi jadwal dan persyaratan sidang akademik"
            icon={Scale}
            breadcrumbs={[{ label: "Layanan" }, { label: "Sidang" }]}
        >
            <div className="space-y-8">
                {jenisSidang.map((s, i) => (
                    <div key={i} className="card" style={{ borderLeft: `4px solid ${i === 0 ? "var(--green-300)" : i === 1 ? "var(--secondary)" : "var(--primary)"}` }}>
                        <h3 className="text-xl font-bold mb-4" style={{ color: "var(--text-dark)" }}>{s.nama}</h3>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="md:col-span-2">
                                <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: "var(--primary)" }}>Persyaratan</p>
                                <ul className="space-y-2">
                                    {s.syarat.map((sy, j) => (
                                        <li key={j} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-medium)" }}>
                                            <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: "var(--secondary)" }} /> {sy}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="space-y-4">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: "var(--primary)" }}>Jadwal</p>
                                    <p className="text-sm flex items-center gap-1.5" style={{ color: "var(--text-medium)" }}>
                                        <Calendar className="w-3.5 h-3.5" /> {s.jadwal}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: "var(--primary)" }}>Penguji</p>
                                    <p className="text-sm flex items-center gap-1.5" style={{ color: "var(--text-medium)" }}>
                                        <Users className="w-3.5 h-3.5" /> {s.penguji}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <p className="text-xs italic mt-8 text-center" style={{ color: "var(--text-light)" }}>* Data bersifat placeholder — akan diperbarui dengan data resmi</p>
        </SubPageLayout>
    );
}
