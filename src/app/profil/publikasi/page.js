"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { BookOpen, Library, Award, Database, ArrowRight } from "lucide-react";
import Link from "next/link";

const publikasiLinks = [
    {
        nama: "Digital Library",
        href: "/profil/publikasi/digital-library",
        icon: Library,
        deskripsi: "Perpustakaan digital koleksi skripsi, tugas akhir, laporan penelitian, dan karya ilmiah mahasiswa dan dosen.",
    },
    {
        nama: "Jurnal Online Informatika",
        href: "/profil/publikasi/jurnal-online",
        icon: BookOpen,
        deskripsi: "Jurnal ilmiah online yang memuat artikel penelitian di bidang informatika dan teknologi informasi.",
    },
    {
        nama: "PDDIKTI",
        href: "/profil/publikasi/pddikti",
        icon: Database,
        deskripsi: "Pangkalan Data Pendidikan Tinggi — data resmi prodi dari Kemendikbud.",
    },
    {
        nama: "SINTA",
        href: "/profil/publikasi/sinta",
        icon: Award,
        deskripsi: "Science and Technology Index — kinerja penelitian dan publikasi dosen.",
    },
];

export default function PublikasiPage() {
    return (
        <SubPageLayout
            title="Publikasi"
            subtitle="Akses publikasi ilmiah dan database akademik"
            icon={BookOpen}
            breadcrumbs={[
                { label: "Profil Jurusan" },
                { label: "Publikasi" },
            ]}
        >
            <div className="grid md:grid-cols-2 gap-6">
                {publikasiLinks.map((item, i) => (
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
                        <h3 className="text-xl font-bold mb-2 group-hover:text-green-700 transition-colors" style={{ color: "var(--text-dark)" }}>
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
