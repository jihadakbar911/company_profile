import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const pengumuman = await prisma.pengumuman.findMany({ where: { aktif: true } });
        return NextResponse.json(pengumuman);
    } catch (error) {
        console.error("Pengumuman GET error:", error);
        return NextResponse.json({ error: "Gagal membaca pengumuman" }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { teks, link } = body;

        if (!teks) return NextResponse.json({ error: "Teks wajib diisi" }, { status: 400 });

        const item = await prisma.pengumuman.create({
            data: { teks, link: link || null, aktif: true },
        });

        return NextResponse.json(item, { status: 201 });
    } catch (error) {
        console.error("Pengumuman POST error:", error);
        return NextResponse.json({ error: "Gagal menambah pengumuman" }, { status: 500 });
    }
}

export async function PUT(request) {
    try {
        const body = await request.json();
        const { id, ...data } = body;

        if (!id) return NextResponse.json({ error: "ID wajib diisi" }, { status: 400 });

        const item = await prisma.pengumuman.update({ where: { id }, data });
        return NextResponse.json(item);
    } catch (error) {
        console.error("Pengumuman PUT error:", error);
        return NextResponse.json({ error: "Gagal mengupdate pengumuman" }, { status: 500 });
    }
}

export async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = parseInt(searchParams.get("id"));

        if (!id) return NextResponse.json({ error: "ID wajib diisi" }, { status: 400 });

        await prisma.pengumuman.delete({ where: { id } });
        return NextResponse.json({ message: "Pengumuman berhasil dihapus" });
    } catch (error) {
        console.error("Pengumuman DELETE error:", error);
        return NextResponse.json({ error: "Gagal menghapus pengumuman" }, { status: 500 });
    }
}
