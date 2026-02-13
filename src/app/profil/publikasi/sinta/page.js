"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { Award, ExternalLink, BarChart3, BookOpen, User, TrendingUp } from "lucide-react";

const dosenStats = [
    { nama: "Dr. Ahmad Fauzi, M.Kom.", skor: "156", hIndex: "8", artikel: "24" },
    { nama: "Ir. Bambang Prasetyo, M.Sc.", skor: "98", hIndex: "5", artikel: "18" },
    { nama: "Siti Nurhaliza, S.T., M.T.", skor: "72", hIndex: "4", artikel: "12" },
    { nama: "Dewi Kartika, S.Kom., M.Kom.", skor: "45", hIndex: "3", artikel: "9" },
];

export default function SINTAPage() {
    return (
        <SubPageLayout
            title="SINTA"
            subtitle="Science and Technology Index — Kinerja penelitian dosen"
            icon={Award}
            breadcrumbs={[{ label: "Profil Jurusan" }, { label: "Publikasi" }, { label: "SINTA" }]}
        >
            <div className="card mb-8" style={{ borderLeft: "4px solid var(--primary)" }}>
                <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--green-50)", color: "var(--primary)" }}>
                        <Award className="w-7 h-7" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold mb-2" style={{ color: "var(--text-dark)" }}>Tentang SINTA</h2>
                        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-medium)" }}>
                            Science and Technology Index (SINTA) adalah portal yang dikembangkan oleh Kemenristekdikti untuk
                            mengukur kinerja ilmu pengetahuan dan teknologi. SINTA memuat data kinerja penelitian dosen,
                            h-index, jumlah sitasi, dan publikasi di jurnal terakreditasi.
                        </p>
                        <a href="https://sinta.kemdikbud.go.id" target="_blank" rel="noopener noreferrer"
                            className="btn-primary inline-flex items-center gap-2" style={{ padding: "10px 24px", fontSize: "0.875rem" }}>
                            <ExternalLink className="w-4 h-4" /> Kunjungi SINTA
                        </a>
                    </div>
                </div>
            </div>

            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>Profil Dosen di SINTA</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr style={{ borderBottom: "2px solid var(--green-100)" }}>
                            <th className="text-left py-3 px-4 font-semibold" style={{ color: "var(--text-dark)" }}>Nama Dosen</th>
                            <th className="text-center py-3 px-4 font-semibold" style={{ color: "var(--text-dark)" }}>Skor SINTA</th>
                            <th className="text-center py-3 px-4 font-semibold" style={{ color: "var(--text-dark)" }}>H-Index</th>
                            <th className="text-center py-3 px-4 font-semibold" style={{ color: "var(--text-dark)" }}>Artikel</th>
                        </tr>
                    </thead>
                    <tbody>
                        {dosenStats.map((d, i) => (
                            <tr key={i} style={{ borderBottom: "1px solid rgba(0,0,0,0.04)" }} className="hover:bg-green-50/50 transition-colors">
                                <td className="py-3 px-4 font-medium" style={{ color: "var(--text-dark)" }}>
                                    <div className="flex items-center gap-2">
                                        <User className="w-4 h-4" style={{ color: "var(--primary)" }} />
                                        {d.nama}
                                    </div>
                                </td>
                                <td className="py-3 px-4 text-center font-bold" style={{ color: "var(--primary)" }}>{d.skor}</td>
                                <td className="py-3 px-4 text-center font-semibold" style={{ color: "var(--text-medium)" }}>{d.hIndex}</td>
                                <td className="py-3 px-4 text-center font-semibold" style={{ color: "var(--text-medium)" }}>{d.artikel}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mt-8">
                <div className="card text-center" style={{ padding: "1.5rem" }}>
                    <TrendingUp className="w-8 h-8 mx-auto mb-2" style={{ color: "var(--primary)" }} />
                    <div className="text-2xl font-black" style={{ color: "var(--primary)" }}>371</div>
                    <div className="text-xs" style={{ color: "var(--text-medium)" }}>Total Skor SINTA</div>
                </div>
                <div className="card text-center" style={{ padding: "1.5rem" }}>
                    <BookOpen className="w-8 h-8 mx-auto mb-2" style={{ color: "var(--primary)" }} />
                    <div className="text-2xl font-black" style={{ color: "var(--primary)" }}>63</div>
                    <div className="text-xs" style={{ color: "var(--text-medium)" }}>Total Publikasi</div>
                </div>
                <div className="card text-center" style={{ padding: "1.5rem" }}>
                    <BarChart3 className="w-8 h-8 mx-auto mb-2" style={{ color: "var(--primary)" }} />
                    <div className="text-2xl font-black" style={{ color: "var(--primary)" }}>5</div>
                    <div className="text-xs" style={{ color: "var(--text-medium)" }}>Avg H-Index</div>
                </div>
            </div>

            <p className="text-xs italic mt-8 text-center" style={{ color: "var(--text-light)" }}>
                * Data bersifat placeholder — akan diperbarui dengan data resmi SINTA
            </p>
        </SubPageLayout>
    );
}
