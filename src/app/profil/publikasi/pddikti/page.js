"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { Database, ExternalLink, BarChart3, Users, GraduationCap, Award } from "lucide-react";

const statistik = [
    { icon: Users, label: "Total Dosen", value: "24" },
    { icon: GraduationCap, label: "Program Studi", value: "Teknik Informatika (S1)" },
    { icon: Award, label: "Akreditasi", value: "B (Baik Sekali)" },
    { icon: BarChart3, label: "Rasio Dosen : Mahasiswa", value: "1 : 25" },
];

export default function PDDIKTIPage() {
    return (
        <SubPageLayout
            title="PDDIKTI"
            subtitle="Pangkalan Data Pendidikan Tinggi Kementerian Pendidikan"
            icon={Database}
            breadcrumbs={[{ label: "Profil Jurusan" }, { label: "Publikasi" }, { label: "PDDIKTI" }]}
        >
            <div className="card mb-8" style={{ borderLeft: "4px solid var(--primary)" }}>
                <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--green-50)", color: "var(--primary)" }}>
                        <Database className="w-7 h-7" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold mb-2" style={{ color: "var(--text-dark)" }}>Tentang PDDIKTI</h2>
                        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-medium)" }}>
                            Pangkalan Data Pendidikan Tinggi (PDDIKTI) adalah sistem informasi resmi Kementerian Pendidikan,
                            Kebudayaan, Riset, dan Teknologi yang menyediakan data komprehensif mengenai perguruan tinggi,
                            program studi, dosen, dan mahasiswa di seluruh Indonesia.
                        </p>
                        <a href="https://pddikti.kemdikbud.go.id" target="_blank" rel="noopener noreferrer"
                            className="btn-primary inline-flex items-center gap-2" style={{ padding: "10px 24px", fontSize: "0.875rem" }}>
                            <ExternalLink className="w-4 h-4" /> Kunjungi PDDIKTI
                        </a>
                    </div>
                </div>
            </div>

            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>Data Prodi di PDDIKTI</h3>
            <div className="grid md:grid-cols-2 gap-5">
                {statistik.map((s, i) => (
                    <div key={i} className="card flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--green-50)", color: "var(--primary)" }}>
                            <s.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs font-medium mb-0.5" style={{ color: "var(--text-light)" }}>{s.label}</p>
                            <p className="text-lg font-bold" style={{ color: "var(--text-dark)" }}>{s.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="card mt-8" style={{ background: "var(--green-50)" }}>
                <h4 className="font-bold mb-3" style={{ color: "var(--primary)" }}>Informasi yang Tersedia di PDDIKTI</h4>
                <ul className="grid md:grid-cols-2 gap-2 text-sm" style={{ color: "var(--text-medium)" }}>
                    <li>✓ Profil dan akreditasi program studi</li>
                    <li>✓ Data dosen tetap dan tidak tetap</li>
                    <li>✓ Statistik mahasiswa aktif</li>
                    <li>✓ Data lulusan dan masa studi</li>
                    <li>✓ Rasio dosen-mahasiswa</li>
                    <li>✓ Riwayat akreditasi</li>
                </ul>
            </div>

            <p className="text-xs italic mt-8 text-center" style={{ color: "var(--text-light)" }}>
                * Data bersifat placeholder — akan diperbarui dengan data resmi
            </p>
        </SubPageLayout>
    );
}
