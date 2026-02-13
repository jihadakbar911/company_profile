import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const struktur = await prisma.strukturOrganisasi.findMany({ orderBy: { urutan: "asc" } });
        return NextResponse.json(struktur);
    } catch (error) {
        console.error("Struktur GET error:", error);
        return NextResponse.json({ error: "Gagal membaca struktur" }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { jabatan, nama, level, foto, urutan } = body;

        if (!jabatan || !nama) {
            return NextResponse.json({ error: "Jabatan dan nama wajib diisi" }, { status: 400 });
        }

        const item = await prisma.strukturOrganisasi.create({
            data: { jabatan, nama, level: level || 0, foto: foto || null, urutan: urutan || 0 },
        });

        return NextResponse.json(item, { status: 201 });
    } catch (error) {
        console.error("Struktur POST error:", error);
        return NextResponse.json({ error: "Gagal menambah struktur" }, { status: 500 });
    }
}

export async function PUT(request) {
    try {
        const body = await request.json();
        const { id, ...data } = body;

        if (!id) return NextResponse.json({ error: "ID wajib diisi" }, { status: 400 });

        const item = await prisma.strukturOrganisasi.update({ where: { id }, data });
        return NextResponse.json(item);
    } catch (error) {
        console.error("Struktur PUT error:", error);
        return NextResponse.json({ error: "Gagal mengupdate struktur" }, { status: 500 });
    }
}

export async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = parseInt(searchParams.get("id"));

        if (!id) return NextResponse.json({ error: "ID wajib diisi" }, { status: 400 });

        await prisma.strukturOrganisasi.delete({ where: { id } });
        return NextResponse.json({ message: "Struktur berhasil dihapus" });
    } catch (error) {
        console.error("Struktur DELETE error:", error);
        return NextResponse.json({ error: "Gagal menghapus struktur" }, { status: 500 });
    }
}
