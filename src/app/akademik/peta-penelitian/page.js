"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { Map, Cpu, Database, Globe, Code, Shield } from "lucide-react";

const jalurPenelitian = [
    { icon: Cpu, nama: "Artificial Intelligence", topik: ["Machine Learning", "Deep Learning", "Natural Language Processing", "Computer Vision", "Robotics"], warna: "#1B5E20" },
    { icon: Database, nama: "Data Science & Analytics", topik: ["Big Data", "Data Mining", "Business Intelligence", "Predictive Analytics", "Data Visualization"], warna: "#2E7D32" },
    { icon: Code, nama: "Software Engineering", topik: ["Software Architecture", "Agile Methods", "DevOps", "Cloud Computing", "Microservices"], warna: "#388E3C" },
    { icon: Globe, nama: "Internet of Things", topik: ["Smart Home", "Smart Agriculture", "Wearable Devices", "Embedded Systems", "Sensor Networks"], warna: "#43A047" },
    { icon: Shield, nama: "Cyber Security", topik: ["Network Security", "Cryptography", "Digital Forensics", "Ethical Hacking", "Malware Analysis"], warna: "#4CAF50" },
];

export default function PetaPenelitianPage() {
    return (
        <SubPageLayout
            title="Peta Jalur Penelitian"
            subtitle="Roadmap bidang penelitian yang dikembangkan di prodi"
            icon={Map}
            breadcrumbs={[{ label: "Akademik" }, { label: "Peta Jalur Penelitian" }]}
        >
            <div className="relative">
                <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5" style={{ background: "var(--green-200)" }} />
                <div className="space-y-8">
                    {jalurPenelitian.map((jalur, i) => (
                        <div key={i} className="md:pl-20 relative">
                            <div className="hidden md:flex absolute left-5 top-6 w-7 h-7 rounded-full items-center justify-center border-4 border-white shadow-md" style={{ background: jalur.warna }}>
                                <jalur.icon className="w-3.5 h-3.5 text-white" />
                            </div>
                            <div className="card group hover:shadow-lg transition-shadow">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: jalur.warna }}>
                                        <jalur.icon className="w-5 h-5 text-white" />
                                    </div>
                                    <h3 className="text-lg font-bold" style={{ color: "var(--text-dark)" }}>{jalur.nama}</h3>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {jalur.topik.map((t, j) => (
                                        <span key={j} className="px-3 py-1.5 rounded-lg text-xs font-medium" style={{ background: "var(--green-50)", color: "var(--text-medium)" }}>{t}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <p className="text-xs italic mt-8 text-center" style={{ color: "var(--text-light)" }}>* Data bersifat placeholder — akan diperbarui dengan peta penelitian resmi prodi</p>
        </SubPageLayout>
    );
}
