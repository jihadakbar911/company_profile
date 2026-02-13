import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const fasilitas = await prisma.fasilitasLab.findMany({ orderBy: { urutan: "asc" } });
        return NextResponse.json(fasilitas);
    } catch (error) {
        console.error("Fasilitas GET error:", error);
        return NextResponse.json({ error: "Gagal membaca data fasilitas" }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { nama, deskripsi, foto, urutan } = body;

        if (!nama || !deskripsi) {
            return NextResponse.json({ error: "Nama dan deskripsi wajib diisi" }, { status: 400 });
        }

        const item = await prisma.fasilitasLab.create({
            data: { nama, deskripsi, foto: foto || null, urutan: urutan || 0 },
        });

        return NextResponse.json(item, { status: 201 });
    } catch (error) {
        console.error("Fasilitas POST error:", error);
        return NextResponse.json({ error: "Gagal menambah fasilitas" }, { status: 500 });
    }
}

export async function PUT(request) {
    try {
        const body = await request.json();
        const { id, ...data } = body;

        if (!id) return NextResponse.json({ error: "ID wajib diisi" }, { status: 400 });

        const item = await prisma.fasilitasLab.update({ where: { id }, data });
        return NextResponse.json(item);
    } catch (error) {
        console.error("Fasilitas PUT error:", error);
        return NextResponse.json({ error: "Gagal mengupdate fasilitas" }, { status: 500 });
    }
}

export async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = parseInt(searchParams.get("id"));

        if (!id) return NextResponse.json({ error: "ID wajib diisi" }, { status: 400 });

        await prisma.fasilitasLab.delete({ where: { id } });
        return NextResponse.json({ message: "Fasilitas berhasil dihapus" });
    } catch (error) {
        console.error("Fasilitas DELETE error:", error);
        return NextResponse.json({ error: "Gagal menghapus fasilitas" }, { status: 500 });
    }
}
