import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET — ambil berita dengan filter
export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const tipe = searchParams.get("tipe");
        const kategori = searchParams.get("kategori");
        const arsip = searchParams.get("arsip");
        const search = searchParams.get("search");

        const where = {};

        if (tipe && tipe !== "semua") where.tipe = tipe;
        if (kategori && kategori !== "semua") where.kategori = kategori;

        const today = new Date();
        if (arsip === "mendatang") where.tanggal = { gte: today };
        else if (arsip === "berlalu") where.tanggal = { lt: today };

        if (search && search.trim() !== "") {
            where.OR = [
                { judul: { contains: search, mode: "insensitive" } },
                { deskripsi: { contains: search, mode: "insensitive" } },
                { penulis: { contains: search, mode: "insensitive" } },
            ];
        }

        const berita = await prisma.berita.findMany({
            where,
            orderBy: { tanggal: "desc" },
        });

        const categories = await prisma.berita.findMany({
            select: { kategori: true },
            distinct: ["kategori"],
            orderBy: { kategori: "asc" },
        });

        return NextResponse.json({
            berita: berita.map((b) => ({ ...b, tanggal: b.tanggal.toISOString().split("T")[0] })),
            categories: categories.map((c) => c.kategori),
        });
    } catch (error) {
        console.error("Berita GET error:", error);
        return NextResponse.json({ error: "Gagal membaca data berita" }, { status: 500 });
    }
}

// POST — tambah berita baru
export async function POST(request) {
    try {
        const body = await request.json();
        const { judul, tipe, kategori, tanggal, deskripsi, penulis, gambar } = body;

        if (!judul || !tipe || !kategori || !tanggal || !deskripsi) {
            return NextResponse.json({ error: "Field judul, tipe, kategori, tanggal, dan deskripsi wajib diisi" }, { status: 400 });
        }

        const newBerita = await prisma.berita.create({
            data: { judul, tipe, kategori, tanggal: new Date(tanggal), deskripsi, penulis: penulis || "Admin", gambar: gambar || null },
        });

        return NextResponse.json(newBerita, { status: 201 });
    } catch (error) {
        console.error("Berita POST error:", error);
        return NextResponse.json({ error: "Gagal menambah berita" }, { status: 500 });
    }
}

// DELETE — hapus berita berdasarkan id
export async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = parseInt(searchParams.get("id"));

        if (!id) return NextResponse.json({ error: "ID wajib diisi" }, { status: 400 });

        await prisma.berita.delete({ where: { id } });
        return NextResponse.json({ message: "Berita berhasil dihapus" });
    } catch (error) {
        console.error("Berita DELETE error:", error);
        return NextResponse.json({ error: "Gagal menghapus berita" }, { status: 500 });
    }
}
