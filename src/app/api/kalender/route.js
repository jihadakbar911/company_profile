import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const kalender = await prisma.kalenderAkademik.findMany({ orderBy: { urutan: "asc" } });
        return NextResponse.json(kalender);
    } catch (error) {
        console.error("Kalender GET error:", error);
        return NextResponse.json({ error: "Gagal membaca kalender" }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { tanggal, kegiatan, semester, urutan } = body;

        if (!tanggal || !kegiatan || !semester) {
            return NextResponse.json({ error: "Tanggal, kegiatan, dan semester wajib diisi" }, { status: 400 });
        }

        const item = await prisma.kalenderAkademik.create({
            data: { tanggal, kegiatan, semester, urutan: urutan || 0 },
        });

        return NextResponse.json(item, { status: 201 });
    } catch (error) {
        console.error("Kalender POST error:", error);
        return NextResponse.json({ error: "Gagal menambah jadwal" }, { status: 500 });
    }
}

export async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = parseInt(searchParams.get("id"));

        if (!id) return NextResponse.json({ error: "ID wajib diisi" }, { status: 400 });

        await prisma.kalenderAkademik.delete({ where: { id } });
        return NextResponse.json({ message: "Jadwal berhasil dihapus" });
    } catch (error) {
        console.error("Kalender DELETE error:", error);
        return NextResponse.json({ error: "Gagal menghapus jadwal" }, { status: 500 });
    }
}
