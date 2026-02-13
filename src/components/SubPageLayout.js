"use client";

import { motion } from "framer-motion";
import { ChevronRight, Home } from "lucide-react";
import Link from "next/link";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SubPageLayout({ title, subtitle, breadcrumbs = [], icon: Icon, children }) {
    return (
        <main className="relative overflow-hidden">
            <Navbar />

            {/* Hero Banner */}
            <section className="relative pb-20 overflow-hidden" style={{ paddingTop: "calc(72px + 3rem)" }}>
                <div className="absolute inset-0 gradient-green-dark" />
                <div
                    className="blob blob-accent"
                    style={{ width: 500, height: 500, top: -200, right: -150 }}
                />
                <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.3) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />

                <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
                    {/* Breadcrumbs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex items-center gap-2 text-sm text-green-200/70 mb-6 flex-wrap"
                    >
                        <Link href="/" className="hover:text-white transition-colors flex items-center gap-1">
                            <Home className="w-3.5 h-3.5" />
                            Beranda
                        </Link>
                        {breadcrumbs.map((crumb, i) => (
                            <span key={i} className="flex items-center gap-2">
                                <ChevronRight className="w-3.5 h-3.5" />
                                {crumb.href ? (
                                    <Link href={crumb.href} className="hover:text-white transition-colors">
                                        {crumb.label}
                                    </Link>
                                ) : (
                                    <span className="text-white font-medium">{crumb.label}</span>
                                )}
                            </span>
                        ))}
                    </motion.div>

                    {/* Title */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="flex items-center gap-4"
                    >
                        {Icon && (
                            <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center">
                                <Icon className="w-7 h-7 text-green-200" />
                            </div>
                        )}
                        <div>
                            <h1
                                className="text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight"
                                style={{ fontFamily: "var(--font-heading)" }}
                            >
                                {title}
                            </h1>
                            {subtitle && (
                                <p className="text-green-100/70 mt-2 text-lg">{subtitle}</p>
                            )}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Content */}
            <section className="section-padding">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        {children}
                    </motion.div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
