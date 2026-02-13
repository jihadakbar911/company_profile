"use client";

import { GraduationCap, MapPin, Phone, Mail, Instagram, Youtube, Globe } from "lucide-react";
import Link from "next/link";

const quickLinks = [
    { name: "Beranda", href: "#beranda" },
    { name: "Tentang Prodi", href: "#tentang" },
    { name: "Visi & Misi", href: "#visi-misi" },
    { name: "Keunggulan", href: "#keunggulan" },
];

const academicLinks = [
    { name: "Profil Dosen", href: "#dosen" },
    { name: "Fasilitas", href: "#fasilitas" },
    { name: "Kurikulum", href: "#" },
    { name: "Prestasi", href: "#" },
];

export default function Footer() {
    const handleLinkClick = (e, href) => {
        if (href.startsWith("#")) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    return (
        <footer className="relative overflow-hidden" style={{ background: "var(--primary-dark)" }}>
            {/* Decorative blob */}
            <div
                className="blob blob-green"
                style={{ width: 400, height: 400, top: -100, right: -100, opacity: 0.08 }}
            />

            <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                                <GraduationCap className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-lg leading-tight">Teknik Informatika</h3>
                                <p className="text-green-200 text-xs">Universitas Bale Bandung</p>
                            </div>
                        </div>
                        <p className="text-green-100/70 text-sm leading-relaxed mb-6">
                            Mencetak lulusan yang kompeten di bidang teknologi informasi dan siap
                            bersaing di era digital.
                        </p>
                        <div className="flex gap-3">
                            {[Instagram, Youtube, Globe].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-green-200 hover:bg-white/20 hover:text-white transition-all duration-300"
                                >
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-5">Navigasi</h4>
                        <ul className="space-y-3">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        onClick={(e) => handleLinkClick(e, link.href)}
                                        className="text-green-100/70 text-sm hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Academic Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-5">Akademik</h4>
                        <ul className="space-y-3">
                            {academicLinks.map((link) => (
                                <li key={link.name}>
                                    <a
                                        href={link.href}
                                        onClick={(e) => handleLinkClick(e, link.href)}
                                        className="text-green-100/70 text-sm hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-semibold mb-5">Kontak</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-green-300 mt-0.5 flex-shrink-0" />
                                <span className="text-green-100/70 text-sm">
                                    Jl. RAA Wiranatakusumah No.7, Bale Endah, Bandung, Jawa Barat
                                </span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-green-300 flex-shrink-0" />
                                <span className="text-green-100/70 text-sm">(022) 1234-5678</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-green-300 flex-shrink-0" />
                                <span className="text-green-100/70 text-sm">ti@unibale.ac.id</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-white/10 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-green-100/50 text-sm">
                            © {new Date().getFullYear()} Teknik Informatika — Universitas Bale Bandung. All rights reserved.
                        </p>
                        <p className="text-green-100/40 text-xs">
                            Company Profile Prodi Teknik Informatika
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
