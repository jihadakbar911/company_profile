"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Menu,
    X,
    GraduationCap,
    ChevronDown,
    ChevronRight,
    BookOpen,
    Briefcase,
    HeadphonesIcon,
    Newspaper,
    ExternalLink,
} from "lucide-react";
import Link from "next/link";

/* ===== NAV STRUCTURE ===== */
const navItems = [
    {
        name: "Profil Jurusan",
        icon: BookOpen,
        children: [
            { name: "Kelompok Keahlian", href: "/profil/kelompok-keahlian" },
            {
                name: "Publikasi",
                children: [
                    { name: "Digital Library", href: "/profil/publikasi/digital-library" },
                    { name: "Jurnal Online Informatika", href: "/profil/publikasi/jurnal-online" },
                    { name: "PDDIKTI", href: "/profil/publikasi/pddikti" },
                    { name: "SINTA", href: "/profil/publikasi/sinta" },
                ],
            },
            { name: "Sejarah", href: "/profil/sejarah" },
            { name: "Staff (Dosen)", href: "/profil/dosen" },
            { name: "Struktur Organisasi", href: "/profil/struktur-organisasi" },
            { name: "Visi, Misi, Tujuan dan Sasaran", href: "/profil/visi-misi" },
        ],
    },
    {
        name: "Akademik",
        icon: Briefcase,
        children: [
            { name: "E-Learning", href: "/akademik/e-learning" },
            { name: "Kalender", href: "/akademik/kalender" },
            {
                name: "Kurikulum",
                children: [
                    { name: "Kurikulum OBE 2022", href: "/akademik/kurikulum/obe-2022" },
                    { name: "Kurikulum OBE 2022 (Tinjauan 2024)", href: "/akademik/kurikulum/tinjauan-2024" },
                ],
            },
            {
                name: "Pedoman",
                children: [
                    { name: "Pedoman Akademik", href: "/akademik/pedoman/akademik" },
                    { name: "Petunjuk Teknis KP", href: "/akademik/pedoman/kp" },
                    { name: "Petunjuk Teknis MBKM", href: "/akademik/pedoman/mbkm" },
                    { name: "Petunjuk Teknis Sempro", href: "/akademik/pedoman/sempro" },
                    { name: "Petunjuk Teknis TA (Artikel Ilmiah)", href: "/akademik/pedoman/ta-artikel" },
                    { name: "Petunjuk Teknis TA (Skripsi)", href: "/akademik/pedoman/ta-skripsi" },
                ],
            },
            { name: "Peta Jalur Penelitian", href: "/akademik/peta-penelitian" },
            { name: "Portal", href: "/akademik/portal" },
            { name: "Profil dan Capaian Pembelajaran Lulusan", href: "/akademik/cpl" },
        ],
    },
    {
        name: "Layanan",
        icon: HeadphonesIcon,
        children: [
            { name: "Alumni", href: "/layanan/alumni" },
            { name: "Digital Service", href: "/layanan/digital-service" },
            { name: "Laboratorium (SOP)", href: "/layanan/laboratorium" },
            { name: "Layanan Administrasi", href: "/layanan/administrasi" },
            { name: "Permohonan Transkrip", href: "/layanan/transkrip" },
            { name: "Prosedur Keamanan", href: "/layanan/keamanan" },
            { name: "Sidang", href: "/layanan/sidang" },
        ],
    },
    {
        name: "Berita",
        icon: Newspaper,
        href: "/#berita",
    },
    {
        name: "Kontak",
        icon: ExternalLink,
        href: "/kontak",
    },
];

/* ===== navigation helper ===== */
function navigateTo(href, router) {
    if (!href) return;
    // Hash link on home page — scroll if already on page, else navigate
    if (href.startsWith("/#")) {
        const hash = href.slice(1); // e.g. #tentang
        if (window.location.pathname === "/") {
            const el = document.querySelector(hash);
            if (el) el.scrollIntoView({ behavior: "smooth" });
        } else {
            window.location.href = href;
        }
        return;
    }
    // Same-page hash
    if (href.startsWith("#")) {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
        return;
    }
    // Normal page link
    window.location.href = href;
}

