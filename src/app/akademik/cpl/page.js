"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { Award, Target, CheckCircle } from "lucide-react";

const cpl = [
    { kode: "CPL-1", deskripsi: "Mampu menerapkan pengetahuan matematika, sains, dan prinsip rekayasa untuk menyelesaikan permasalahan di bidang teknologi informasi." },
    { kode: "CPL-2", deskripsi: "Mampu merancang dan mengembangkan sistem perangkat lunak yang efisien, aman, dan skalabel sesuai kebutuhan pengguna." },
    { kode: "CPL-3", deskripsi: "Mampu menganalisis data dan menerapkan teknik kecerdasan buatan untuk mendukung pengambilan keputusan." },
    { kode: "CPL-4", deskripsi: "Mampu merancang dan mengelola infrastruktur jaringan komputer serta menerapkan prinsip keamanan informasi." },
    { kode: "CPL-5", deskripsi: "Mampu bekerja secara efektif dalam tim multidisiplin dan berkomunikasi dengan baik secara lisan maupun tulisan." },
    { kode: "CPL-6", deskripsi: "Mampu menerapkan etika profesi, tanggung jawab sosial, dan pembelajaran sepanjang hayat dalam menjalankan profesi." },
    { kode: "CPL-7", deskripsi: "Mampu mengidentifikasi peluang kewirausahaan di bidang teknologi informasi dan mengembangkan solusi inovatif." },
    { kode: "CPL-8", deskripsi: "Mampu melakukan penelitian dasar dan terapan serta mempublikasikan hasilnya di forum ilmiah." },
];

const profilLulusan = [
    { profil: "Software Developer", desc: "Perancang dan pengembang perangkat lunak di berbagai platform." },
    { profil: "Data Analyst / Data Scientist", desc: "Analis data dan penerapan machine learning." },
    { profil: "Network & Security Engineer", desc: "Perancang dan pengelola jaringan serta keamanan sistem." },
    { profil: "IT Consultant", desc: "Konsultan solusi teknologi informasi untuk organisasi." },
    { profil: "Technopreneur", desc: "Wirausaha di bidang teknologi digital." },
    { profil: "Researcher / Akademisi", desc: "Peneliti dan pengajar di bidang informatika." },
];

export default function CPLPage() {
    return (
        <SubPageLayout
            title="Profil & CPL"
            subtitle="Profil lulusan dan capaian pembelajaran yang diharapkan"
            icon={Award}
            breadcrumbs={[{ label: "Akademik" }, { label: "Profil dan CPL" }]}
        >
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2" style={{ color: "var(--text-dark)" }}>
                <Target className="w-5 h-5" style={{ color: "var(--primary)" }} /> Profil Lulusan
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
                {profilLulusan.map((p, i) => (
                    <div key={i} className="card" style={{ padding: "1.25rem" }}>
                        <h3 className="font-bold mb-1" style={{ color: "var(--primary)" }}>{p.profil}</h3>
                        <p className="text-sm" style={{ color: "var(--text-medium)" }}>{p.desc}</p>
                    </div>
                ))}
            </div>

            <h2 className="text-xl font-bold mb-6 flex items-center gap-2" style={{ color: "var(--text-dark)" }}>
                <Award className="w-5 h-5" style={{ color: "var(--primary)" }} /> Capaian Pembelajaran Lulusan (CPL)
            </h2>
            <div className="space-y-3">
                {cpl.map((item, i) => (
                    <div key={i} className="card flex items-start gap-4" style={{ padding: "1.25rem" }}>
                        <span className="px-3 py-1.5 rounded-lg text-xs font-bold flex-shrink-0" style={{ background: "var(--primary)", color: "white" }}>{item.kode}</span>
                        <p className="text-sm leading-relaxed" style={{ color: "var(--text-medium)" }}>{item.deskripsi}</p>
                    </div>
                ))}
            </div>
            <p className="text-xs italic mt-8 text-center" style={{ color: "var(--text-light)" }}>* Data bersifat placeholder — akan diperbarui dengan data resmi prodi</p>
        </SubPageLayout>
    );
}
