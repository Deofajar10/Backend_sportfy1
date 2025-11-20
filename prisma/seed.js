// prisma/seed.js
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log("Mulai mengisi data lapangan...");

  // Data ini diambil dari file SchedulePage.jsx Anda
  const courts = [
    {
      id: 'futsal-sintetis-1',
      name: 'Lapangan Futsal Sintetis A',
      sport: 'Futsal',
      pricePerHour: 150000,
      facilities: 'Kamera CCTV,Shower,Ruang Ganti,Toilet',
      imageUrl: 'https://media.istockphoto.com/id/2235666079/id/foto/mini-soccer.jpg?s=612x612&w=0&k=20&c=MzaD53iLQPccu_xVv7ASNr-MmtykdCz8ua7SWPrguUA='
    },
    {
      id: 'futsal-sintetis-2',
      name: 'Lapangan Futsal Sintetis B',
      sport: 'Futsal',
      pricePerHour: 150000,
      facilities: 'Kamera CCTV,Shower,Ruang Ganti,Toilet',
      imageUrl: 'https://media.istockphoto.com/id/2235666079/id/foto/mini-soccer.jpg?s=612x612&w=0&k=20&c=MzaD53iLQPccu_xVv7ASNr-MmtykdCz8ua7SWPrguUA='
    },
    {
      id: 'futsal-sintetis-3',
      name: 'Lapangan Futsal Sintetis C',
      sport: 'Futsal',
      pricePerHour: 150000,
      facilities: 'Kamera CCTV,Shower,Ruang Ganti,Toilet',
      imageUrl: 'https://media.istockphoto.com/id/2235666079/id/foto/mini-soccer.jpg?s=612x612&w=0&k=20&c=MzaD53iLQPccu_xVv7ASNr-MmtykdCz8ua7SWPrguUA='
    },
    {
      id: 'futsal-semen-1',
      name: 'Lapangan Futsal Semen A',
      sport: 'Futsal',
      pricePerHour: 120000,
      facilities: 'Kamera CCTV,Toilet,Parkir Luas',
      imageUrl: 'https://jasakontraktorlapangan.id/wp-content/uploads/2023/06/Jasa-Pembuatan-Lapangan-Futsal-Kendari.jpg'
    },
    {
      id: 'voli-indoor-1',
      name: 'Lapangan Voli Indoor A',
      sport: 'Voli',
      pricePerHour: 180000,
      facilities: 'AC,Shower,Ruang Ganti,Toilet,Kamera CCTV',
      imageUrl: 'https://tse2.mm.bing.net/th/id/OIP.bvUlPMIDtEFC8hkehPezDgHaE8?pid=Api&P=0&h=180'
    },
    {
      id: 'basket-indoor-1',
      name: 'Lapangan Basket Indoor A',
      sport: 'Basket',
      pricePerHour: 200000,
      facilities: 'AC,Shower,Ruang Ganti,Toilet,Kamera CCTV',
      imageUrl: 'https://images.unsplash.com/photo-1559369064-c4d65141e408'
    }
  ];

  for (const court of courts) {
    await prisma.court.upsert({
      where: { id: court.id },
      update: {}, // Jika data sudah ada, biarkan saja
      create: court, // Jika data belum ada, buat baru
    });
  }
  
  console.log("✅ Data lapangan berhasil dibuat!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });   