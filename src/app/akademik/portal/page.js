"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { ExternalLink, LogIn } from "lucide-react";

const portalLinks = [
    { nama: "SIAKAD", desc: "Sistem Informasi Akademik untuk KRS, KHS, dan transkrip nilai", url: "#" },
    { nama: "E-Learning", desc: "Platform pembelajaran online dan materi kuliah", url: "/akademik/e-learning" },
    { nama: "PMB Online", desc: "Pendaftaran Mahasiswa Baru secara online", url: "#" },
    { nama: "Tracer Study", desc: "Survei lulusan untuk evaluasi dan peningkatan kualitas", url: "#" },
    { nama: "Repository", desc: "Arsip digital skripsi dan penelitian mahasiswa", url: "#" },
    { nama: "Helpdesk IT", desc: "Layanan bantuan teknis untuk mahasiswa dan dosen", url: "#" },
];

export default function PortalPage() {
    return (
        <SubPageLayout
            title="Portal"
            subtitle="Akses cepat ke berbagai sistem informasi akademik"
            icon={LogIn}
            breadcrumbs={[{ label: "Akademik" }, { label: "Portal" }]}
        >
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {portalLinks.map((p, i) => (
                    <a key={i} href={p.url} className="card group hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-lg font-bold group-hover:text-green-700 transition-colors" style={{ color: "var(--text-dark)" }}>{p.nama}</h3>
                                <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-60 transition-opacity" />
                            </div>
                            <p className="text-sm" style={{ color: "var(--text-medium)" }}>{p.desc}</p>
                        </div>
                        <div className="mt-4 pt-3" style={{ borderTop: "1px solid rgba(0,0,0,0.04)" }}>
                            <span className="text-xs font-semibold flex items-center gap-1" style={{ color: "var(--primary)" }}>
                                Akses Portal <ExternalLink className="w-3 h-3" />
                            </span>
                        </div>
                    </a>
                ))}
            </div>
        </SubPageLayout>
    );
}
