"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { BookOpen, RefreshCw, ArrowRight } from "lucide-react";
import Link from "next/link";

const kurikulumList = [
    {
        nama: "Kurikulum OBE 2022",
        href: "/akademik/kurikulum/obe-2022",
        icon: BookOpen,
        status: "Aktif",
        deskripsi:
            "Kurikulum berbasis Outcome-Based Education (OBE) yang dirancang untuk mencetak lulusan yang memiliki kompetensi sesuai dengan kebutuhan industri dan standar KKNI Level 6.",
        highlight: ["144 SKS", "8 Semester", "OBE + KKNI Level 6"],
    },
    {
        nama: "Kurikulum OBE 2022 (Tinjauan 2024)",
        href: "/akademik/kurikulum/tinjauan-2024",
        icon: RefreshCw,
        status: "Berlaku mulai 2024",
        deskripsi:
            "Hasil tinjauan dan penyesuaian kurikulum OBE 2022 berdasarkan evaluasi diri, masukan stakeholder, tracer study alumni, dan perkembangan teknologi terkini.",
        highlight: ["Mata kuliah baru", "Konten diperbarui", "MBKM diperluas"],
    },
];

export default function KurikulumPage() {
    return (
        <SubPageLayout
            title="Kurikulum"
            subtitle="Struktur kurikulum Program Studi Teknik Informatika"
            icon={BookOpen}
            breadcrumbs={[{ label: "Akademik" }, { label: "Kurikulum" }]}
        >
            <div className="grid md:grid-cols-2 gap-6">
                {kurikulumList.map((kur, i) => (
                    <Link
                        key={i}
                        href={kur.href}
                        className="card group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div
                                className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                                style={{ background: "var(--green-50)", color: "var(--primary)" }}
                            >
                                <kur.icon className="w-6 h-6" />
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "var(--green-50)", color: "var(--primary)" }}>
                                    {kur.status}
                                </span>
                                <ArrowRight
                                    className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-1"
                                    style={{ color: "var(--primary)" }}
                                />
                            </div>
                        </div>
                        <h3 className="text-xl font-bold mb-2 group-hover:text-green-700 transition-colors" style={{ color: "var(--text-dark)" }}>
                            {kur.nama}
                        </h3>
                        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-medium)" }}>
                            {kur.deskripsi}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-4" style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }}>
                            {kur.highlight.map((h, j) => (
                                <span key={j} className="px-3 py-1.5 rounded-lg text-xs font-medium" style={{ background: "var(--green-50)", color: "var(--primary)" }}>
                                    {h}
                                </span>
                            ))}
                        </div>
                    </Link>
                ))}
            </div>
        </SubPageLayout>
    );
}
