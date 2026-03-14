const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  await prisma.newsArticle.createMany({
    data: [
      {
        title: "Perusahaan XYZ Meluncurkan Produk Baru",
        content: "Perusahaan XYZ hari ini mengumumkan peluncuran produk inovatif terbaru mereka...",
        author: "John Doe",
        thumbnail: "public/uploads/default-thumbnail.jpg",
        published: true
      },
      {
        title: "Pasar Saham Mengalami Kenaikan Signifikan",
        content: "Indeks harga saham gabungan terpantau naik 2% pada penutupan perdagangan hari ini...",
        author: "Jane Smith",
        thumbnail: "public/uploads/default-thumbnail.jpg",
        published: true
      },
      {
        title: "Cuaca Ekstrem Melanda Berbagai Daerah",
        content: "Badan Meteorologi mengingatkan masyarakat akan potensi cuaca ekstrem di berbagai wilayah...",
        author: "Budi Santoso",
        thumbnail: "public/uploads/default-thumbnail.jpg",
        published: true
      },
      {
        title: "Draft Berita: Panduan Investasi Pemula",
        content: "Banyak orang mulai sadar pentingnya investasi sedini mungkin...",
        author: "Jane Smith",
        thumbnail: "public/uploads/default-thumbnail.jpg",
        published: false
      },
      {
        title: "Draft Berita: Teknologi AI Semakin Berkembang",
        content: "Perkembangan kecerdasan buatan telah mencapai titik yang mencengangkan...",
        author: "John Doe",
        thumbnail: "public/uploads/default-thumbnail.jpg",
        published: false
      }
    ]
  });
  console.log("Seeding finished.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
