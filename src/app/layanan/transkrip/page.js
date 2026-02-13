"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { FileText, AlertCircle } from "lucide-react";

const steps = [
    { step: 1, title: "Login ke Portal SIAKAD", desc: "Masuk ke portal SIAKAD menggunakan NIM dan password." },
    { step: 2, title: "Pilih Menu Permohonan Transkrip", desc: "Navigasi ke menu Layanan > Permohonan Transkrip Nilai." },
    { step: 3, title: "Isi Formulir Permohonan", desc: "Lengkapi data permohonan termasuk keperluan dan jumlah salinan." },
    { step: 4, title: "Upload Bukti Pembayaran", desc: "Unggah bukti pembayaran biaya cetak transkrip (Rp 25.000/lembar)." },
    { step: 5, title: "Verifikasi Akademik", desc: "Permohonan diverifikasi oleh bagian akademik (1-2 hari kerja)." },
    { step: 6, title: "Pengambilan Transkrip", desc: "Ambil transkrip di Tata Usaha Fakultas Teknik sesuai jadwal." },
];

export default function TranskripPage() {
    return (
        <SubPageLayout
            title="Permohonan Transkrip"
            subtitle="Prosedur permohonan cetak transkrip nilai"
            icon={FileText}
            breadcrumbs={[{ label: "Layanan" }, { label: "Permohonan Transkrip" }]}
        >
            <div className="card mb-8 flex items-start gap-3" style={{ background: "var(--green-50)", borderLeft: "4px solid var(--primary)" }}>
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "var(--primary)" }} />
                <div>
                    <p className="text-sm font-semibold mb-1" style={{ color: "var(--primary)" }}>Informasi Penting</p>
                    <p className="text-sm" style={{ color: "var(--text-medium)" }}>
                        Permohonan transkrip memerlukan waktu 3-5 hari kerja. Pastikan seluruh persyaratan sudah lengkap sebelum mengajukan permohonan.
                    </p>
                </div>
            </div>
            <h2 className="text-lg font-bold mb-6" style={{ color: "var(--text-dark)" }}>Langkah-langkah Permohonan</h2>
            <div className="relative max-w-2xl">
                <div className="absolute left-6 top-0 bottom-0 w-0.5" style={{ background: "var(--green-200)" }} />
                <div className="space-y-6">
                    {steps.map((s) => (
                        <div key={s.step} className="relative pl-16">
                            <div className="absolute left-3 top-1 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: "var(--primary)" }}>{s.step}</div>
                            <div className="card" style={{ padding: "1.25rem" }}>
                                <h3 className="font-bold mb-1" style={{ color: "var(--text-dark)" }}>{s.title}</h3>
                                <p className="text-sm" style={{ color: "var(--text-medium)" }}>{s.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <p className="text-xs italic mt-8 text-center" style={{ color: "var(--text-light)" }}>* Prosedur bersifat placeholder — akan diperbarui dengan data resmi</p>
        </SubPageLayout>
    );
}
