"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { BookOpen, CheckCircle, Download, FileText } from "lucide-react";

const persyaratan = [
    "Telah lulus Seminar Proposal",
    "Telah menempuh minimal 130 SKS",
    "IPK minimal 2.75",
    "Mendapatkan persetujuan topik dari dosen pembimbing",
    "Tidak sedang menjalani sanksi akademik",
    "Telah memenuhi persyaratan administrasi (bebas tanggungan perpustakaan, laboratorium, dll.)",
];

const sistematika = [
    {
        bab: "BAB I",
        judul: "Pendahuluan",
        isi: ["Latar Belakang Masalah", "Rumusan Masalah", "Tujuan Penelitian", "Manfaat Penelitian", "Batasan Masalah", "Sistematika Penulisan"],
    },
    {
        bab: "BAB II",
        judul: "Tinjauan Pustaka",
        isi: ["Landasan Teori", "Penelitian Terkait", "Kerangka Pemikiran"],
    },
    {
        bab: "BAB III",
        judul: "Metodologi Penelitian",
        isi: ["Desain Penelitian", "Metode Pengumpulan Data", "Algoritma / Metode yang Digunakan", "Arsitektur Sistem", "Skenario Pengujian", "Jadwal Penelitian"],
    },
    {
        bab: "BAB IV",
        judul: "Hasil dan Pembahasan",
        isi: ["Implementasi Sistem", "Pengujian Fungsional", "Pengujian Non-Fungsional", "Analisis Hasil", "Perbandingan dengan Penelitian Terkait"],
    },
    {
        bab: "BAB V",
        judul: "Kesimpulan dan Saran",
        isi: ["Kesimpulan", "Saran untuk Pengembangan Selanjutnya"],
    },
];

const prosedurSidang = [
    "Mengajukan berkas pendaftaran sidang melalui portal akademik",
    "Verifikasi kelengkapan berkas oleh admin jurusan",
    "Mendapatkan persetujuan dosen pembimbing (tanda tangan di lembar persetujuan)",
    "Penentuan jadwal dan penguji oleh koordinator TA",
    "Pelaksanaan sidang skripsi (presentasi 20 menit, tanya jawab 40 menit)",
    "Penilaian oleh dosen pembimbing dan penguji",
    "Revisi skripsi berdasarkan masukan penguji (maksimal 2 minggu)",
    "Pengumpulan hard copy dan soft copy skripsi final ke perpustakaan dan jurusan",
    "Pengurusan yudisium dan wisuda",
];

export default function PedomanTASkripsiPage() {
    return (
        <SubPageLayout
            title="Petunjuk Teknis TA (Skripsi)"
            subtitle="Panduan penyusunan tugas akhir dalam format skripsi"
            icon={BookOpen}
            breadcrumbs={[
                { label: "Akademik" },
                { label: "Pedoman", href: "/akademik/pedoman" },
                { label: "TA Skripsi" },
            ]}
        >
            {/* Intro Card */}
            <div className="card mb-8" style={{ borderLeft: "4px solid var(--primary)" }}>
                <div className="flex items-start gap-4">
                    <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                        style={{ background: "var(--green-50)", color: "var(--primary)" }}
                    >
                        <BookOpen className="w-7 h-7" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold mb-2" style={{ color: "var(--text-dark)" }}>
                            Tugas Akhir Format Skripsi
                        </h2>
                        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-medium)" }}>
                            Skripsi merupakan karya tulis ilmiah yang disusun sebagai syarat kelulusan program sarjana.
                            Mahasiswa melakukan penelitian secara mandiri di bawah bimbingan dosen pembimbing, kemudian
                            menyusun hasil penelitian dalam format skripsi sesuai panduan penulisan yang telah ditetapkan.
                        </p>
                        <div className="flex gap-3 flex-wrap">
                            <a
                                href="#"
                                className="btn-primary inline-flex items-center gap-2"
                                style={{ padding: "10px 24px", fontSize: "0.875rem" }}
                            >
                                <Download className="w-4 h-4" /> Unduh Juknis TA Skripsi
                            </a>
                            <a
                                href="#"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all hover:bg-green-50"
                                style={{ color: "var(--primary)", borderColor: "var(--green-200)" }}
                            >
                                <FileText className="w-4 h-4" /> Template Skripsi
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

            {/* Sistematika Penulisan */}
            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>
                Sistematika Penulisan
            </h3>
            <div className="space-y-4 mb-10">
                {sistematika.map((bab, i) => (
                    <div key={i} className="card">
                        <div className="flex items-center gap-3 mb-3">
                            <span
                                className="px-3 py-1 rounded-lg text-xs font-bold"
                                style={{ background: "var(--green-50)", color: "var(--primary)" }}
                            >
                                {bab.bab}
                            </span>
                            <h4 className="font-bold" style={{ color: "var(--text-dark)" }}>{bab.judul}</h4>
                        </div>
                        <ul className="space-y-2 ml-1">
                            {bab.isi.map((item, j) => (
                                <li key={j} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--text-medium)" }}>
                                    <span className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0" style={{ background: "var(--primary)" }} />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Prosedur Sidang */}
            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>
                Prosedur Sidang Skripsi
            </h3>
            <div className="card">
                <div className="space-y-3">
                    {prosedurSidang.map((p, i) => (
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
