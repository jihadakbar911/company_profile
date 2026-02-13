"use client";

import { useState, useEffect } from "react";
import SubPageLayout from "@/components/SubPageLayout";
import { Network, Users, GraduationCap, BookOpen, Settings, Award, Loader2 } from "lucide-react";

const levelIcons = [Award, GraduationCap, Settings];
const levelColors = {
    bg: ["var(--primary)", "var(--secondary)", "var(--green-50)"],
    text: ["white", "white", "var(--primary)"],
    border: ["var(--primary)", "var(--secondary)", "var(--green-200)"],
};

export default function StrukturOrganisasiPage() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/struktur")
            .then((res) => res.json())
            .then((items) => {
                setData(Array.isArray(items) ? items : []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    return (
        <SubPageLayout
            title="Struktur Organisasi"
            subtitle="Susunan organisasi Program Studi Teknik Informatika"
            icon={Network}
            breadcrumbs={[{ label: "Profil Jurusan" }, { label: "Struktur Organisasi" }]}
        >
            {loading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin" style={{ color: "var(--primary)" }} />
                </div>
            ) : data.length === 0 ? (
                <p className="text-center py-8 text-sm" style={{ color: "var(--text-light)" }}>Belum ada data struktur organisasi</p>
            ) : (
                <div className="max-w-3xl mx-auto space-y-4">
                    {data.map((item) => {
                        const level = Math.min(item.level, 2);
                        const Icon = levelIcons[level];
                        return (
                            <div
                                key={item.id}
                                className="card group"
                                style={{
                                    marginLeft: level * 40,
                                    borderLeft: `4px solid ${levelColors.border[level]}`,
                                }}
                            >
                                <div className="flex items-center gap-4">
                                    <div
                                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden"
                                        style={{
                                            background: item.foto ? "transparent" : levelColors.bg[level],
                                            color: levelColors.text[level],
                                        }}
                                    >
                                        {item.foto ? (
                                            <img src={item.foto} alt={item.nama} className="w-full h-full object-cover" />
                                        ) : (
                                            <Icon className="w-6 h-6" />
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider mb-0.5" style={{ color: "var(--primary)" }}>
                                            {item.jabatan}
                                        </p>
                                        <h3 className="text-base font-bold" style={{ color: "var(--text-dark)" }}>
                                            {item.nama}
                                        </h3>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </SubPageLayout>
    );
}
