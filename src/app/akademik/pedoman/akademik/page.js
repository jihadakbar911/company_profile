"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { FileText, CheckCircle, Download, BookOpen } from "lucide-react";

const babPedoman = [
    {
        bab: "BAB I",
        judul: "Ketentuan Umum",
        isi: [
            "Definisi dan istilah akademik",
            "Landasan hukum dan kebijakan",
            "Struktur organisasi akademik",
            "Kalender akademik",
        ],
    },
    {
        bab: "BAB II",
        judul: "Sistem Kredit Semester (SKS)",
        isi: [
            "Definisi dan bobot SKS",
            "Beban studi per semester",
            "Syarat pengambilan SKS berdasarkan IPS",
            "Ketentuan cuti akademik",
        ],
    },
    {
        bab: "BAB III",
        judul: "Perkuliahan & Penilaian",
        isi: [
            "Tatap muka dan kehadiran minimum 75%",
            "Komponen penilaian (UTS, UAS, Tugas, Praktikum)",
            "Skala nilai (A, B+, B, C+, C, D, E)",
            "Ketentuan mengulang mata kuliah",
        ],
    },
    {
        bab: "BAB IV",
        judul: "Hak & Kewajiban Mahasiswa",
        isi: [
            "Hak memperoleh pengajaran yang bermutu",
            "Hak menggunakan fasilitas kampus",
            "Kewajiban membayar SPP tepat waktu",
            "Kewajiban mematuhi tata tertib kampus",
        ],
    },
    {
        bab: "BAB V",
        judul: "Sanksi Akademik",
        isi: [
            "Peringatan lisan dan tertulis",
            "Skorsing akademik",
            "Pembatalan nilai (plagiarisme)",
            "Drop out (DO) karena melampaui batas studi",
        ],
    },
];

export default function PedomanAkademikPage() {
    return (
        <SubPageLayout
            title="Pedoman Akademik"
            subtitle="Panduan lengkap peraturan dan prosedur akademik"
            icon={FileText}
            breadcrumbs={[
                { label: "Akademik" },
                { label: "Pedoman", href: "/akademik/pedoman" },
                { label: "Pedoman Akademik" },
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
                            Tentang Pedoman Akademik
                        </h2>
                        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-medium)" }}>
                            Pedoman Akademik merupakan panduan resmi yang mengatur seluruh aspek kegiatan akademik
                            di Program Studi Teknik Informatika Universitas Bale Bandung. Dokumen ini mencakup
                            peraturan umum, sistem SKS, prosedur perkuliahan, penilaian, serta hak dan kewajiban
                            mahasiswa.
                        </p>
                        <a
                            href="#"
                            className="btn-primary inline-flex items-center gap-2"
                            style={{ padding: "10px 24px", fontSize: "0.875rem" }}
                        >
                            <Download className="w-4 h-4" /> Unduh Pedoman (PDF)
                        </a>
                    </div>
                </div>
            </div>

            {/* Bab Pedoman */}
            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>
                Ringkasan Isi Pedoman
            </h3>
            <div className="space-y-4">
                {babPedoman.map((bab, i) => (
                    <div key={i} className="card">
                        <div className="flex items-center gap-3 mb-4">
                            <span
                                className="px-3 py-1 rounded-lg text-xs font-bold"
                                style={{ background: "var(--green-50)", color: "var(--primary)" }}
                            >
                                {bab.bab}
                            </span>
                            <h4 className="font-bold" style={{ color: "var(--text-dark)" }}>
                                {bab.judul}
                            </h4>
                        </div>
                        <ul className="space-y-2">
                            {bab.isi.map((item, j) => (
                                <li key={j} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--text-medium)" }}>
                                    <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "var(--primary)" }} />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <p className="text-xs italic mt-8 text-center" style={{ color: "var(--text-light)" }}>
                * Konten bersifat placeholder — akan diperbarui dengan data resmi
            </p>
        </SubPageLayout>
    );
}
