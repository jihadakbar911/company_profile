"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Newspaper, Users, Image, Megaphone, Calendar, GraduationCap, Building2, Monitor,
    Plus, Trash2, Upload, Loader2, ChevronDown, ArrowLeft, Shield, X, Check
} from "lucide-react";
import Link from "next/link";

/* ===== TAB CONFIG ===== */
const tabs = [
    { id: "berita", label: "Berita", icon: Newspaper },
    { id: "dosen", label: "Dosen", icon: Users },
    { id: "galeri", label: "Galeri", icon: Image },
    { id: "pengumuman", label: "Pengumuman", icon: Megaphone },
    { id: "kalender", label: "Kalender", icon: Calendar },
    { id: "alumni", label: "Alumni", icon: GraduationCap },
    { id: "struktur", label: "Struktur", icon: Building2 },
    { id: "fasilitas", label: "Fasilitas", icon: Monitor },
];

/* ===== HELPER: Upload file ===== */
async function uploadFile(file) {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    const data = await res.json();
    return data.url;
}

/* ===== HELPER: Toast notification ===== */
function Toast({ message, type, onClose }) {
    useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, [onClose]);
    return (
        <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-2xl text-white text-sm font-medium"
            style={{ background: type === "success" ? "#16a34a" : "#dc2626" }}>
            {type === "success" ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
            {message}
        </motion.div>
    );
}

/* ===== GENERIC FORM FIELD ===== */
function Field({ label, children }) {
    return (
        <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--text-medium)" }}>{label}</label>
            {children}
        </div>
    );
}

function Input({ value, onChange, placeholder, type = "text", required }) {
    return (
        <input type={type} value={value} onChange={onChange} placeholder={placeholder} required={required}
            className="w-full px-4 py-2.5 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500"
            style={{ borderColor: "rgba(0,0,0,0.1)", color: "var(--text-dark)" }} />
    );
}

function Select({ value, onChange, children }) {
    return (
        <select value={value} onChange={onChange}
            className="w-full px-4 py-2.5 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500"
            style={{ borderColor: "rgba(0,0,0,0.1)", color: "var(--text-dark)" }}>
            {children}
        </select>
    );
}

function Textarea({ value, onChange, placeholder, rows = 3 }) {
    return (
        <textarea value={value} onChange={onChange} placeholder={placeholder} rows={rows}
            className="w-full px-4 py-2.5 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 resize-none"
            style={{ borderColor: "rgba(0,0,0,0.1)", color: "var(--text-dark)" }} />
    );
}

/* ===== IMAGE UPLOAD BUTTON ===== */
function ImageUpload({ value, onChange, label = "Upload Gambar" }) {
    const [uploading, setUploading] = useState(false);
    const handleUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setUploading(true);
        try {
            const url = await uploadFile(file);
            onChange(url);
        } catch { onChange(null); }
        setUploading(false);
    };
    return (
        <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--text-medium)" }}>{label}</label>
            <div className="flex items-center gap-3">
                <label className="flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm cursor-pointer hover:bg-green-50 transition-colors"
                    style={{ borderColor: "rgba(0,0,0,0.1)", color: "var(--text-medium)" }}>
                    {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                    {uploading ? "Mengupload..." : label}
                    <input type="file" accept="image/*" onChange={handleUpload} className="hidden" />
                </label>
                {value && <img src={value} alt="" className="w-10 h-10 rounded-lg object-cover border" style={{ borderColor: "rgba(0,0,0,0.1)" }} />}
            </div>
        </div>
    );
}

