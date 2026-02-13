import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
    try {
        const dosen = await prisma.dosen.findMany({ orderBy: { urutan: "asc" } });
        return NextResponse.json(dosen);
    } catch (error) {
        console.error("Dosen GET error:", error);
        return NextResponse.json({ error: "Gagal membaca data dosen" }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const body = await request.json();
        const { nama, nip, jabatan, email, foto, bidangKeahlian, urutan } = body;

        if (!nama || !nip || !jabatan || !bidangKeahlian) {
            return NextResponse.json({ error: "Nama, NIP, jabatan, dan bidang keahlian wajib diisi" }, { status: 400 });
        }

        const dosen = await prisma.dosen.create({
            data: { nama, nip, jabatan, email: email || null, foto: foto || null, bidangKeahlian, urutan: urutan || 0 },
        });

        return NextResponse.json(dosen, { status: 201 });
    } catch (error) {
        console.error("Dosen POST error:", error);
        if (error.code === "P2002") {
            return NextResponse.json({ error: "NIP sudah terdaftar" }, { status: 400 });
        }
        return NextResponse.json({ error: "Gagal menambah dosen" }, { status: 500 });
    }
}

export async function PUT(request) {
    try {
        const body = await request.json();
        const { id, ...data } = body;

        if (!id) return NextResponse.json({ error: "ID wajib diisi" }, { status: 400 });

        const dosen = await prisma.dosen.update({ where: { id }, data });
        return NextResponse.json(dosen);
    } catch (error) {
        console.error("Dosen PUT error:", error);
        return NextResponse.json({ error: "Gagal mengupdate dosen" }, { status: 500 });
    }
}

export async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = parseInt(searchParams.get("id"));

        if (!id) return NextResponse.json({ error: "ID wajib diisi" }, { status: 400 });

        await prisma.dosen.delete({ where: { id } });
        return NextResponse.json({ message: "Dosen berhasil dihapus" });
    } catch (error) {
        console.error("Dosen DELETE error:", error);
        return NextResponse.json({ error: "Gagal menghapus dosen" }, { status: 500 });
    }
}
