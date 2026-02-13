"use client";

import { useState, useEffect } from "react";
import SubPageLayout from "@/components/SubPageLayout";
import { Calendar, Loader2 } from "lucide-react";

function KalenderTable({ data, semester }) {
    return (
        <div className="card mb-8">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: "var(--primary)" }}>
                <Calendar className="w-5 h-5" /> {semester}
            </h3>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr style={{ borderBottom: "2px solid var(--green-100)" }}>
                            <th className="text-left py-3 px-4 font-semibold" style={{ color: "var(--text-dark)", width: "35%" }}>Tanggal</th>
                            <th className="text-left py-3 px-4 font-semibold" style={{ color: "var(--text-dark)" }}>Kegiatan</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row) => (
                            <tr key={row.id} style={{ borderBottom: "1px solid rgba(0,0,0,0.04)" }}>
                                <td className="py-3 px-4 font-medium" style={{ color: "var(--primary)" }}>{row.tanggal}</td>
                                <td className="py-3 px-4" style={{ color: "var(--text-medium)" }}>{row.kegiatan}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default function KalenderPage() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/kalender")
            .then((res) => res.json())
            .then((items) => {
                setData(Array.isArray(items) ? items : []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    // Group by semester
    const grouped = data.reduce((acc, item) => {
        if (!acc[item.semester]) acc[item.semester] = [];
        acc[item.semester].push(item);
        return acc;
    }, {});

    return (
        <SubPageLayout
            title="Kalender Akademik"
            subtitle="Jadwal kegiatan akademik — data dikelola dari Admin Panel"
            icon={Calendar}
            breadcrumbs={[{ label: "Akademik" }, { label: "Kalender" }]}
        >
            {loading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin" style={{ color: "var(--primary)" }} />
                </div>
            ) : data.length === 0 ? (
                <p className="text-center py-8 text-sm" style={{ color: "var(--text-light)" }}>Belum ada data kalender akademik</p>
            ) : (
                Object.entries(grouped).map(([semester, items]) => (
                    <KalenderTable key={semester} data={items} semester={semester} />
                ))
            )}
        </SubPageLayout>
    );
}
