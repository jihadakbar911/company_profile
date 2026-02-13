import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log("🌱 Seeding database...");

    // === BERITA ===
    await prisma.berita.createMany({
        data: [
            { judul: "Seminar Nasional Artificial Intelligence 2026", tipe: "dosen", kategori: "Seminar", tanggal: new Date("2026-03-15"), deskripsi: "Seminar nasional yang menghadirkan pakar AI dari berbagai universitas dan industri. Membahas perkembangan terkini di bidang kecerdasan buatan dan penerapannya.", penulis: "Dr. Ahmad Fauzi, M.Kom." },
            { judul: "Lomba Hackathon Nasional — Tim IF UNIBALE Raih Juara 2", tipe: "mahasiswa", kategori: "Lomba", tanggal: new Date("2026-02-20"), deskripsi: "Tim mahasiswa Teknik Informatika berhasil meraih juara 2 dalam kompetisi Hackathon Nasional yang diselenggarakan di Jakarta dengan tema Smart City.", penulis: "HMIF UNIBALE" },
            { judul: "Workshop IoT dan Embedded Systems", tipe: "mahasiswa", kategori: "Workshop", tanggal: new Date("2026-02-10"), deskripsi: "Workshop hands-on tentang Internet of Things menggunakan Arduino dan Raspberry Pi. Mahasiswa belajar membuat prototype smart home system.", penulis: "Lab IoT UNIBALE" },
            { judul: "Penelitian Dosen IF Terbit di Jurnal Internasional", tipe: "dosen", kategori: "Penelitian", tanggal: new Date("2026-01-28"), deskripsi: "Penelitian kolaboratif dosen Teknik Informatika mengenai optimasi algoritma machine learning berhasil dipublikasikan di jurnal internasional terindeks Scopus.", penulis: "Dr. Rudi Hartono, M.T." },
            { judul: "Kunjungan Industri ke Google Indonesia", tipe: "mahasiswa", kategori: "Kunjungan", tanggal: new Date("2026-01-15"), deskripsi: "Mahasiswa semester 5 dan 7 mengunjungi kantor Google Indonesia di Jakarta untuk mempelajari budaya kerja dan teknologi terkini di industri.", penulis: "Prodi TI UNIBALE" },
            { judul: "MoU dengan PT Telkom Indonesia", tipe: "dosen", kategori: "Kerjasama", tanggal: new Date("2026-01-05"), deskripsi: "Penandatanganan MoU kerjasama antara Prodi Teknik Informatika dengan PT Telkom Indonesia untuk program magang dan penelitian bersama.", penulis: "Kaprodi TI" },
            { judul: "Webinar Cloud Computing dan DevOps", tipe: "mahasiswa", kategori: "Webinar", tanggal: new Date("2026-04-10"), deskripsi: "Webinar tentang pengenalan Cloud Computing dan praktik DevOps modern bersama praktisi dari AWS dan Google Cloud.", penulis: "HMIF UNIBALE" },
            { judul: "Pelatihan Sertifikasi Oracle Database", tipe: "dosen", kategori: "Pelatihan", tanggal: new Date("2026-05-20"), deskripsi: "Pelatihan intensif sertifikasi Oracle Database Administration untuk dosen-dosen prodi Teknik Informatika.", penulis: "Prodi TI UNIBALE" },
        ],
    });
    console.log("  ✅ Berita: 8 records");

    // === DOSEN ===
    await prisma.dosen.createMany({
        data: [
            { nama: "Dr. Ahmad Fauzi, M.Kom.", nip: "198501012010011001", jabatan: "Kaprodi", bidangKeahlian: "Artificial Intelligence, Machine Learning", urutan: 1 },
            { nama: "Ir. Bambang Prasetyo, M.Sc.", nip: "198602022011012002", jabatan: "Sekretaris Prodi", bidangKeahlian: "Software Engineering, Cloud Computing", urutan: 2 },
            { nama: "Siti Nurhaliza, S.T., M.T.", nip: "198703032012013003", jabatan: "Dosen", bidangKeahlian: "Data Science, Big Data Analytics", urutan: 3 },
            { nama: "Dewi Kartika, S.Kom., M.Kom.", nip: "198804042013014004", jabatan: "Dosen", bidangKeahlian: "Mobile Development, UI/UX Design", urutan: 4 },
            { nama: "Dr. Rudi Hartono, M.T.", nip: "198605052014015005", jabatan: "Koordinator Lab", bidangKeahlian: "Computer Networks, Cyber Security", urutan: 5 },
            { nama: "Andi Wijaya, S.Kom., M.Cs.", nip: "199006062015016006", jabatan: "Dosen", bidangKeahlian: "IoT, Embedded Systems", urutan: 6 },
        ],
    });
    console.log("  ✅ Dosen: 6 records");

    // === PENGUMUMAN ===
    await prisma.pengumuman.create({
        data: { teks: "📢 Pendaftaran Mahasiswa Baru Tahun Akademik 2026/2027 Telah Dibuka!", link: "/#kontak", aktif: true },
    });
    console.log("  ✅ Pengumuman: 1 record");

    // === FASILITAS LAB ===
    await prisma.fasilitasLab.createMany({
        data: [
            { nama: "Lab Pemrograman", deskripsi: "Lab untuk praktikum algoritma, struktur data, dan pemrograman web/mobile.", urutan: 1 },
            { nama: "Lab Jaringan Komputer", deskripsi: "Lab untuk praktikum jaringan, routing, switching, dan keamanan jaringan.", urutan: 2 },
            { nama: "Lab Basis Data", deskripsi: "Lab untuk praktikum database (Oracle, MySQL, PostgreSQL) dan data mining.", urutan: 3 },
            { nama: "Lab IoT & Embedded Systems", deskripsi: "Lab untuk praktikum Internet of Things, Arduino, Raspberry Pi.", urutan: 4 },
            { nama: "Lab Multimedia", deskripsi: "Lab untuk praktikum desain grafis, editing video, dan animasi.", urutan: 5 },
            { nama: "Lab AI & Data Science", deskripsi: "Lab untuk praktikum machine learning, deep learning, dan analitika data.", urutan: 6 },
        ],
    });
    console.log("  ✅ FasilitasLab: 6 records");

    // === KALENDER AKADEMIK ===
    await prisma.kalenderAkademik.createMany({
        data: [
            { tanggal: "1 September 2025", kegiatan: "Perkuliahan Semester Ganjil Dimulai", semester: "Ganjil 2025/2026", urutan: 1 },
            { tanggal: "13-18 Oktober 2025", kegiatan: "Ujian Tengah Semester (UTS)", semester: "Ganjil 2025/2026", urutan: 2 },
            { tanggal: "15-20 Desember 2025", kegiatan: "Ujian Akhir Semester (UAS)", semester: "Ganjil 2025/2026", urutan: 3 },
            { tanggal: "22 Des - 4 Jan 2026", kegiatan: "Libur Semester", semester: "Ganjil 2025/2026", urutan: 4 },
            { tanggal: "9 Februari 2026", kegiatan: "Perkuliahan Semester Genap Dimulai", semester: "Genap 2025/2026", urutan: 5 },
            { tanggal: "16-21 Maret 2026", kegiatan: "Ujian Tengah Semester (UTS)", semester: "Genap 2025/2026", urutan: 6 },
            { tanggal: "1-6 Juni 2026", kegiatan: "Ujian Akhir Semester (UAS)", semester: "Genap 2025/2026", urutan: 7 },
            { tanggal: "15-19 Juni 2026", kegiatan: "Sidang Tugas Akhir", semester: "Genap 2025/2026", urutan: 8 },
        ],
    });
    console.log("  ✅ KalenderAkademik: 8 records");

    // === ALUMNI TESTIMONI ===
    await prisma.alumniTestimoni.createMany({
        data: [
            { nama: "Rizki Maulana", angkatan: "2018", perusahaan: "PT Telkom Indonesia", posisi: "Software Engineer", testimoni: "Ilmu yang didapat selama kuliah di TI UNIBALE sangat aplikatif dan langsung bisa diterapkan di dunia kerja." },
            { nama: "Anisa Putri", angkatan: "2017", perusahaan: "GoTo Group", posisi: "Data Scientist", testimoni: "Dosen-dosen yang kompeten dan fasilitas lab yang lengkap menjadi modal berharga untuk berkarir di tech industry." },
            { nama: "Dimas Prasetya", angkatan: "2019", perusahaan: "Startup Sendiri", posisi: "CEO & Founder", testimoni: "UNIBALE mengajarkan tidak hanya hard skills tapi juga entrepreneurship yang membantu saya membangun startup sendiri." },
        ],
    });
    console.log("  ✅ AlumniTestimoni: 3 records");

    // === STRUKTUR ORGANISASI ===
    await prisma.strukturOrganisasi.createMany({
        data: [
            { jabatan: "Dekan", nama: "Prof. Dr. H. Suryanto, M.Pd.", level: 0, urutan: 1 },
            { jabatan: "Wakil Dekan", nama: "Dr. Hj. Ratna Dewi, M.Si.", level: 0, urutan: 2 },
            { jabatan: "Ketua Program Studi", nama: "Dr. Ahmad Fauzi, M.Kom.", level: 1, urutan: 3 },
            { jabatan: "Sekretaris Program Studi", nama: "Ir. Bambang Prasetyo, M.Sc.", level: 1, urutan: 4 },
            { jabatan: "Koordinator Lab", nama: "Dr. Rudi Hartono, M.T.", level: 2, urutan: 5 },
            { jabatan: "Koordinator KP & TA", nama: "Dewi Kartika, S.Kom., M.Kom.", level: 2, urutan: 6 },
            { jabatan: "Koordinator MBKM", nama: "Andi Wijaya, S.Kom., M.Cs.", level: 2, urutan: 7 },
        ],
    });
    console.log("  ✅ StrukturOrganisasi: 7 records");

    // === GALERI ===
    await prisma.galeri.createMany({
        data: [
            { judul: "Seminar Nasional AI 2025", keterangan: "Seminar nasional kecerdasan buatan di Aula UNIBALE", gambar: "/uploads/placeholder.jpg", kategori: "Seminar", tanggal: new Date("2025-11-15") },
            { judul: "Workshop IoT 2025", keterangan: "Workshop Internet of Things bersama mahasiswa semester 5", gambar: "/uploads/placeholder.jpg", kategori: "Workshop", tanggal: new Date("2025-10-20") },
            { judul: "Wisuda Angkatan 2025", keterangan: "Wisuda sarjana Teknik Informatika periode Oktober 2025", gambar: "/uploads/placeholder.jpg", kategori: "Wisuda", tanggal: new Date("2025-10-05") },
        ],
    });
    console.log("  ✅ Galeri: 3 records");

    console.log("\n🎉 Seeding selesai!");
}

main()
    .then(async () => await prisma.$disconnect())
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
