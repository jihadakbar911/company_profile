"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { Users, BookOpen, Cpu, Database, Globe, Code } from "lucide-react";

const kelompokKeahlian = [
    {
        icon: Cpu,
        nama: "Artificial Intelligence & Machine Learning",
        ketua: "Dr. Ahmad Fauzi, M.Kom.",
        deskripsi:
            "Fokus pada pengembangan sistem cerdas, deep learning, natural language processing, dan computer vision untuk menyelesaikan permasalahan di berbagai domain.",
        bidang: ["Deep Learning", "NLP", "Computer Vision", "Data Mining"],
    },
    {
        icon: Code,
        nama: "Software Engineering",
        ketua: "Ir. Bambang Prasetyo, M.Sc.",
        deskripsi:
            "Mengkaji metodologi pengembangan perangkat lunak modern, software architecture, DevOps, dan quality assurance untuk menghasilkan produk digital berkualitas.",
        bidang: ["Agile Development", "Microservices", "DevOps", "Testing"],
    },
    {
        icon: Database,
        nama: "Data Science & Big Data",
        ketua: "Siti Nurhaliza, S.T., M.T.",
        deskripsi:
            "Penelitian dan penerapan analisis data skala besar, business intelligence, dan visualisasi data untuk mendukung pengambilan keputusan berbasis data.",
        bidang: ["Big Data Analytics", "Business Intelligence", "Data Visualization", "Statistical Modeling"],
    },
    {
        icon: Globe,
        nama: "Cyber Security & Network",
        ketua: "Dewi Kartika, S.Kom., M.Kom.",
        deskripsi:
            "Riset di bidang keamanan informasi, ethical hacking, forensik digital, serta perancangan dan manajemen infrastruktur jaringan komputer.",
        bidang: ["Ethical Hacking", "Digital Forensics", "Network Security", "Cryptography"],
    },
];

export default function KelompokKeahlianPage() {
    return (
        <SubPageLayout
            title="Kelompok Keahlian"
            subtitle="Bidang-bidang keahlian yang dikembangkan oleh dosen Teknik Informatika"
            icon={Users}
            breadcrumbs={[
                { label: "Profil Jurusan" },
                { label: "Kelompok Keahlian" },
            ]}
        >
            <div className="grid md:grid-cols-2 gap-8">
                {kelompokKeahlian.map((kk, i) => (
                    <div key={i} className="card group">
                        <div className="flex items-center gap-4 mb-5">
                            <div
                                className="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110"
                                style={{ background: "var(--green-50)", color: "var(--primary)" }}
                            >
                                <kk.icon className="w-7 h-7" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold" style={{ color: "var(--text-dark)" }}>
                                    {kk.nama}
                                </h3>
                                <p className="text-xs font-medium" style={{ color: "var(--primary)" }}>
                                    Ketua: {kk.ketua}
                                </p>
                            </div>
                        </div>
                        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-medium)" }}>
                            {kk.deskripsi}
                        </p>
                        <div className="flex flex-wrap gap-2">
                            {kk.bidang.map((b, j) => (
                                <span
                                    key={j}
                                    className="px-3 py-1 rounded-full text-xs font-medium"
                                    style={{ background: "var(--green-50)", color: "var(--primary)" }}
                                >
                                    {b}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <p className="text-xs italic mt-8 text-center" style={{ color: "var(--text-light)" }}>
                * Data kelompok keahlian bersifat placeholder — akan diperbarui dengan data resmi prodi
            </p>
        </SubPageLayout>
    );
}
