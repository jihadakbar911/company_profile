-- CreateTable
CREATE TABLE "Berita" (
    "id" SERIAL NOT NULL,
    "judul" TEXT NOT NULL,
    "tipe" TEXT NOT NULL,
    "kategori" TEXT NOT NULL,
    "tanggal" TIMESTAMP(3) NOT NULL,
    "deskripsi" TEXT NOT NULL,
    "penulis" TEXT NOT NULL DEFAULT 'Admin',
    "gambar" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Berita_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Dosen" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "nip" TEXT NOT NULL,
    "jabatan" TEXT NOT NULL,
    "email" TEXT,
    "foto" TEXT,
    "bidangKeahlian" TEXT NOT NULL,
    "urutan" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "Dosen_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Galeri" (
    "id" SERIAL NOT NULL,
    "judul" TEXT NOT NULL,
    "keterangan" TEXT,
    "gambar" TEXT NOT NULL,
    "kategori" TEXT NOT NULL,
    "tanggal" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Galeri_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pengumuman" (
    "id" SERIAL NOT NULL,
    "teks" TEXT NOT NULL,
    "link" TEXT,
    "aktif" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "Pengumuman_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "KalenderAkademik" (
    "id" SERIAL NOT NULL,
    "tanggal" TEXT NOT NULL,
    "kegiatan" TEXT NOT NULL,
    "semester" TEXT NOT NULL,
    "urutan" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "KalenderAkademik_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AlumniTestimoni" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "angkatan" TEXT NOT NULL,
    "perusahaan" TEXT NOT NULL,
    "posisi" TEXT NOT NULL,
    "testimoni" TEXT NOT NULL,
    "foto" TEXT,

    CONSTRAINT "AlumniTestimoni_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "StrukturOrganisasi" (
    "id" SERIAL NOT NULL,
    "jabatan" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "level" INTEGER NOT NULL DEFAULT 0,
    "foto" TEXT,
    "urutan" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "StrukturOrganisasi_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FasilitasLab" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "deskripsi" TEXT NOT NULL,
    "foto" TEXT,
    "urutan" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "FasilitasLab_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Dosen_nip_key" ON "Dosen"("nip");
