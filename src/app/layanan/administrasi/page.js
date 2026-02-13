"use client";

import SubPageLayout from "@/components/SubPageLayout";
import { ClipboardList, FileText, Clock, CheckCircle } from "lucide-react";

const layananList = [
    { nama: "Surat Keterangan Aktif Kuliah", waktu: "1-2 hari kerja", syarat: ["KTM aktif", "Bukti pembayaran SPP terbaru"] },
    { nama: "Surat Pengantar Penelitian", waktu: "2-3 hari kerja", syarat: ["Surat permohonan bermaterai", "Proposal penelitian", "Persetujuan dosen pembimbing"] },
    { nama: "Legalisir Ijazah & Transkrip", waktu: "3-5 hari kerja", syarat: ["Fotokopi Ijazah/Transkrip", "KTM/KTP", "Materai 10.000"] },
    { nama: "Surat Keterangan Lulus", waktu: "1-2 hari kerja", syarat: ["Bukti lulus (yudisium)", "KTM"] },
    { nama: "Perubahan Data Mahasiswa", waktu: "5-7 hari kerja", syarat: ["Formulir perubahan data", "Dokumen pendukung (KTP/KK baru)", "Surat pernyataan"] },
    { nama: "Cuti Akademik", waktu: "7-14 hari kerja", syarat: ["Formulir permohonan cuti", "Surat persetujuan orang tua", "Perwalian dosen PA", "Bukti pembayaran"] },
];

export default function AdministrasiPage() {
    return (
        <SubPageLayout
            title="Layanan Administrasi"
            subtitle="Prosedur dan persyaratan layanan administrasi akademik"
            icon={ClipboardList}
            breadcrumbs={[{ label: "Layanan" }, { label: "Administrasi" }]}
        >
            <div className="space-y-4">
                {layananList.map((l, i) => (
                    <div key={i} className="card">
                        <div className="flex items-start justify-between gap-4 mb-3 flex-wrap">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "var(--green-50)", color: "var(--primary)" }}>
                                    <FileText className="w-5 h-5" />
                                </div>
                                <h3 className="font-bold" style={{ color: "var(--text-dark)" }}>{l.nama}</h3>
                            </div>
                            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium" style={{ background: "var(--green-50)", color: "var(--primary)" }}>
                                <Clock className="w-3 h-3" /> {l.waktu}
                            </span>
                        </div>
                        <div>
                            <p className="text-xs font-semibold mb-2" style={{ color: "var(--text-medium)" }}>Persyaratan:</p>
                            <div className="flex flex-wrap gap-2">
                                {l.syarat.map((s, j) => (
                                    <span key={j} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs" style={{ background: "rgba(0,0,0,0.03)", color: "var(--text-medium)" }}>
                                        <CheckCircle className="w-3 h-3" style={{ color: "var(--secondary)" }} /> {s}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <p className="text-xs italic mt-8 text-center" style={{ color: "var(--text-light)" }}>* Data bersifat placeholder — akan diperbarui dengan prosedur resmi</p>
        </SubPageLayout>
    );
}
