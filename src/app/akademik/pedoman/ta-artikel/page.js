"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { Newspaper, CheckCircle, Download, FileText, AlertCircle } from "lucide-react";

const persyaratan = [
    "Telah lulus Seminar Proposal",
    "Mendapatkan persetujuan dosen pembimbing untuk menulis dalam format artikel ilmiah",
    "Telah melaksanakan penelitian dan memiliki data/hasil",
    "Artikel ditargetkan untuk dipublikasikan di jurnal minimal SINTA 5 atau prosiding konferensi nasional",
];

const formatArtikel = [
    { bagian: "Judul", desc: "Singkat, jelas, maksimal 15 kata, mencerminkan isi penelitian" },
    { bagian: "Abstrak", desc: "150–250 kata, memuat latar belakang, metode, hasil, dan kesimpulan" },
    { bagian: "Kata Kunci", desc: "3–5 kata kunci yang relevan dengan topik penelitian" },
    { bagian: "Pendahuluan", desc: "Latar belakang, rumusan masalah, tujuan, kontribusi penelitian" },
    { bagian: "Metode Penelitian", desc: "Deskripsi metode, data, dan tahapan penelitian" },
    { bagian: "Hasil dan Pembahasan", desc: "Penyajian data, analisis, perbandingan dengan penelitian sebelumnya" },
    { bagian: "Kesimpulan", desc: "Ringkasan temuan dan saran untuk penelitian selanjutnya" },
    { bagian: "Daftar Pustaka", desc: "Minimal 15 referensi, 70% dari jurnal terindeks 5 tahun terakhir" },
];

const prosedur = [
    "Mengajukan permohonan TA format artikel ilmiah ke Kaprodi",
    "Menyusun draft artikel di bawah bimbingan dosen pembimbing",
    "Submit artikel ke jurnal target atau konferensi",
    "Melakukan revisi berdasarkan masukan reviewer jurnal",
    "Mendapatkan Letter of Acceptance (LoA) dari jurnal/konferensi",
    "Mendaftar sidang skripsi / tugas akhir",
    "Presentasi hasil penelitian di hadapan tim penguji",
    "Revisi final dan pengumpulan dokumen akhir",
];

export default function PedomanTAArtikelPage() {
    return (
        <SubPageLayout
            title="Petunjuk Teknis TA (Artikel Ilmiah)"
            subtitle="Panduan penyusunan tugas akhir dalam format artikel ilmiah"
            icon={Newspaper}
            breadcrumbs={[
                { label: "Akademik" },
                { label: "Pedoman", href: "/akademik/pedoman" },
                { label: "TA Artikel Ilmiah" },
            ]}
        >
            {/* Intro Card */}
            <div className="card mb-8" style={{ borderLeft: "4px solid var(--primary)" }}>
                <div className="flex items-start gap-4">
                    <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                        style={{ background: "var(--green-50)", color: "var(--primary)" }}
                    >
                        <Newspaper className="w-7 h-7" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold mb-2" style={{ color: "var(--text-dark)" }}>
                            Tugas Akhir Format Artikel Ilmiah
                        </h2>
                        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-medium)" }}>
                            Format Artikel Ilmiah merupakan salah satu opsi penulisan tugas akhir di mana mahasiswa
                            menyusun hasil penelitiannya dalam bentuk artikel yang akan dipublikasikan di jurnal
                            ilmiah atau prosiding konferensi. Format ini dirancang untuk melatih mahasiswa dalam
                            publikasi ilmiah sesungguhnya.
                        </p>
                        <div className="flex gap-3 flex-wrap">
                            <a
                                href="#"
                                className="btn-primary inline-flex items-center gap-2"
                                style={{ padding: "10px 24px", fontSize: "0.875rem" }}
                            >
                                <Download className="w-4 h-4" /> Unduh Juknis TA Artikel
                            </a>
                            <a
                                href="#"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all hover:bg-green-50"
                                style={{ color: "var(--primary)", borderColor: "var(--green-200)" }}
                            >
                                <FileText className="w-4 h-4" /> Template Artikel
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Persyaratan */}
            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>
                Persyaratan
            </h3>
            <div className="card mb-8">
                <ul className="space-y-3">
                    {persyaratan.map((p, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--text-medium)" }}>
                            <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "var(--primary)" }} />
                            {p}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Format Artikel */}
            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>
                Format Penulisan Artikel
            </h3>
            <div className="card mb-10">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr style={{ borderBottom: "2px solid var(--green-100)" }}>
                                <th className="text-left py-3 px-4 font-semibold" style={{ color: "var(--text-dark)" }}>Bagian</th>
                                <th className="text-left py-3 px-4 font-semibold" style={{ color: "var(--text-dark)" }}>Deskripsi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {formatArtikel.map((f, i) => (
                                <tr key={i} style={{ borderBottom: "1px solid rgba(0,0,0,0.04)" }}>
                                    <td className="py-3 px-4 font-semibold" style={{ color: "var(--primary)" }}>{f.bagian}</td>
                                    <td className="py-3 px-4" style={{ color: "var(--text-medium)" }}>{f.desc}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Prosedur */}
            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>
                Prosedur Pelaksanaan
            </h3>
            <div className="card">
                <div className="space-y-3">
                    {prosedur.map((p, i) => (
                        <div key={i} className="flex items-start gap-3">
                            <div
                                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                                style={{ background: "linear-gradient(135deg, #1B5E20, #2E7D32)" }}
                            >
                                {i + 1}
                            </div>
                            <p className="text-sm pt-1" style={{ color: "var(--text-medium)" }}>{p}</p>
                        </div>
                    ))}
                </div>
            </div>

            <p className="text-xs italic mt-8 text-center" style={{ color: "var(--text-light)" }}>
                * Konten bersifat placeholder — akan diperbarui dengan data resmi
            </p>
        </SubPageLayout>
    );
}
