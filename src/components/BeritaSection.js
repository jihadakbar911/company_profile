"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Calendar,
    User,
    ArrowRight,
    Newspaper,
    Search,
    X,
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";

export default function BeritaSection() {
    const [berita, setBerita] = useState([]);
    const [categories, setCategories] = useState([]);
    const [activeTipe, setActiveTipe] = useState("semua");
    const [activeKategori, setActiveKategori] = useState("semua");
    const [activeArsip, setActiveArsip] = useState("semua");
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(true);

    const fetchBerita = useCallback(async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (activeTipe !== "semua") params.set("tipe", activeTipe);
            if (activeKategori !== "semua") params.set("kategori", activeKategori);
            if (activeArsip !== "semua") params.set("arsip", activeArsip);
            if (searchQuery.trim()) params.set("search", searchQuery.trim());

            const res = await fetch(`/api/berita?${params.toString()}`);
            const data = await res.json();
            setBerita(data.berita || []);
            setCategories(data.categories || []);
        } catch (err) {
            console.error("Gagal fetch berita:", err);
        } finally {
            setLoading(false);
        }
    }, [activeTipe, activeKategori, activeArsip, searchQuery]);

    useEffect(() => {
        const debounce = setTimeout(() => fetchBerita(), 300);
        return () => clearTimeout(debounce);
    }, [fetchBerita]);

    const formatDate = (dateStr) => {
        return new Date(dateStr).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    const isUpcoming = (dateStr) => {
        return new Date(dateStr) >= new Date(new Date().toISOString().split("T")[0]);
    };

    const clearFilters = () => {
        setActiveTipe("semua");
        setActiveKategori("semua");
        setActiveArsip("semua");
        setSearchQuery("");
    };

    const hasActiveFilters =
        activeTipe !== "semua" ||
        activeKategori !== "semua" ||
        activeArsip !== "semua" ||
        searchQuery.trim() !== "";

    const selectStyle = {
        appearance: "none",
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 12px center",
        paddingRight: "36px",
    };

    return (
        <section id="berita" className="section-padding relative" style={{ background: "var(--green-50)" }}>
            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                {/* Header */}
                <AnimatedSection className="text-center mb-12">
                    <span
                        className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
                        style={{ background: "var(--green-100)", color: "var(--primary)" }}
                    >
                        Berita & Kegiatan
                    </span>
                    <h2 className="section-title text-center mx-auto">
                        Kegiatan <span className="gradient-text">Terbaru</span>
                    </h2>
                    <p className="section-subtitle mx-auto text-center mt-4">
                        Informasi terkini mengenai kegiatan dosen dan mahasiswa Teknik Informatika.
                    </p>
                </AnimatedSection>

                {/* Search & Filter Bar */}
                <AnimatedSection delay={0.1} className="mb-10">
                    <div className="card" style={{ padding: "1.5rem" }}>
                        {/* Search */}
                        <div className="relative mb-4">
                            <Search
                                className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5"
                                style={{ color: "var(--text-light)" }}
                            />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari berita berdasarkan judul, deskripsi, atau penulis..."
                                className="w-full pl-12 pr-12 py-3.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all"
                            />
                            {searchQuery && (
                                <button
                                    onClick={() => setSearchQuery("")}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 transition-colors"
                                >
                                    <X className="w-4 h-4" style={{ color: "var(--text-light)" }} />
                                </button>
                            )}
                        </div>

                        {/* Dropdowns Row */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {/* Tipe Dropdown */}
                            <div>
                                <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--text-medium)" }}>
                                    Tipe Kegiatan
                                </label>
                                <select
                                    value={activeTipe}
                                    onChange={(e) => setActiveTipe(e.target.value)}
                                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all bg-white cursor-pointer"
                                    style={selectStyle}
                                >
                                    <option value="semua">Semua Tipe</option>
                                    <option value="dosen">📚 Kegiatan Dosen</option>
                                    <option value="mahasiswa">🎓 Kegiatan Mahasiswa</option>
                                </select>
                            </div>

                            {/* Kategori Dropdown */}
                            <div>
                                <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--text-medium)" }}>
                                    Kategori
                                </label>
                                <select
                                    value={activeKategori}
                                    onChange={(e) => setActiveKategori(e.target.value)}
                                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all bg-white cursor-pointer"
                                    style={selectStyle}
                                >
                                    <option value="semua">Semua Kategori</option>
                                    {categories.map((cat) => (
                                        <option key={cat} value={cat}>
                                            {cat}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Arsip Dropdown */}
                            <div>
                                <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--text-medium)" }}>
                                    Arsip
                                </label>
                                <select
                                    value={activeArsip}
                                    onChange={(e) => setActiveArsip(e.target.value)}
                                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 transition-all bg-white cursor-pointer"
                                    style={selectStyle}
                                >
                                    <option value="semua">Semua Waktu</option>
                                    <option value="mendatang">🗓️ Mendatang</option>
                                    <option value="berlalu">📁 Sudah Berlalu</option>
                                </select>
                            </div>
                        </div>

                        {/* Active Filters Indicator */}
                        {hasActiveFilters && (
                            <div className="flex items-center justify-between mt-4 pt-3" style={{ borderTop: "1px solid rgba(0,0,0,0.06)" }}>
                                <span className="text-xs" style={{ color: "var(--text-light)" }}>
                                    Menampilkan <strong>{berita.length}</strong> hasil
                                    {searchQuery && <> untuk &ldquo;<strong>{searchQuery}</strong>&rdquo;</>}
                                </span>
                                <button
                                    onClick={clearFilters}
                                    className="text-xs font-medium px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors flex items-center gap-1.5"
                                    style={{ color: "#DC2626" }}
                                >
                                    <X className="w-3 h-3" />
                                    Reset Filter
                                </button>
                            </div>
                        )}
                    </div>
                </AnimatedSection>

                {/* News Grid */}
                {loading ? (
                    <div className="text-center py-12">
                        <div
                            className="w-8 h-8 border-3 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto"
                            style={{ borderWidth: 3 }}
                        />
                        <p className="mt-4 text-sm" style={{ color: "var(--text-medium)" }}>Memuat berita...</p>
                    </div>
                ) : (
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={`${activeTipe}-${activeKategori}-${activeArsip}-${searchQuery}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {berita.length === 0 ? (
                                <div className="col-span-full text-center py-16">
                                    <Newspaper className="w-14 h-14 mx-auto mb-4" style={{ color: "var(--text-light)" }} />
                                    <p className="text-lg font-semibold mb-2" style={{ color: "var(--text-dark)" }}>
                                        Tidak ada berita ditemukan
                                    </p>
                                    <p className="text-sm mb-6" style={{ color: "var(--text-medium)" }}>
                                        Coba ubah filter atau kata kunci pencarian Anda.
                                    </p>
                                    {hasActiveFilters && (
                                        <button onClick={clearFilters} className="btn-secondary" style={{ fontSize: "0.875rem", padding: "10px 20px" }}>
                                            Reset Filter
                                        </button>
                                    )}
                                </div>
                            ) : (
                                berita.map((item, i) => (
                                    <motion.div
                                        key={item.id}
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.06, duration: 0.4 }}
                                    >
                                        <div className="card h-full group cursor-pointer">
                                            {/* Image placeholder */}
                                            <div
                                                className="w-full h-44 rounded-xl mb-5 overflow-hidden flex items-center justify-center relative"
                                                style={{ background: "linear-gradient(135deg, var(--green-100), var(--green-200))" }}
                                            >
                                                <Newspaper className="w-10 h-10" style={{ color: "var(--primary)", opacity: 0.3 }} />
                                                {isUpcoming(item.tanggal) && (
                                                    <span
                                                        className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-xs font-bold text-white"
                                                        style={{ background: "var(--secondary)" }}
                                                    >
                                                        Mendatang
                                                    </span>
                                                )}
                                            </div>

                                            {/* Badges */}
                                            <div className="flex items-center gap-2 mb-3 flex-wrap">
                                                <span
                                                    className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold"
                                                    style={{
                                                        background: item.tipe === "dosen" ? "rgba(27,94,32,0.1)" : "rgba(76,175,80,0.1)",
                                                        color: item.tipe === "dosen" ? "var(--primary)" : "var(--secondary)",
                                                    }}
                                                >
                                                    {item.tipe === "dosen" ? "📚 Dosen" : "🎓 Mahasiswa"}
                                                </span>
                                                <span
                                                    className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium"
                                                    style={{ background: "rgba(0,0,0,0.04)", color: "var(--text-medium)" }}
                                                >
                                                    {item.kategori}
                                                </span>
                                            </div>

                                            {/* Title */}
                                            <h3
                                                className="text-lg font-bold mb-3 leading-snug group-hover:text-green-700 transition-colors duration-300"
                                                style={{ color: "var(--text-dark)" }}
                                            >
                                                {item.judul}
                                            </h3>

                                            {/* Description */}
                                            <p
                                                className="text-sm leading-relaxed mb-4"
                                                style={{
                                                    color: "var(--text-medium)",
                                                    display: "-webkit-box",
                                                    WebkitLineClamp: 3,
                                                    WebkitBoxOrient: "vertical",
                                                    overflow: "hidden",
                                                }}
                                            >
                                                {item.deskripsi}
                                            </p>

                                            {/* Meta */}
                                            <div className="flex items-center justify-between text-xs pt-4 border-t border-gray-100">
                                                <div className="flex items-center gap-4">
                                                    <span className="flex items-center gap-1.5" style={{ color: "var(--text-light)" }}>
                                                        <Calendar className="w-3.5 h-3.5" />
                                                        {formatDate(item.tanggal)}
                                                    </span>
                                                    <span className="flex items-center gap-1.5" style={{ color: "var(--text-light)" }}>
                                                        <User className="w-3.5 h-3.5" />
                                                        {item.penulis}
                                                    </span>
                                                </div>
                                                <ArrowRight
                                                    className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                                                    style={{ color: "var(--primary)" }}
                                                />
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </motion.div>
                    </AnimatePresence>
                )}
            </div>
        </section>
    );
}
