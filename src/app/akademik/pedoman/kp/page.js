"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { Briefcase, CheckCircle, Download, FileText, ClipboardList } from "lucide-react";

const prosedurKP = [
    {
        step: 1,
        judul: "Persyaratan",
        items: [
            "Telah menempuh minimal 100 SKS",
            "IPK minimal 2.50",
            "Tidak sedang menjalani sanksi akademik",
            "Telah lulus mata kuliah prasyarat",
        ],
    },
    {
        step: 2,
        judul: "Pendaftaran",
        items: [
            "Mengisi formulir pendaftaran KP secara online",
            "Mengajukan tempat KP yang sesuai bidang informatika",
            "Mendapatkan persetujuan dosen pembimbing",
            "Menerima surat pengantar dari jurusan",
        ],
    },
    {
        step: 3,
        judul: "Pelaksanaan",
        items: [
            "Durasi KP minimal 1 bulan (20 hari kerja efektif)",
            "Mengisi logbook harian kegiatan KP",
            "Bimbingan berkala dengan dosen pembimbing",
            "Mematuhi peraturan tempat KP",
        ],
    },
    {
        step: 4,
        judul: "Penyusunan Laporan",
        items: [
            "Penyusunan laporan sesuai format yang ditentukan",
            "Sistematika: Pendahuluan, Tinjauan Pustaka, Metodologi, Hasil, Kesimpulan",
            "Menggunakan template resmi jurusan",
            "Pengecekan plagiarisme maksimal 25%",
        ],
    },
    {
        step: 5,
        judul: "Ujian / Presentasi KP",
        items: [
            "Penilaian oleh pembimbing lapangan dan dosen pembimbing",
            "Presentasi hasil KP di hadapan penguji",
            "Revisi laporan setelah ujian (jika diperlukan)",
            "Pengumpulan dokumen final ke jurusan",
        ],
    },
];

export default function PedomanKPPage() {
    return (
        <SubPageLayout
            title="Petunjuk Teknis KP"
            subtitle="Panduan pelaksanaan Kerja Praktek mahasiswa Teknik Informatika"
            icon={Briefcase}
            breadcrumbs={[
                { label: "Akademik" },
                { label: "Pedoman", href: "/akademik/pedoman" },
                { label: "Petunjuk Teknis KP" },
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
                            Tentang Kerja Praktek
                        </h2>
                        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-medium)" }}>
                            Kerja Praktek (KP) merupakan kegiatan wajib bagi mahasiswa Teknik Informatika untuk
                            menerapkan ilmu yang diperoleh selama perkuliahan di dunia kerja nyata. KP dilaksanakan
                            di perusahaan, instansi pemerintah, atau lembaga lain yang relevan dengan bidang informatika.
                        </p>
                        <div className="flex gap-3 flex-wrap">
                            <a
                                href="#"
                                className="btn-primary inline-flex items-center gap-2"
                                style={{ padding: "10px 24px", fontSize: "0.875rem" }}
                            >
                                <Download className="w-4 h-4" /> Unduh Juknis KP
                            </a>
                            <a
                                href="#"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all hover:bg-green-50"
                                style={{ color: "var(--primary)", borderColor: "var(--green-200)" }}
                            >
                                <FileText className="w-4 h-4" /> Template Laporan
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Steps */}
            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>
                Prosedur Pelaksanaan KP
            </h3>
            <div className="space-y-4">
                {prosedurKP.map((p) => (
                    <div key={p.step} className="card">
                        <div className="flex items-center gap-3 mb-4">
                            <div
                                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0"
                                style={{ background: "linear-gradient(135deg, #1B5E20, #2E7D32)" }}
                            >
                                {p.step}
                            </div>
                            <h4 className="font-bold" style={{ color: "var(--text-dark)" }}>
                                {p.judul}
                            </h4>
                        </div>
                        <ul className="space-y-2 ml-11">
                            {p.items.map((item, j) => (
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
