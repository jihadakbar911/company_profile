"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { FileText, CheckCircle, Download, AlertCircle, ClipboardList } from "lucide-react";

const persyaratan = [
    "Telah menempuh minimal 120 SKS",
    "IPK minimal 2.75",
    "Telah lulus mata kuliah Metodologi Penelitian",
    "Memiliki dosen pembimbing yang telah disetujui Kaprodi",
    "Mengisi formulir pendaftaran seminar proposal secara online",
    "Tidak sedang menjalani sanksi akademik",
];

const strukturProposal = [
    { bab: "BAB I", judul: "Pendahuluan", isi: ["Latar Belakang Masalah", "Rumusan Masalah", "Tujuan Penelitian", "Manfaat Penelitian", "Batasan Masalah"] },
    { bab: "BAB II", judul: "Tinjauan Pustaka", isi: ["Landasan Teori", "Penelitian Terkait (State of the Art)", "Kerangka Pemikiran"] },
    { bab: "BAB III", judul: "Metodologi Penelitian", isi: ["Desain Penelitian", "Metode Pengumpulan Data", "Algoritma / Metode yang Digunakan", "Skenario Pengujian", "Jadwal Penelitian"] },
];

const mekanismeSidang = [
    "Pendaftaran seminar proposal melalui portal akademik",
    "Verifikasi kelengkapan berkas oleh admin jurusan",
    "Penentuan jadwal dan penguji oleh koordinator TA",
    "Pelaksanaan seminar proposal (presentasi 15 menit, tanya jawab 30 menit)",
    "Penilaian oleh tim penguji (Layak / Layak dengan revisi / Tidak layak)",
    "Revisi proposal sesuai masukan penguji (maksimal 2 minggu)",
    "Pengumpulan proposal final yang telah disetujui penguji",
];

export default function PedomanSemproPage() {
    return (
        <SubPageLayout
            title="Petunjuk Teknis Sempro"
            subtitle="Panduan pelaksanaan seminar proposal tugas akhir"
            icon={FileText}
            breadcrumbs={[
                { label: "Akademik" },
                { label: "Pedoman", href: "/akademik/pedoman" },
                { label: "Petunjuk Teknis Sempro" },
            ]}
        >
            {/* Intro Card */}
            <div className="card mb-8" style={{ borderLeft: "4px solid var(--primary)" }}>
                <div className="flex items-start gap-4">
                    <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                        style={{ background: "var(--green-50)", color: "var(--primary)" }}
                    >
                        <ClipboardList className="w-7 h-7" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold mb-2" style={{ color: "var(--text-dark)" }}>
                            Tentang Seminar Proposal
                        </h2>
                        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-medium)" }}>
                            Seminar Proposal (Sempro) merupakan tahapan wajib sebelum mahasiswa menjalankan
                            penelitian tugas akhir. Mahasiswa mempresentasikan rencana penelitian di hadapan
                            tim penguji untuk mendapatkan persetujuan dan masukan perbaikan.
                        </p>
                        <div className="flex gap-3 flex-wrap">
                            <a
                                href="#"
                                className="btn-primary inline-flex items-center gap-2"
                                style={{ padding: "10px 24px", fontSize: "0.875rem" }}
                            >
                                <Download className="w-4 h-4" /> Unduh Juknis Sempro
                            </a>
                            <a
                                href="#"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all hover:bg-green-50"
                                style={{ color: "var(--primary)", borderColor: "var(--green-200)" }}
                            >
                                <FileText className="w-4 h-4" /> Template Proposal
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Persyaratan */}
            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>
                Persyaratan Seminar Proposal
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

            {/* Struktur Proposal */}
            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>
                Struktur Proposal
            </h3>
            <div className="space-y-4 mb-10">
                {strukturProposal.map((bab, i) => (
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

            {/* Mekanisme */}
            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>
                Mekanisme Pelaksanaan
            </h3>
            <div className="card">
                <div className="space-y-3">
                    {mekanismeSidang.map((m, i) => (
                        <div key={i} className="flex items-start gap-3">
                            <div
                                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                                style={{ background: "linear-gradient(135deg, #1B5E20, #2E7D32)" }}
                            >
                                {i + 1}
                            </div>
                            <p className="text-sm pt-1" style={{ color: "var(--text-medium)" }}>{m}</p>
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
