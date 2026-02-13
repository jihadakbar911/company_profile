"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { FileText, BookOpen, Briefcase, Globe, ClipboardList, Newspaper, ArrowRight } from "lucide-react";
import Link from "next/link";

const pedomanList = [
    {
        nama: "Pedoman Akademik",
        href: "/akademik/pedoman/akademik",
        icon: BookOpen,
        deskripsi: "Panduan lengkap mengenai peraturan akademik, tata tertib, prosedur perkuliahan, penilaian, dan hak serta kewajiban mahasiswa.",
    },
    {
        nama: "Petunjuk Teknis KP",
        href: "/akademik/pedoman/kp",
        icon: Briefcase,
        deskripsi: "Panduan pelaksanaan Kerja Praktek meliputi persyaratan, prosedur pendaftaran, pelaksanaan, penyusunan laporan, dan ujian KP.",
    },
    {
        nama: "Petunjuk Teknis MBKM",
        href: "/akademik/pedoman/mbkm",
        icon: Globe,
        deskripsi: "Panduan program Merdeka Belajar Kampus Merdeka termasuk magang, pertukaran pelajar, studi independen, dan proyek kemanusiaan.",
    },
    {
        nama: "Petunjuk Teknis Sempro",
        href: "/akademik/pedoman/sempro",
        icon: ClipboardList,
        deskripsi: "Panduan pelaksanaan seminar proposal tugas akhir meliputi persyaratan, format proposal, dan prosedur pendaftaran.",
    },
    {
        nama: "Petunjuk Teknis TA (Artikel Ilmiah)",
        href: "/akademik/pedoman/ta-artikel",
        icon: Newspaper,
        deskripsi: "Panduan penyusunan tugas akhir dalam format artikel ilmiah yang dipublikasikan di jurnal atau prosiding konferensi.",
    },
    {
        nama: "Petunjuk Teknis TA (Skripsi)",
        href: "/akademik/pedoman/ta-skripsi",
        icon: FileText,
        deskripsi: "Panduan penyusunan tugas akhir dalam format skripsi meliputi sistematika penulisan, bimbingan, dan ujian sidang.",
    },
];

export default function PedomanPage() {
    return (
        <SubPageLayout
            title="Pedoman"
            subtitle="Kumpulan pedoman dan petunjuk teknis akademik"
            icon={FileText}
            breadcrumbs={[{ label: "Akademik" }, { label: "Pedoman" }]}
        >
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pedomanList.map((item, i) => (
                    <Link
                        key={i}
                        href={item.href}
                        className="card group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 block"
                    >
                        <div className="flex items-start justify-between mb-4">
                            <div
                                className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                                style={{ background: "var(--green-50)", color: "var(--primary)" }}
                            >
                                <item.icon className="w-6 h-6" />
                            </div>
                            <ArrowRight
                                className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-1"
                                style={{ color: "var(--primary)" }}
                            />
                        </div>
                        <h3 className="text-lg font-bold mb-2 group-hover:text-green-700 transition-colors" style={{ color: "var(--text-dark)" }}>
                            {item.nama}
                        </h3>
                        <p className="text-sm leading-relaxed" style={{ color: "var(--text-medium)" }}>
                            {item.deskripsi}
                        </p>
                    </Link>
                ))}
            </div>
        </SubPageLayout>
    );
}
