"use client";

import SubPageLayout from "@/components/SubPageLayout";
import AnimatedSection from "@/components/AnimatedSection";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

const contactInfo = [
    {
        icon: MapPin,
        title: "Alamat",
        info: "Jl. RAA Wiranatakusumah No.7, Bale Endah, Bandung, Jawa Barat",
    },
    {
        icon: Phone,
        title: "Telepon",
        info: "(022) 1234-5678",
    },
    {
        icon: Mail,
        title: "Email",
        info: "ti@unibale.ac.id",
    },
    {
        icon: Clock,
        title: "Jam Operasional",
        info: "Senin - Jumat, 08:00 - 16:00 WIB",
    },
];

export default function KontakPage() {
    return (
        <SubPageLayout
            title="Hubungi Kami"
            subtitle="Punya pertanyaan? Jangan ragu untuk menghubungi kami"
            icon={Mail}
            breadcrumbs={[
                { label: "Kontak" },
            ]}
        >
            <div className="grid lg:grid-cols-5 gap-8">
                {/* Contact Info */}
                <AnimatedSection className="lg:col-span-2" delay={0.1}>
                    <div className="space-y-6">
                        {contactInfo.map((item, i) => (
                            <div key={i} className="flex items-start gap-4">
                                <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                                    style={{ background: "var(--green-50)", color: "var(--primary)" }}
                                >
                                    <item.icon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-sm mb-1" style={{ color: "var(--text-dark)" }}>
                                        {item.title}
                                    </h4>
                                    <p className="text-sm" style={{ color: "var(--text-medium)" }}>
                                        {item.info}
                                    </p>
                                </div>
                            </div>
                        ))}
                        <p className="text-xs italic" style={{ color: "var(--text-light)" }}>
                            * Alamat & kontak placeholder — silakan perbarui
                        </p>
                    </div>

                    {/* Google Maps Placeholder */}
                    <div className="mt-8 rounded-2xl overflow-hidden border border-gray-200 aspect-[4/3]">
                        <div className="w-full h-full gradient-green flex items-center justify-center">
                            <div className="text-center text-white">
                                <MapPin className="w-12 h-12 mx-auto mb-3 opacity-80" />
                                <p className="text-sm font-semibold opacity-90">Google Maps</p>
                                <p className="text-xs opacity-60">Embed peta lokasi kampus</p>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>

                {/* Contact Form */}
                <AnimatedSection className="lg:col-span-3" delay={0.2} animation="fadeRight">
                    <div className="card">
                        <h3 className="text-xl font-bold mb-6" style={{ color: "var(--text-dark)" }}>
                            Kirim Pesan
                        </h3>
                        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid md:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-dark)" }}>
                                        Nama Lengkap
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Masukkan nama"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-dark)" }}>
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="Masukkan email"
                                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-dark)" }}>
                                    Subjek
                                </label>
                                <input
                                    type="text"
                                    placeholder="Subjek pesan"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-dark)" }}>
                                    Pesan
                                </label>
                                <textarea
                                    rows={5}
                                    placeholder="Tulis pesan Anda..."
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all resize-none"
                                />
                            </div>
                            <button type="submit" className="btn-primary w-full justify-center">
                                <span className="flex items-center gap-2">
                                    <Send className="w-4 h-4" />
                                    Kirim Pesan
                                </span>
                            </button>
                        </form>
                    </div>
                </AnimatedSection>
            </div>
        </SubPageLayout>
    );
}