/* ============================================= */
/* ===== BERITA TAB ===== */
/* ============================================= */
function BeritaTab({ showToast }) {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({ judul: "", tipe: "mahasiswa", kategori: "Seminar", tanggal: "", deskripsi: "", penulis: "", gambar: "" });
    const [showForm, setShowForm] = useState(false);

    const fetchData = useCallback(async () => {
        setLoading(true);
        const res = await fetch("/api/berita");
        const data = await res.json();
        setItems(data.berita || []);
        setLoading(false);
    }, []);

    useEffect(() => { fetchData(); }, [fetchData]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const res = await fetch("/api/berita", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
        if (res.ok) {
            showToast("Berita berhasil ditambahkan!", "success");
            setForm({ judul: "", tipe: "mahasiswa", kategori: "Seminar", tanggal: "", deskripsi: "", penulis: "", gambar: "" });
            setShowForm(false);
            fetchData();
        } else { showToast("Gagal menambah berita", "error"); }
    };

    const handleDelete = async (id) => {
        if (!confirm("Yakin hapus berita ini?")) return;
        const res = await fetch(`/api/berita?id=${id}`, { method: "DELETE" });
        if (res.ok) { showToast("Berita dihapus", "success"); fetchData(); }
        else { showToast("Gagal menghapus", "error"); }
    };

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold" style={{ color: "var(--text-dark)" }}>Daftar Berita ({items.length})</h3>
                <button onClick={() => setShowForm(!showForm)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:shadow-lg"
                    style={{ background: "linear-gradient(135deg, #1B5E20, #2E7D32)" }}>
                    <Plus className="w-4 h-4" /> Tambah Berita
                </button>
            </div>

            <AnimatePresence>
                {showForm && (
                    <motion.form initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        onSubmit={handleSubmit} className="overflow-hidden mb-6">
                        <div className="card space-y-4" style={{ borderLeft: "4px solid var(--primary)" }}>
                            <div className="grid md:grid-cols-2 gap-4">
                                <Field label="Judul *"><Input value={form.judul} onChange={(e) => setForm({ ...form, judul: e.target.value })} placeholder="Judul berita" required /></Field>
                                <Field label="Penulis"><Input value={form.penulis} onChange={(e) => setForm({ ...form, penulis: e.target.value })} placeholder="Nama penulis" /></Field>
                            </div>
                            <div className="grid md:grid-cols-3 gap-4">
                                <Field label="Tipe *">
                                    <Select value={form.tipe} onChange={(e) => setForm({ ...form, tipe: e.target.value })}>
                                        <option value="mahasiswa">Mahasiswa</option><option value="dosen">Dosen</option>
                                    </Select>
                                </Field>
                                <Field label="Kategori *">
                                    <Select value={form.kategori} onChange={(e) => setForm({ ...form, kategori: e.target.value })}>
                                        {["Seminar", "Workshop", "Lomba", "Penelitian", "Kunjungan", "Kerjasama", "Webinar", "Pelatihan"].map((k) => <option key={k} value={k}>{k}</option>)}
                                    </Select>
                                </Field>
                                <Field label="Tanggal *"><Input type="date" value={form.tanggal} onChange={(e) => setForm({ ...form, tanggal: e.target.value })} required /></Field>
                            </div>
                            <Field label="Deskripsi *"><Textarea value={form.deskripsi} onChange={(e) => setForm({ ...form, deskripsi: e.target.value })} placeholder="Deskripsi berita" /></Field>
                            <ImageUpload value={form.gambar} onChange={(url) => setForm({ ...form, gambar: url })} label="Gambar Berita (opsional)" />
                            <div className="flex gap-3 pt-2">
                                <button type="submit" className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg, #1B5E20, #2E7D32)" }}>Simpan</button>
                                <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2.5 rounded-xl text-sm font-semibold border" style={{ color: "var(--text-medium)", borderColor: "rgba(0,0,0,0.1)" }}>Batal</button>
                            </div>
                        </div>
                    </motion.form>
                )}
            </AnimatePresence>

            {loading ? <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin" style={{ color: "var(--primary)" }} /></div> : (
                <div className="space-y-3">
                    {items.map((b) => (
                        <div key={b.id} className="card flex items-start justify-between gap-4" style={{ padding: "1rem 1.25rem" }}>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase" style={{ background: b.tipe === "dosen" ? "#fef3c7" : "#dbeafe", color: b.tipe === "dosen" ? "#92400e" : "#1e40af" }}>{b.tipe}</span>
                                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold" style={{ background: "var(--green-50)", color: "var(--primary)" }}>{b.kategori}</span>
                                    <span className="text-[10px]" style={{ color: "var(--text-light)" }}>{b.tanggal}</span>
                                </div>
                                <h4 className="font-semibold text-sm truncate" style={{ color: "var(--text-dark)" }}>{b.judul}</h4>
                                <p className="text-xs truncate" style={{ color: "var(--text-medium)" }}>{b.deskripsi}</p>
                            </div>
                            {b.gambar && <img src={b.gambar} alt="" className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />}
                            <button onClick={() => handleDelete(b.id)} className="p-2 rounded-lg hover:bg-red-50 transition-colors flex-shrink-0" style={{ color: "#dc2626" }}>
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

/* ============================================= */
/* ===== GENERIC CRUD TAB ===== */
/* ============================================= */
function CrudTab({ apiUrl, fields, showToast, title }) {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [form, setForm] = useState(() => {
        const init = {};
        fields.forEach((f) => { init[f.key] = f.default || ""; });
        return init;
    });

    const fetchData = useCallback(async () => {
        setLoading(true);
        const res = await fetch(apiUrl);
        const data = await res.json();
        setItems(Array.isArray(data) ? data : data[Object.keys(data)[0]] || []);
        setLoading(false);
    }, [apiUrl]);

    useEffect(() => { fetchData(); }, [fetchData]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = { ...form };
        // Convert number fields
        fields.forEach((f) => { if (f.type === "number") payload[f.key] = parseInt(payload[f.key]) || 0; });
        const res = await fetch(apiUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
        if (res.ok) {
            showToast(`${title} berhasil ditambahkan!`, "success");
            const init = {};
            fields.forEach((f) => { init[f.key] = f.default || ""; });
            setForm(init);
            setShowForm(false);
            fetchData();
        } else {
            const err = await res.json();
            showToast(err.error || "Gagal menambah data", "error");
        }
    };

    const handleDelete = async (id) => {
        if (!confirm(`Yakin hapus ${title.toLowerCase()} ini?`)) return;
        const res = await fetch(`${apiUrl}?id=${id}`, { method: "DELETE" });
        if (res.ok) { showToast(`${title} dihapus`, "success"); fetchData(); }
        else { showToast("Gagal menghapus", "error"); }
    };

    const displayField = fields.find((f) => f.display) || fields[0];
    const subtitleField = fields.find((f) => f.subtitle);

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold" style={{ color: "var(--text-dark)" }}>{title} ({items.length})</h3>
                <button onClick={() => setShowForm(!showForm)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white"
                    style={{ background: "linear-gradient(135deg, #1B5E20, #2E7D32)" }}>
                    <Plus className="w-4 h-4" /> Tambah
                </button>
            </div>

            <AnimatePresence>
                {showForm && (
                    <motion.form initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        onSubmit={handleSubmit} className="overflow-hidden mb-6">
                        <div className="card space-y-4" style={{ borderLeft: "4px solid var(--primary)" }}>
                            <div className="grid md:grid-cols-2 gap-4">
                                {fields.filter((f) => f.type !== "image").map((f) => (
                                    <Field key={f.key} label={`${f.label}${f.required ? " *" : ""}`}>
                                        {f.type === "textarea" ? (
                                            <Textarea value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder || f.label} />
                                        ) : f.type === "select" ? (
                                            <Select value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}>
                                                {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
                                            </Select>
                                        ) : (
                                            <Input type={f.type || "text"} value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder || f.label} required={f.required} />
                                        )}
                                    </Field>
                                ))}
                            </div>
                            {fields.filter((f) => f.type === "image").map((f) => (
                                <ImageUpload key={f.key} value={form[f.key]} onChange={(url) => setForm({ ...form, [f.key]: url })} label={f.label} />
                            ))}
                            <div className="flex gap-3 pt-2">
                                <button type="submit" className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg, #1B5E20, #2E7D32)" }}>Simpan</button>
                                <button type="button" onClick={() => setShowForm(false)} className="px-6 py-2.5 rounded-xl text-sm font-semibold border" style={{ color: "var(--text-medium)", borderColor: "rgba(0,0,0,0.1)" }}>Batal</button>
                            </div>
                        </div>
                    </motion.form>
                )}
            </AnimatePresence>

            {loading ? <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin" style={{ color: "var(--primary)" }} /></div> : (
                <div className="space-y-3">
                    {items.map((item) => (
                        <div key={item.id} className="card flex items-center justify-between gap-4" style={{ padding: "1rem 1.25rem" }}>
                            <div className="flex items-center gap-3 flex-1 min-w-0">
                                {item.foto && <img src={item.foto} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />}
                                {item.gambar && <img src={item.gambar} alt="" className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />}
                                <div className="min-w-0">
                                    <h4 className="font-semibold text-sm truncate" style={{ color: "var(--text-dark)" }}>{item[displayField.key]}</h4>
                                    {subtitleField && <p className="text-xs truncate" style={{ color: "var(--text-medium)" }}>{item[subtitleField.key]}</p>}
                                </div>
                            </div>
                            <button onClick={() => handleDelete(item.id)} className="p-2 rounded-lg hover:bg-red-50 transition-colors flex-shrink-0" style={{ color: "#dc2626" }}>
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                    {items.length === 0 && <p className="text-center py-8 text-sm" style={{ color: "var(--text-light)" }}>Belum ada data</p>}
                </div>
            )}
        </div>
    );
}

/* ===== FIELD CONFIGS ===== */
const dosenFields = [
    { key: "nama", label: "Nama Lengkap", required: true, display: true },
    { key: "nip", label: "NIP", required: true },
    { key: "jabatan", label: "Jabatan", required: true, subtitle: true },
    { key: "email", label: "Email" },
    { key: "bidangKeahlian", label: "Bidang Keahlian", required: true, placeholder: "AI, Machine Learning" },
    { key: "urutan", label: "Urutan", type: "number", default: "0" },
    { key: "foto", label: "Foto Dosen", type: "image" },
];

const galeriFields = [
    { key: "judul", label: "Judul Foto", required: true, display: true },
    { key: "keterangan", label: "Keterangan", subtitle: true },
    { key: "kategori", label: "Kategori", required: true, type: "select", options: ["Seminar", "Workshop", "Wisuda", "Kunjungan", "Lomba", "Lainnya"], default: "Seminar" },
    { key: "gambar", label: "Upload Foto", type: "image", required: true },
];

const pengumumanFields = [
    { key: "teks", label: "Teks Pengumuman", required: true, display: true, type: "textarea" },
    { key: "link", label: "Link (opsional)", placeholder: "/layanan/administrasi", subtitle: true },
];

const kalenderFields = [
    { key: "kegiatan", label: "Kegiatan", required: true, display: true },
    { key: "tanggal", label: "Tanggal", required: true, subtitle: true, placeholder: "1 September 2025" },
    { key: "semester", label: "Semester", required: true, type: "select", options: ["Ganjil 2025/2026", "Genap 2025/2026", "Ganjil 2026/2027"], default: "Genap 2025/2026" },
    { key: "urutan", label: "Urutan", type: "number", default: "0" },
];

const alumniFields = [
    { key: "nama", label: "Nama Alumni", required: true, display: true },
    { key: "angkatan", label: "Angkatan", required: true },
    { key: "perusahaan", label: "Perusahaan", required: true, subtitle: true },
    { key: "posisi", label: "Posisi/Jabatan", required: true },
    { key: "testimoni", label: "Testimoni", required: true, type: "textarea" },
    { key: "foto", label: "Foto Alumni", type: "image" },
];

const strukturFields = [
    { key: "nama", label: "Nama", required: true, display: true },
    { key: "jabatan", label: "Jabatan", required: true, subtitle: true },
    { key: "level", label: "Level (0=Pimpinan, 1=Prodi, 2=Koordinator)", type: "number", default: "0" },
    { key: "urutan", label: "Urutan", type: "number", default: "0" },
    { key: "foto", label: "Foto", type: "image" },
];

const fasilitasFields = [
    { key: "nama", label: "Nama Lab/Fasilitas", required: true, display: true },
    { key: "deskripsi", label: "Deskripsi", required: true, type: "textarea", subtitle: true },
    { key: "urutan", label: "Urutan", type: "number", default: "0" },
    { key: "foto", label: "Foto Fasilitas", type: "image" },
];

/* ===== MAIN ADMIN PAGE ===== */
export default function AdminPage() {
    const [activeTab, setActiveTab] = useState("berita");
    const [toast, setToast] = useState(null);

    const showToast = (message, type) => setToast({ message, type });

    const renderTab = () => {
        switch (activeTab) {
            case "berita": return <BeritaTab showToast={showToast} />;
            case "dosen": return <CrudTab apiUrl="/api/dosen" fields={dosenFields} showToast={showToast} title="Dosen" />;
            case "galeri": return <CrudTab apiUrl="/api/galeri" fields={galeriFields} showToast={showToast} title="Galeri" />;
            case "pengumuman": return <CrudTab apiUrl="/api/pengumuman" fields={pengumumanFields} showToast={showToast} title="Pengumuman" />;
            case "kalender": return <CrudTab apiUrl="/api/kalender" fields={kalenderFields} showToast={showToast} title="Kalender Akademik" />;
            case "alumni": return <CrudTab apiUrl="/api/alumni" fields={alumniFields} showToast={showToast} title="Alumni Testimoni" />;
            case "struktur": return <CrudTab apiUrl="/api/struktur" fields={strukturFields} showToast={showToast} title="Struktur Organisasi" />;
            case "fasilitas": return <CrudTab apiUrl="/api/fasilitas" fields={fasilitasFields} showToast={showToast} title="Fasilitas Lab" />;
            default: return null;
        }
    };

    return (
        <div className="min-h-screen" style={{ background: "#f8faf8" }}>
            {/* Header */}
            <div style={{ background: "linear-gradient(135deg, #1B5E20, #2E7D32)" }}>
                <div className="max-w-7xl mx-auto px-6 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Link href="/" className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-white text-sm">
                                <ArrowLeft className="w-4 h-4" /> Kembali
                            </Link>
                            <div>
                                <h1 className="text-xl font-bold text-white flex items-center gap-2"><Shield className="w-5 h-5" /> Admin Panel</h1>
                                <p className="text-green-200 text-xs">Kelola konten website Teknik Informatika</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tab Navigation */}
            <div className="border-b sticky top-0 z-30" style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(10px)", borderColor: "rgba(0,0,0,0.05)" }}>
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex gap-1 overflow-x-auto py-2 scrollbar-hide">
                        {tabs.map((tab) => {
                            const isActive = activeTab === tab.id;
                            return (
                                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all"
                                    style={{
                                        background: isActive ? "linear-gradient(135deg, #1B5E20, #2E7D32)" : "transparent",
                                        color: isActive ? "white" : "var(--text-medium)",
                                    }}>
                                    <tab.icon className="w-4 h-4" />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-6 py-8">
                {renderTab()}
            </div>

            {/* Toast */}
            <AnimatePresence>
                {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
            </AnimatePresence>
        </div>
    );
}
