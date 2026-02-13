"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { Shield, CheckCircle, AlertTriangle, Lock, Eye, Server } from "lucide-react";

const prosedur = [
    { icon: Lock, title: "Keamanan Akun", items: ["Gunakan password minimal 12 karakter dengan kombinasi huruf, angka, dan simbol", "Aktifkan Two-Factor Authentication (2FA) pada SIAKAD dan email", "Jangan bagikan kredensial login kepada siapa pun", "Ganti password secara berkala setiap 3 bulan"] },
    { icon: Server, title: "Keamanan Laboratorium", items: ["Login menggunakan akun pribadi, jangan menggunakan akun bersama", "Logout dari semua sesi setelah selesai menggunakan komputer lab", "Dilarang menginstal software tanpa izin administrator lab", "Laporkan kerusakan atau aktivitas mencurigakan ke admin lab"] },
    { icon: Eye, title: "Keamanan Data", items: ["Backup data tugas dan proyek secara berkala ke cloud storage", "Jangan menyimpan data sensitif di komputer publik", "Gunakan enkripsi untuk file yang bersifat rahasia", "Patuhi kebijakan privasi data mahasiswa dan dosen"] },
    { icon: AlertTriangle, title: "Pelaporan Insiden", items: ["Laporkan insiden keamanan melalui Helpdesk IT", "Dokumentasikan kronologi kejadian secara detail", "Jangan menghapus bukti digital sebelum dilaporkan", "Tim IT akan merespons dalam maksimal 1x24 jam"] },
];

export default function KeamananPage() {
    return (
        <SubPageLayout
            title="Prosedur Keamanan"
            subtitle="Panduan keamanan informasi untuk civitas akademika"
            icon={Shield}
            breadcrumbs={[{ label: "Layanan" }, { label: "Prosedur Keamanan" }]}
        >
            <div className="grid md:grid-cols-2 gap-6">
                {prosedur.map((p, i) => (
                    <div key={i} className="card">
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "var(--green-50)", color: "var(--primary)" }}>
                                <p.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-lg font-bold" style={{ color: "var(--text-dark)" }}>{p.title}</h3>
                        </div>
                        <ul className="space-y-3">
                            {p.items.map((item, j) => (
                                <li key={j} className="flex items-start gap-2.5 text-sm" style={{ color: "var(--text-medium)" }}>
                                    <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "var(--secondary)" }} />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </SubPageLayout>
    );
}
