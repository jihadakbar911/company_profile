"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { Monitor, BookOpen, CheckCircle, Users, Clock } from "lucide-react";

const fiturElearning = [
    { icon: BookOpen, title: "Materi Kuliah Online", desc: "Akses materi perkuliahan kapan saja dan di mana saja dalam format PDF, video, dan presentasi interaktif." },
    { icon: Monitor, title: "Video Conference", desc: "Kelas virtual dengan fitur video conference terintegrasi untuk perkuliahan jarak jauh secara real-time." },
    { icon: CheckCircle, title: "Quiz & Assignment", desc: "Sistem ujian online dan pengumpulan tugas yang terintegrasi dengan penilaian otomatis." },
    { icon: Users, title: "Forum Diskusi", desc: "Ruang diskusi online untuk interaksi antara mahasiswa dan dosen di luar jam perkuliahan." },
    { icon: Clock, title: "Presensi Digital", desc: "Sistem absensi digital yang terintegrasi langsung dengan sistem akademik." },
];

export default function ELearningPage() {
    return (
        <SubPageLayout
            title="E-Learning"
            subtitle="Platform pembelajaran daring Teknik Informatika"
            icon={Monitor}
            breadcrumbs={[{ label: "Akademik" }, { label: "E-Learning" }]}
        >
            <div className="card mb-8" style={{ borderLeft: "4px solid var(--primary)" }}>
                <h2 className="text-xl font-bold mb-3" style={{ color: "var(--text-dark)" }}>Platform E-Learning UNIBALE</h2>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-medium)" }}>
                    Sistem pembelajaran elektronik yang dirancang untuk mendukung proses belajar mengajar secara daring.
                    Mahasiswa dapat mengakses materi kuliah, mengerjakan tugas, mengikuti ujian, dan berdiskusi dengan
                    dosen secara online melalui platform ini.
                </p>
                <a href="#" className="btn-primary inline-flex" style={{ padding: "10px 24px", fontSize: "0.875rem" }}>Akses E-Learning →</a>
            </div>

            <h3 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>Fitur Utama</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {fiturElearning.map((f, i) => (
                    <div key={i} className="card group">
                        <div
                            className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                            style={{ background: "var(--green-50)", color: "var(--primary)" }}
                        >
                            <f.icon className="w-5 h-5" />
                        </div>
                        <h4 className="font-bold mb-2" style={{ color: "var(--text-dark)" }}>{f.title}</h4>
                        <p className="text-sm leading-relaxed" style={{ color: "var(--text-medium)" }}>{f.desc}</p>
                    </div>
                ))}
            </div>
        </SubPageLayout>
    );
}
