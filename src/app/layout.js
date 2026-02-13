import "./globals.css";

export const metadata = {
  title: "Teknik Informatika — Universitas Bale Bandung",
  description:
    "Program Studi Teknik Informatika Universitas Bale Bandung — Mencetak lulusan yang kompeten di bidang teknologi informasi dan siap bersaing di era digital.",
  keywords: ["Teknik Informatika", "Universitas Bale Bandung", "UNIBALE", "Prodi TI"],
  authors: [{ name: "Prodi Teknik Informatika UNIBALE" }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Outfit:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
