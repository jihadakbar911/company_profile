import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const kategori = searchParams.get("kategori");

        const where = {};
        if (kategori && kategori !== "semua") where.kategori = kategori;

        const galeri = await prisma.galeri.findMany({ where, orderBy: { tanggal: "desc" } });

        const categories = await prisma.galeri.findMany({
            select: { kategori: true },
            distinct: ["kategori"],
            orderBy: { kategori: "asc" },
        });

        return NextResponse.json({ galeri, categories: categories.map((c) => c.kategori) });
    } catch (error) {
        console.error("Galeri GET error:", error);
        return NextResponse.json({ error: "Gagal membaca data galeri" }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { judul, keterangan, gambar, kategori } = body;

        if (!judul || !gambar || !kategori) {
            return NextResponse.json({ error: "Judul, gambar, dan kategori wajib diisi" }, { status: 400 });
        }

        const item = await prisma.galeri.create({
            data: { judul, keterangan: keterangan || null, gambar, kategori, tanggal: new Date() },
        });

        return NextResponse.json(item, { status: 201 });
    } catch (error) {
        console.error("Galeri POST error:", error);
        return NextResponse.json({ error: "Gagal menambah galeri" }, { status: 500 });
    }
}

export async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = parseInt(searchParams.get("id"));

        if (!id) return NextResponse.json({ error: "ID wajib diisi" }, { status: 400 });

        await prisma.galeri.delete({ where: { id } });
        return NextResponse.json({ message: "Galeri berhasil dihapus" });
    } catch (error) {
        console.error("Galeri DELETE error:", error);
        return NextResponse.json({ error: "Gagal menghapus galeri" }, { status: 500 });
    }
}
