"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { Smartphone, Mail, MessageSquare, HelpCircle, ExternalLink } from "lucide-react";

const services = [
    { icon: Mail, nama: "Email Akademik", desc: "Setiap mahasiswa mendapatkan email resmi @student.unibale.ac.id untuk komunikasi akademik dan akses layanan Google Workspace.", aksi: "Aktivasi Email" },
    { icon: Smartphone, nama: "Aplikasi Mobile UNIBALE", desc: "Aplikasi mobile untuk melihat jadwal, KRS, KHS, informasi akademik, dan notifikasi penting langsung di smartphone.", aksi: "Download App" },
    { icon: MessageSquare, nama: "Helpdesk Online", desc: "Layanan bantuan 24/7 untuk kendala teknis, pertanyaan akademik, dan pengaduan melalui sistem tiket online.", aksi: "Buat Tiket" },
    { icon: HelpCircle, nama: "FAQ Akademik", desc: "Kumpulan pertanyaan yang sering ditanyakan beserta jawabannya seputar perkuliahan, administrasi, dan layanan kampus.", aksi: "Lihat FAQ" },
];

export default function DigitalServicePage() {
    return (
        <SubPageLayout
            title="Digital Service"
            subtitle="Layanan digital untuk mahasiswa dan dosen"
            icon={Smartphone}
            breadcrumbs={[{ label: "Layanan" }, { label: "Digital Service" }]}
        >
            <div className="grid md:grid-cols-2 gap-6">
                {services.map((s, i) => (
                    <div key={i} className="card group hover:shadow-lg transition-shadow">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--green-50)", color: "var(--primary)" }}>
                                <s.icon className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-bold mb-2" style={{ color: "var(--text-dark)" }}>{s.nama}</h3>
                                <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--text-medium)" }}>{s.desc}</p>
                                <button className="flex items-center gap-1.5 text-sm font-semibold hover:gap-2.5 transition-all" style={{ color: "var(--primary)" }}>
                                    {s.aksi} <ExternalLink className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </SubPageLayout>
    );
}
