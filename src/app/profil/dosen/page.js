"use client";

import SubPageLayout from "@/components/SubPageLayout";
import AnimatedSection from "@/components/AnimatedSection";
import { Users } from "lucide-react";

const dosen = [
    { name: "Dr. Ahmad Fauzi, M.Kom.", keahlian: "Artificial Intelligence", foto: null },
    { name: "Siti Nurhaliza, S.T., M.T.", keahlian: "Data Science", foto: null },
    { name: "Ir. Bambang Prasetyo, M.Sc.", keahlian: "Software Engineering", foto: null },
    { name: "Dewi Kartika, S.Kom., M.Kom.", keahlian: "Cyber Security", foto: null },
    { name: "Dr. Rudi Hartono, M.T.", keahlian: "Computer Networks", foto: null },
    { name: "Rina Puspita, S.T., M.Cs.", keahlian: "Web Development", foto: null },
];

export default function DosenPage() {
    return (
        <SubPageLayout
            title="Staff (Dosen)"
            subtitle="Didukung oleh dosen-dosen berpengalaman dan ahli di bidangnya"
            icon={Users}
            breadcrumbs={[
                { label: "Profil Jurusan", href: "/profil/kelompok-keahlian" },
                { label: "Staff (Dosen)" },
            ]}
        >
            <AnimatedSection className="text-center mb-12">
                <p className="section-subtitle mx-auto text-center">
                    Dosen-dosen Program Studi Teknik Informatika UNIBALE memiliki kualifikasi dan pengalaman
                    di bidangnya masing-masing, siap membimbing mahasiswa menuju kesuksesan.
                </p>
            </AnimatedSection>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {dosen.map((d, i) => (
                    <AnimatedSection key={i} delay={i * 0.1} animation="fadeUp">
                        <div className="card group text-center">
                            {/* Avatar placeholder */}
                            <div className="w-24 h-24 rounded-full mx-auto mb-5 overflow-hidden gradient-green flex items-center justify-center shadow-lg shadow-green-900/15 group-hover:scale-105 transition-transform duration-300">
                                <Users className="w-10 h-10 text-white/80" />
                            </div>
                            <h3 className="text-lg font-bold mb-1" style={{ color: "var(--text-dark)" }}>
                                {d.name}
                            </h3>
                            <span
                                className="inline-block px-3 py-1 rounded-full text-xs font-medium"
                                style={{ background: "var(--green-50)", color: "var(--primary)" }}
                            >
                                {d.keahlian}
                            </span>
                            <p className="mt-2 text-xs italic" style={{ color: "var(--text-light)" }}>
                                * Placeholder
                            </p>
                        </div>
                    </AnimatedSection>
                ))}
            </div>

            <p className="mt-8 text-xs italic text-center" style={{ color: "var(--text-light)" }}>
                * Data dosen bersifat placeholder — akan diperbarui dengan data resmi
            </p>
        </SubPageLayout>
    );
}
