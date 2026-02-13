"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Users,
  Award,
  ArrowRight,
  Play,
  X,
  Megaphone,
  Handshake,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BeritaSection from "@/components/BeritaSection";
import DokumentasiSection from "@/components/DokumentasiSection";

/* ===== DATA (Static) ===== */
const stats = [
  { icon: Users, number: "500+", label: "Mahasiswa Aktif" },
  { icon: GraduationCap, number: "1,200+", label: "Total Alumni" },
  { icon: Award, number: "B", label: "Akreditasi BAN-PT" },
  { icon: Handshake, number: "20+", label: "Mitra Industri" },
];

/* ===== ANNOUNCEMENT BAR (fetched from DB) ===== */
function AnnouncementBar() {
  const [pengumuman, setPengumuman] = useState(null);

  useEffect(() => {
    fetch("/api/pengumuman")
      .then((res) => res.json())
      .then((items) => {
        const arr = Array.isArray(items) ? items : [];
        if (arr.length > 0) setPengumuman(arr[0]);
      })
      .catch(() => { });
  }, []);

  if (!pengumuman) return null;

  return (
    <div className="fixed top-[72px] left-0 right-0 z-40 overflow-hidden" style={{ background: "linear-gradient(90deg, #1B5E20, #2E7D32, #388E3C)" }}>
      <div className="py-2 px-4 flex items-center justify-center gap-2 animate-pulse">
        <Megaphone className="w-4 h-4 text-green-200 flex-shrink-0" />
        <p className="text-xs md:text-sm font-medium text-white truncate">
          {pengumuman.teks}
          {pengumuman.link && (
            <>
              {" — "}
              <a href={pengumuman.link} className="underline font-bold text-green-200 hover:text-white transition-colors">Selengkapnya</a>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

/* ===== PAGE ===== */
export default function Home() {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <main className="relative overflow-hidden">
      <Navbar />

      {/* ===== ANNOUNCEMENT BAR ===== */}
      <AnnouncementBar />

      {/* ===== HERO SECTION ===== */}
      <section
        id="beranda"
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        {/* Background with campus image placeholder */}
        <div className="absolute inset-0 gradient-green-dark" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1562774053-701939374585?w=1920&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/30" />
        <div
          className="blob blob-accent"
          style={{ width: 600, height: 600, top: -200, right: -200 }}
        />
        <div
          className="blob blob-green"
          style={{ width: 500, height: 500, bottom: -200, left: -150 }}
        />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-32" style={{ paddingTop: "calc(72px + 40px + 3rem)" }}>
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-wrap items-center gap-3 mb-8"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-green-100 text-sm font-medium">
                <GraduationCap className="w-4 h-4" />
                Universitas Bale Bandung
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold" style={{ background: "rgba(255,215,0,0.2)", border: "1px solid rgba(255,215,0,0.4)", color: "#FFD700" }}>
                <Award className="w-4 h-4" />
                Akreditasi B (Baik Sekali)
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-4xl md:text-5xl lg:text-7xl font-black text-white leading-[1.1] mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Program Studi{" "}
              <span className="text-green-200">Teknik Informatika</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-lg md:text-xl text-green-100/80 leading-relaxed mb-10 max-w-2xl"
            >
              Mencetak lulusan yang kompeten, inovatif, dan siap bersaing di era
              digital melalui pendidikan berkualitas dan riset yang relevan
              dengan kebutuhan industri.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-wrap gap-4"
            >
              <a href="/profil/sejarah" className="btn-primary">
                <span className="flex items-center gap-2">
                  Jelajahi Prodi
                  <ArrowRight className="w-4 h-4" />
                </span>
              </a>
              <button
                onClick={() => setVideoOpen(true)}
                className="group flex items-center gap-3 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-300 hover:bg-white/15 active:scale-[0.98]"
                style={{ border: "1px solid rgba(255,255,255,0.3)" }}
              >
                <span className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 group-hover:scale-110 transition-all duration-300">
                  <Play className="w-4 h-4 text-white ml-0.5" />
                </span>
                Tonton Video Profil
              </button>
            </motion.div>
          </div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className="bg-white/10 border border-white/15 rounded-2xl p-6 text-center backdrop-blur-sm hover:bg-white/15 transition-all duration-300"
              >
                <stat.icon className="w-6 h-6 text-green-300 mx-auto mb-3" />
                <div className="text-3xl md:text-4xl font-black text-white mb-1" style={{ fontFamily: "var(--font-heading)" }}>
                  {stat.number}
                </div>
                <div className="text-green-200/70 text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5"
          >
            <motion.div className="w-1.5 h-1.5 rounded-full bg-white/60" />
          </motion.div>
        </motion.div>
      </section>

      {/* ===== VIDEO MODAL ===== */}
      <AnimatePresence>
        {videoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(8px)" }}
            onClick={() => setVideoOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="relative w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full h-full bg-gray-900 flex flex-col items-center justify-center text-white gap-4">
                <Play className="w-16 h-16 opacity-50" />
                <p className="text-lg font-semibold opacity-70">Video Profil Prodi</p>
                <p className="text-sm opacity-40">Ganti dengan embed YouTube / video prodi</p>
              </div>
              <button
                onClick={() => setVideoOpen(false)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ===== BERITA & KEGIATAN SECTION ===== */}
      <BeritaSection />

      {/* ===== DOKUMENTASI ACARA SECTION ===== */}
      <DokumentasiSection />

      <Footer />
    </main>
  );
}
