import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const alumni = await prisma.alumniTestimoni.findMany({ orderBy: { id: "asc" } });
        return NextResponse.json(alumni);
    } catch (error) {
        console.error("Alumni GET error:", error);
        return NextResponse.json({ error: "Gagal membaca data alumni" }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { nama, angkatan, perusahaan, posisi, testimoni, foto } = body;

        if (!nama || !angkatan || !perusahaan || !posisi || !testimoni) {
            return NextResponse.json({ error: "Semua field wajib diisi" }, { status: 400 });
        }

        const item = await prisma.alumniTestimoni.create({
            data: { nama, angkatan, perusahaan, posisi, testimoni, foto: foto || null },
        });

        return NextResponse.json(item, { status: 201 });
    } catch (error) {
        console.error("Alumni POST error:", error);
        return NextResponse.json({ error: "Gagal menambah alumni" }, { status: 500 });
    }
}

export async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = parseInt(searchParams.get("id"));

        if (!id) return NextResponse.json({ error: "ID wajib diisi" }, { status: 400 });

        await prisma.alumniTestimoni.delete({ where: { id } });
        return NextResponse.json({ message: "Alumni berhasil dihapus" });
    } catch (error) {
        console.error("Alumni DELETE error:", error);
        return NextResponse.json({ error: "Gagal menghapus alumni" }, { status: 500 });
    }
}
