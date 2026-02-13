"use client";

import { useState, useEffect } from "react";
import SubPageLayout from "@/components/SubPageLayout";
import { Users, Loader2 } from "lucide-react";

const alumniStats = [
    { value: "1,200+", label: "Total Alumni" },
    { value: "92%", label: "Bekerja dalam 6 bulan" },
    { value: "45+", label: "Perusahaan Mitra" },
    { value: "15%", label: "Berwirausaha" },
];

export default function AlumniPage() {
    const [testimoni, setTestimoni] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/alumni")
            .then((res) => res.json())
            .then((items) => {
                setTestimoni(Array.isArray(items) ? items : []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    return (
        <SubPageLayout
            title="Alumni"
            subtitle="Jaringan alumni Teknik Informatika UNIBALE"
            icon={Users}
            breadcrumbs={[{ label: "Layanan" }, { label: "Alumni" }]}
        >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                {alumniStats.map((s, i) => (
                    <div key={i} className="card text-center" style={{ padding: "1.5rem" }}>
                        <div className="text-3xl font-black mb-1" style={{ color: "var(--primary)" }}>{s.value}</div>
                        <div className="text-xs font-medium" style={{ color: "var(--text-medium)" }}>{s.label}</div>
                    </div>
                ))}
            </div>
            <h2 className="text-xl font-bold mb-6" style={{ color: "var(--text-dark)" }}>Testimoni Alumni</h2>
            {loading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin" style={{ color: "var(--primary)" }} />
                </div>
            ) : testimoni.length === 0 ? (
                <p className="text-center py-8 text-sm" style={{ color: "var(--text-light)" }}>Belum ada data testimoni alumni</p>
            ) : (
                <div className="grid md:grid-cols-3 gap-6">
                    {testimoni.map((a) => (
                        <div key={a.id} className="card">
                            <div className="w-16 h-16 rounded-full mx-auto mb-4 overflow-hidden flex items-center justify-center"
                                style={{ background: a.foto ? "transparent" : "linear-gradient(135deg, #1B5E20, #2E7D32)" }}>
                                {a.foto ? (
                                    <img src={a.foto} alt={a.nama} className="w-full h-full object-cover" />
                                ) : (
                                    <Users className="w-8 h-8 text-white/80" />
                                )}
                            </div>
                            <p className="text-sm italic text-center mb-4" style={{ color: "var(--text-medium)" }}>&ldquo;{a.testimoni}&rdquo;</p>
                            <div className="text-center">
                                <h4 className="font-bold text-sm" style={{ color: "var(--text-dark)" }}>{a.nama}</h4>
                                <p className="text-xs" style={{ color: "var(--primary)" }}>{a.posisi} — {a.perusahaan}</p>
                                <p className="text-xs mt-1" style={{ color: "var(--text-light)" }}>Angkatan {a.angkatan}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </SubPageLayout>
    );
}