/* ===== DESKTOP DROPDOWN ITEM ===== */
function DesktopSubItem({ item }) {
    const [subOpen, setSubOpen] = useState(false);
    const timeoutRef = useRef(null);

    const enter = () => {
        clearTimeout(timeoutRef.current);
        setSubOpen(true);
    };
    const leave = () => {
        timeoutRef.current = setTimeout(() => setSubOpen(false), 120);
    };

    if (!item.children) {
        return (
            <a
                href={item.href}
                onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.href);
                }}
                className="group/item flex items-center gap-3 px-4 py-2.5 rounded-lg mx-1.5 text-sm transition-all duration-200 hover:bg-gradient-to-r hover:from-green-50 hover:to-transparent"
                style={{ color: "var(--text-dark)" }}
            >
                <span className="w-1.5 h-1.5 rounded-full bg-green-300 opacity-0 group-hover/item:opacity-100 transition-opacity flex-shrink-0" />
                <span className="group-hover/item:text-green-700 transition-colors">{item.name}</span>
            </a>
        );
    }

    return (
        <div className="relative" onMouseEnter={enter} onMouseLeave={leave}>
            <button
                onClick={() => item.href && navigateTo(item.href)}
                className="group/item flex items-center justify-between gap-3 w-full px-4 py-2.5 rounded-lg mx-1.5 text-sm transition-all duration-200 hover:bg-gradient-to-r hover:from-green-50 hover:to-transparent cursor-default"
                style={{ color: subOpen ? "var(--primary)" : "var(--text-dark)" }}
            >
                <span className="flex items-center gap-3">
                    <span
                        className="w-1.5 h-1.5 rounded-full transition-all flex-shrink-0"
                        style={{
                            background: subOpen ? "var(--primary)" : "rgba(74,222,128,0.5)",
                            opacity: subOpen ? 1 : 0,
                        }}
                    />
                    <span>{item.name}</span>
                </span>
                <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            </button>

            <AnimatePresence>
                {subOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: -6, scale: 0.97 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -6, scale: 0.97 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                        className="absolute left-full top-0 pl-2 z-50"
                        style={{ minWidth: 260 }}
                    >
                        <div
                            className="rounded-2xl shadow-2xl shadow-green-900/8 border py-2 overflow-hidden"
                            style={{
                                background: "rgba(255,255,255,0.98)",
                                backdropFilter: "blur(20px)",
                                borderColor: "rgba(0,0,0,0.05)",
                            }}
                        >
                            <div className="px-4 py-2 mb-1">
                                <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: "var(--text-light)" }}>
                                    {item.name}
                                </span>
                            </div>
                            {item.children.map((sub, j) => (
                                <a
                                    key={j}
                                    href={sub.href}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        navigateTo(sub.href);
                                    }}
                                    className="group/sub flex items-center gap-3 px-4 py-2.5 rounded-lg mx-1.5 text-sm transition-all duration-200 hover:bg-gradient-to-r hover:from-green-50 hover:to-transparent"
                                    style={{ color: "var(--text-dark)" }}
                                >
                                    <span className="w-1 h-1 rounded-full bg-green-300 opacity-0 group-hover/sub:opacity-100 transition-opacity flex-shrink-0" />
                                    <span className="group-hover/sub:text-green-700 transition-colors">{sub.name}</span>
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

/* ===== DESKTOP DROPDOWN ===== */
function DesktopDropdown({ item, isScrolled, onDropdownChange }) {
    const [open, setOpen] = useState(false);
    const timeoutRef = useRef(null);

    const enter = () => {
        clearTimeout(timeoutRef.current);
        setOpen(true);
        onDropdownChange?.(true);
    };
    const leave = () => {
        timeoutRef.current = setTimeout(() => {
            setOpen(false);
            onDropdownChange?.(false);
        }, 120);
    };

    if (!item.children) {
        return (
            <a
                href={item.href}
                onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.href);
                }}
                className="relative px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 hover:bg-green-50/80"
                style={{ color: isScrolled ? "var(--text-dark)" : "rgba(255,255,255,0.9)" }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--primary)")}
                onMouseLeave={(e) =>
                    (e.currentTarget.style.color = isScrolled ? "var(--text-dark)" : "rgba(255,255,255,0.9)")
                }
            >
                {item.name}
            </a>
        );
    }

    return (
        <div className="relative" onMouseEnter={enter} onMouseLeave={leave}>
            <button
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 hover:bg-green-50/80"
                style={{
                    color: open
                        ? "var(--primary)"
                        : isScrolled
                            ? "var(--text-dark)"
                            : "rgba(255,255,255,0.9)",
                }}
            >
                {item.name}
                <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                    style={{ opacity: 0.7 }}
                />
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.97 }}
                        transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-3 z-50"
                        style={{ minWidth: 260 }}
                    >
                        {/* Pointer triangle */}
                        <div
                            className="absolute top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 rounded-sm"
                            style={{
                                background: "rgba(255,255,255,0.98)",
                                boxShadow: "-1px -1px 2px rgba(0,0,0,0.04)",
                            }}
                        />
                        <div
                            className="rounded-2xl shadow-2xl shadow-green-900/8 border"
                            style={{
                                background: "rgba(255,255,255,0.98)",
                                backdropFilter: "blur(20px)",
                                borderColor: "rgba(0,0,0,0.05)",
                            }}
                        >
                            {/* Dropdown header */}
                            <div
                                className="px-5 py-3 flex items-center gap-3 rounded-t-2xl"
                                style={{
                                    borderBottom: "1px solid rgba(0,0,0,0.04)",
                                    background: "linear-gradient(135deg, var(--green-50), transparent)",
                                }}
                            >
                                {item.icon && <item.icon className="w-4 h-4" style={{ color: "var(--primary)" }} />}
                                <span className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--primary)" }}>
                                    {item.name}
                                </span>
                            </div>

                            {/* Items */}
                            <div className="py-2">
                                {item.children.map((child, i) => (
                                    <DesktopSubItem key={i} item={child} />
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

/* ===== MOBILE ACCORDION ===== */
function MobileAccordion({ item, onClose }) {
    const [open, setOpen] = useState(false);

    if (!item.children) {
        return (
            <a
                href={item.href}
                onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.href);
                    onClose();
                }}
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-[15px] font-semibold transition-all duration-300 hover:bg-green-50 active:scale-[0.98]"
                style={{ color: "var(--text-dark)" }}
            >
                {item.icon && <item.icon className="w-5 h-5" style={{ color: "var(--primary)" }} />}
                {item.name}
            </a>
        );
    }

    return (
        <div>
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-[15px] font-semibold transition-all duration-300 hover:bg-green-50"
                style={{ color: open ? "var(--primary)" : "var(--text-dark)" }}
            >
                <span className="flex items-center gap-3">
                    {item.icon && (
                        <item.icon
                            className="w-5 h-5"
                            style={{ color: open ? "var(--primary)" : "var(--text-medium)" }}
                        />
                    )}
                    {item.name}
                </span>
                <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                />
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                        className="overflow-hidden"
                    >
                        <div
                            className="ml-5 pl-4 my-1 space-y-0.5"
                            style={{ borderLeft: "2px solid var(--green-200)" }}
                        >
                            {item.children.map((child, i) => (
                                <MobileSubAccordion key={i} item={child} onClose={onClose} />
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function MobileSubAccordion({ item, onClose }) {
    const [open, setOpen] = useState(false);

    if (!item.children) {
        return (
            <a
                href={item.href}
                onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.href);
                    onClose();
                }}
                className="block px-3 py-2.5 rounded-lg text-sm transition-all duration-200 hover:bg-green-50 active:scale-[0.98]"
                style={{ color: "var(--text-medium)" }}
            >
                {item.name}
            </a>
        );
    }

    return (
        <div>
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all duration-200 hover:bg-green-50"
                style={{ color: open ? "var(--primary)" : "var(--text-medium)" }}
            >
                {item.name}
                <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                />
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                    >
                        <div
                            className="ml-3 pl-3 my-0.5 space-y-0.5"
                            style={{ borderLeft: "2px solid var(--green-100)" }}
                        >
                            {item.children.map((sub, j) => (
                                <a
                                    key={j}
                                    href={sub.href}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        navigateTo(sub.href);
                                        onClose();
                                    }}
                                    className="block px-3 py-2 rounded-lg text-[13px] transition-all duration-200 hover:bg-green-50"
                                    style={{ color: "var(--text-light)" }}
                                >
                                    {sub.name}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

/* ===== MAIN NAVBAR ===== */
export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isHidden, setIsHidden] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const handleScroll = () => {
            const currentY = window.scrollY;
            setIsScrolled(currentY > 20);
            // Auto-hide: hide on scroll down, show on scroll up
            // But don't hide if a dropdown is open
            if (!isDropdownOpen) {
                if (currentY > lastScrollY.current && currentY > 100) {
                    setIsHidden(true);
                } else {
                    setIsHidden(false);
                }
            }
            lastScrollY.current = currentY;
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isDropdownOpen]);

    // Lock body scroll on mobile menu open
    useEffect(() => {
        document.body.style.overflow = isMobileOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [isMobileOpen]);

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: isHidden ? -100 : 0 }}
                transition={{ duration: 0.35, ease: [0.25, 0.4, 0.25, 1] }}
                className="fixed top-0 left-0 right-0 z-50"
                onMouseEnter={() => { setIsHidden(false); setIsDropdownOpen(true); }}
                onMouseLeave={() => setIsDropdownOpen(false)}
                style={{
                    background: isScrolled
                        ? "rgba(255,255,255,0.85)"
                        : "rgba(0,0,0,0.08)",
                    backdropFilter: "blur(20px) saturate(180%)",
                    WebkitBackdropFilter: "blur(20px) saturate(180%)",
                    boxShadow: isScrolled
                        ? "0 4px 30px rgba(27,94,32,0.08), 0 1px 3px rgba(0,0,0,0.04)"
                        : "none",
                    borderBottom: isScrolled
                        ? "1px solid rgba(27,94,32,0.08)"
                        : "1px solid rgba(255,255,255,0.1)",
                }}
            >
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex items-center justify-between h-[72px]">
                        {/* Logo */}
                        <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
                            <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transition-all duration-300 group-hover:shadow-xl group-hover:scale-105"
                                style={{
                                    background: "linear-gradient(135deg, #1B5E20, #2E7D32)",
                                    boxShadow: "0 4px 15px rgba(27,94,32,0.35)",
                                }}
                            >
                                <GraduationCap className="w-5 h-5 text-white" />
                            </div>
                            <div className="hidden sm:flex flex-col">
                                <span
                                    className="text-[15px] font-extrabold leading-tight tracking-tight"
                                    style={{ color: isScrolled ? "var(--primary)" : "white" }}
                                >
                                    Teknik Informatika
                                </span>
                                <span
                                    className="text-[11px] font-medium tracking-wide"
                                    style={{
                                        color: isScrolled ? "var(--text-medium)" : "rgba(255,255,255,0.7)",
                                    }}
                                >
                                    Universitas Bale Bandung
                                </span>
                            </div>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden lg:flex items-center gap-0.5">
                            {navItems.map((item, i) => (
                                <DesktopDropdown key={i} item={item} isScrolled={isScrolled} onDropdownChange={(isOpen) => setIsDropdownOpen(isOpen)} />
                            ))}
                            <a
                                href="/#kontak"
                                onClick={(e) => {
                                    e.preventDefault();
                                    navigateTo("/#kontak");
                                }}
                                className="ml-5 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all duration-300 hover:shadow-lg hover:scale-[1.03] active:scale-[0.98]"
                                style={{
                                    background: "linear-gradient(135deg, #1B5E20, #2E7D32)",
                                    boxShadow: "0 4px 15px rgba(27,94,32,0.3)",
                                }}
                            >
                                Hubungi Kami
                            </a>
                        </div>

                        {/* Mobile Hamburger */}
                        <button
                            onClick={() => setIsMobileOpen(!isMobileOpen)}
                            className="lg:hidden p-2.5 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95"
                            style={{
                                color: isScrolled ? "var(--primary)" : "white",
                                background: isScrolled ? "var(--green-50)" : "rgba(255,255,255,0.12)",
                            }}
                        >
                            {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="fixed inset-0 z-40 lg:hidden"
                            style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }}
                            onClick={() => setIsMobileOpen(false)}
                        />

                        {/* Panel */}
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                            className="fixed top-0 right-0 bottom-0 w-[320px] max-w-[85vw] z-50 lg:hidden overflow-y-auto overscroll-contain"
                            style={{
                                background: "rgba(255,255,255,0.98)",
                                backdropFilter: "blur(20px)",
                                boxShadow: "-10px 0 40px rgba(0,0,0,0.1)",
                            }}
                        >
                            {/* Mobile Header */}
                            <div
                                className="flex items-center justify-between p-5"
                                style={{ borderBottom: "1px solid rgba(0,0,0,0.05)" }}
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-9 h-9 rounded-xl flex items-center justify-center"
                                        style={{
                                            background: "linear-gradient(135deg, #1B5E20, #2E7D32)",
                                            boxShadow: "0 4px 12px rgba(27,94,32,0.3)",
                                        }}
                                    >
                                        <GraduationCap className="w-4 h-4 text-white" />
                                    </div>
                                    <div>
                                        <span className="text-sm font-extrabold block" style={{ color: "var(--primary)" }}>
                                            TI UNIBALE
                                        </span>
                                        <span className="text-[10px] font-medium" style={{ color: "var(--text-light)" }}>
                                            Menu Navigasi
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setIsMobileOpen(false)}
                                    className="p-2 rounded-xl hover:bg-green-50 transition-all active:scale-95"
                                    style={{ color: "var(--text-medium)" }}
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Mobile Nav Items */}
                            <div className="p-3 space-y-0.5">
                                {navItems.map((item, i) => (
                                    <MobileAccordion
                                        key={i}
                                        item={item}
                                        onClose={() => setIsMobileOpen(false)}
                                    />
                                ))}
                            </div>

                            {/* Mobile CTA */}
                            <div className="p-4" style={{ borderTop: "1px solid rgba(0,0,0,0.05)" }}>
                                <a
                                    href="/#kontak"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        navigateTo("/#kontak");
                                        setIsMobileOpen(false);
                                    }}
                                    className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-bold text-white transition-all duration-300 hover:shadow-lg active:scale-[0.98]"
                                    style={{
                                        background: "linear-gradient(135deg, #1B5E20, #2E7D32)",
                                        boxShadow: "0 4px 15px rgba(27,94,32,0.3)",
                                    }}
                                >
                                    Hubungi Kami
                                </a>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
