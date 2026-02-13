"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { BookOpen, CheckCircle } from "lucide-react";

const semester = [
    { sem: 1, mk: ["Algoritma & Pemrograman", "Matematika Diskrit", "Fisika Dasar", "Bahasa Inggris I", "Pancasila"] },
    { sem: 2, mk: ["Struktur Data", "Kalkulus", "Sistem Digital", "Bahasa Indonesia", "Statistika"] },
    { sem: 3, mk: ["Basis Data", "Pemrograman Web", "Sistem Operasi", "Jaringan Komputer", "Matematika Lanjut"] },
    { sem: 4, mk: ["Pemrograman Berorientasi Objek", "Rekayasa Perangkat Lunak", "Kecerdasan Buatan", "Interaksi Manusia & Komputer", "Etika Profesi"] },
    { sem: 5, mk: ["Pemrograman Mobile", "Keamanan Sistem", "Machine Learning", "Data Mining", "Kewirausahaan"] },
    { sem: 6, mk: ["Cloud Computing", "IoT & Embedded Systems", "Big Data Analytics", "Kerja Praktek", "Pilihan 1"] },
    { sem: 7, mk: ["Seminar Proposal", "Pilihan 2", "Pilihan 3", "MBKM / Magang"] },
    { sem: 8, mk: ["Tugas Akhir / Skripsi"] },
];

export default function KurikulumOBE2022Page() {
    return (
        <SubPageLayout
            title="Kurikulum OBE 2022"
            subtitle="Kurikulum berbasis Outcome-Based Education yang berlaku sejak 2022"
            icon={BookOpen}
            breadcrumbs={[{ label: "Akademik" }, { label: "Kurikulum" }, { label: "OBE 2022" }]}
        >
            <div className="card mb-8" style={{ borderLeft: "4px solid var(--primary)" }}>
                <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                    <h2 className="text-xl font-bold" style={{ color: "var(--text-dark)" }}>Kurikulum OBE 2022</h2>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "var(--green-50)", color: "var(--primary)" }}>Aktif</span>
                </div>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-medium)" }}>
                    Kurikulum berbasis Outcome-Based Education (OBE) yang dirancang untuk mencetak lulusan yang memiliki
                    kompetensi sesuai dengan kebutuhan industri dan standar KKNI Level 6. Kurikulum ini menekankan
                    pada pencapaian learning outcomes melalui pendekatan student-centered learning.
                </p>
                <div className="flex gap-4 flex-wrap text-xs" style={{ color: "var(--text-medium)" }}>
                    <span>📚 Total: <b>144 SKS</b></span>
                    <span>📅 Durasi: <b>8 Semester</b></span>
                    <span>🎯 Berbasis: <b>OBE + KKNI Level 6</b></span>
                </div>
            </div>

            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>Distribusi Mata Kuliah per Semester</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {semester.map((sem) => (
                    <div key={sem.sem} className="card" style={{ padding: "1.25rem" }}>
                        <div className="text-xs font-bold uppercase tracking-wider mb-3 pb-2" style={{ color: "var(--primary)", borderBottom: "2px solid var(--green-100)" }}>
                            Semester {sem.sem}
                        </div>
                        <ul className="space-y-2">
                            {sem.mk.map((mk, j) => (
                                <li key={j} className="flex items-start gap-2 text-sm" style={{ color: "var(--text-medium)" }}>
                                    <CheckCircle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: "var(--secondary)" }} />
                                    {mk}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            <p className="text-xs italic mt-8 text-center" style={{ color: "var(--text-light)" }}>
                * Data bersifat placeholder — akan diperbarui dengan data resmi prodi
            </p>
        </SubPageLayout>
    );
}
