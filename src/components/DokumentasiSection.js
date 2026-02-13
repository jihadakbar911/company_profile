"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Calendar, MapPin, X, Loader2 } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

export default function DokumentasiSection() {
    const [galeri, setGaleri] = useState([]);
    const [selected, setSelected] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/api/galeri")
            .then((res) => res.json())
            .then((data) => {
                setGaleri(data.galeri || []);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    };

    if (loading) {
        return (
            <section id="dokumentasi" className="section-padding">
                <div className="flex justify-center py-20">
                    <Loader2 className="w-8 h-8 animate-spin" style={{ color: "var(--primary)" }} />
                </div>
            </section>
        );
    }

    if (galeri.length === 0) return null;

    return (
        <section id="dokumentasi" className="section-padding relative">
            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                <AnimatedSection className="text-center mb-12">
                    <span
                        className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
                        style={{ background: "var(--green-50)", color: "var(--primary)" }}
                    >
                        Dokumentasi
                    </span>
                    <h2 className="section-title text-center mx-auto">
                        Dokumentasi <span className="gradient-text">Acara</span>
                    </h2>
                    <p className="section-subtitle mx-auto text-center mt-4">
                        Galeri kegiatan dan acara terbaru Program Studi Teknik Informatika UNIBALE.
                    </p>
                </AnimatedSection>

                {/* Gallery Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {galeri.map((doc, i) => (
                        <AnimatedSection key={doc.id} delay={i * 0.08} animation="scaleUp">
                            <div
                                className="card group cursor-pointer overflow-hidden"
                                onClick={() => setSelected(doc)}
                            >
                                {/* Image */}
                                <div className="aspect-video rounded-xl overflow-hidden mb-4 -mt-2 -mx-2 relative">
                                    {doc.gambar && doc.gambar !== "/uploads/placeholder.jpg" ? (
                                        <img src={doc.gambar} alt={doc.judul} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    ) : (
                                        <div className="w-full h-full gradient-green flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                                            <div className="text-center text-white">
                                                <Camera className="w-10 h-10 mx-auto mb-2 opacity-60" />
                                                <p className="text-xs opacity-50">Foto Acara</p>
                                            </div>
                                        </div>
                                    )}
                                    {/* Category badge */}
                                    <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1.5 backdrop-blur-sm">
                                        <Camera className="w-3 h-3" />
                                        {doc.kategori}
                                    </div>
                                </div>

                                <h3 className="text-base font-bold mb-2 line-clamp-2 group-hover:text-green-700 transition-colors" style={{ color: "var(--text-dark)" }}>
                                    {doc.judul}
                                </h3>
                                <div className="flex items-center gap-4 text-xs" style={{ color: "var(--text-light)" }}>
                                    <span className="flex items-center gap-1">
                                        <Calendar className="w-3 h-3" />
                                        {formatDate(doc.tanggal)}
                                    </span>
                                </div>
                                {doc.keterangan && (
                                    <p className="text-xs mt-2 line-clamp-2" style={{ color: "var(--text-medium)" }}>{doc.keterangan}</p>
                                )}
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selected && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                        style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
                        onClick={() => setSelected(null)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                            className="relative w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl bg-white"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Image */}
                            {selected.gambar && selected.gambar !== "/uploads/placeholder.jpg" ? (
                                <img src={selected.gambar} alt={selected.judul} className="w-full aspect-video object-cover" />
                            ) : (
                                <div className="aspect-video gradient-green flex items-center justify-center">
                                    <div className="text-center text-white">
                                        <Camera className="w-16 h-16 mx-auto mb-3 opacity-60" />
                                        <p className="text-lg font-semibold opacity-80">Foto Dokumentasi</p>
                                        <p className="text-sm opacity-50">Upload foto via Admin Panel</p>
                                    </div>
                                </div>
                            )}

                            {/* Info */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2" style={{ color: "var(--text-dark)" }}>
                                    {selected.judul}
                                </h3>
                                {selected.keterangan && (
                                    <p className="text-sm mb-3" style={{ color: "var(--text-medium)" }}>
                                        {selected.keterangan}
                                    </p>
                                )}
                                <div className="flex items-center gap-4 text-xs" style={{ color: "var(--text-light)" }}>
                                    <span className="flex items-center gap-1">
                                        <Calendar className="w-3 h-3" />
                                        {formatDate(selected.tanggal)}
                                    </span>
                                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-full" style={{ background: "var(--green-50)", color: "var(--primary)" }}>
                                        {selected.kategori}
                                    </span>
                                </div>
                            </div>

                            {/* Close button */}
                            <button
                                onClick={() => setSelected(null)}
                                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
