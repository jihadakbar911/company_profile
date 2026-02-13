"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { Globe, CheckCircle, Download, ExternalLink, Users, BookOpen } from "lucide-react";

const programMBKM = [
    {
        nama: "Magang / Praktek Kerja",
        deskripsi: "Mahasiswa bekerja di perusahaan atau industri untuk mendapatkan pengalaman kerja nyata di bidang IT.",
        konversi: "Maksimal 20 SKS",
        durasi: "1–2 Semester",
    },
    {
        nama: "Pertukaran Pelajar",
        deskripsi: "Belajar di program studi yang sama atau berbeda di perguruan tinggi lain dalam atau luar negeri.",
        konversi: "Maksimal 20 SKS",
        durasi: "1–2 Semester",
    },
    {
        nama: "Studi Independen",
        deskripsi: "Mengerjakan proyek penelitian atau pengembangan di bawah bimbingan dosen atau mentor industri.",
        konversi: "Maksimal 20 SKS",
        durasi: "1 Semester",
    },
    {
        nama: "Proyek Kemanusiaan",
        deskripsi: "Mengerjakan proyek sosial yang bermanfaat bagi masyarakat menggunakan keahlian di bidang informatika.",
        konversi: "Maksimal 20 SKS",
        durasi: "1 Semester",
    },
    {
        nama: "Asistensi Mengajar",
        deskripsi: "Menjadi asisten pengajaran di satuan pendidikan atau membantu dosen dalam kegiatan perkuliahan.",
        konversi: "Maksimal 20 SKS",
        durasi: "1 Semester",
    },
    {
        nama: "Kewirausahaan",
        deskripsi: "Mengembangkan startup atau usaha berbasis teknologi dengan bimbingan mentor dan inkubator bisnis.",
        konversi: "Maksimal 20 SKS",
        durasi: "1–2 Semester",
    },
];

const prosedur = [
    "Konsultasi dengan dosen pembimbing akademik (PA)",
    "Memilih jenis program MBKM yang diminati",
    "Mendaftar melalui portal MBKM kampus atau Kampus Merdeka",
    "Mendapatkan persetujuan dari Kaprodi dan dosen PA",
    "Mengikuti pembekalan program MBKM dari jurusan",
    "Melaksanakan kegiatan MBKM sesuai kontrak belajar",
    "Menyusun laporan akhir kegiatan MBKM",
    "Konversi nilai dan SKS oleh tim konversi jurusan",
];

export default function PedomanMBKMPage() {
    return (
        <SubPageLayout
            title="Petunjuk Teknis MBKM"
            subtitle="Panduan program Merdeka Belajar Kampus Merdeka"
            icon={Globe}
            breadcrumbs={[
                { label: "Akademik" },
                { label: "Pedoman", href: "/akademik/pedoman" },
                { label: "Petunjuk Teknis MBKM" },
            ]}
        >
            {/* Intro Card */}
            <div className="card mb-8" style={{ borderLeft: "4px solid var(--primary)" }}>
                <div className="flex items-start gap-4">
                    <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                        style={{ background: "var(--green-50)", color: "var(--primary)" }}
                    >
                        <Globe className="w-7 h-7" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold mb-2" style={{ color: "var(--text-dark)" }}>
                            Tentang Program MBKM
                        </h2>
                        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-medium)" }}>
                            Program Merdeka Belajar Kampus Merdeka (MBKM) memberikan kesempatan kepada mahasiswa untuk
                            mengambil pengalaman belajar di luar program studi selama maksimal 3 semester. Program ini
                            mencakup magang, pertukaran pelajar, studi independen, dan berbagai kegiatan lainnya.
                        </p>
                        <div className="flex gap-3 flex-wrap">
                            <a
                                href="#"
                                className="btn-primary inline-flex items-center gap-2"
                                style={{ padding: "10px 24px", fontSize: "0.875rem" }}
                            >
                                <Download className="w-4 h-4" /> Unduh Juknis MBKM
                            </a>
                            <a
                                href="https://kampusmerdeka.kemdikbud.go.id"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all hover:bg-green-50"
                                style={{ color: "var(--primary)", borderColor: "var(--green-200)" }}
                            >
                                <ExternalLink className="w-4 h-4" /> Portal Kampus Merdeka
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Program MBKM */}
            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>
                Jenis Program MBKM
            </h3>
            <div className="grid md:grid-cols-2 gap-5 mb-10">
                {programMBKM.map((p, i) => (
                    <div key={i} className="card hover:shadow-lg transition-shadow">
                        <h4 className="font-bold mb-2" style={{ color: "var(--text-dark)" }}>
                            {p.nama}
                        </h4>
                        <p className="text-sm mb-4" style={{ color: "var(--text-medium)" }}>
                            {p.deskripsi}
                        </p>
                        <div className="flex gap-4 pt-3" style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }}>
                            <div>
                                <p className="text-xs" style={{ color: "var(--text-light)" }}>Konversi</p>
                                <p className="text-sm font-semibold" style={{ color: "var(--primary)" }}>{p.konversi}</p>
                            </div>
                            <div>
                                <p className="text-xs" style={{ color: "var(--text-light)" }}>Durasi</p>
                                <p className="text-sm font-semibold" style={{ color: "var(--text-dark)" }}>{p.durasi}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Prosedur */}
            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>
                Prosedur Pendaftaran MBKM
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
