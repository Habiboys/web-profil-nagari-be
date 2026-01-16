const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding database...');

    // ===== CREATE USERS =====
    console.log('👤 Creating users...');
    const hashedPassword = await bcrypt.hash('admin123', 10);

    await prisma.user.createMany({
        data: [
            { name: 'Admin Nagari', email: 'admin@nagari.com', password: hashedPassword, role: 'admin' },
            { name: 'Editor', email: 'editor@nagari.com', password: hashedPassword, role: 'editor' }
        ],
        skipDuplicates: true
    });
    console.log('✅ Users created: admin@nagari.com / editor@nagari.com (password: admin123)');

    // ===== CREATE NAGARI PROFILE =====
    console.log('🏘️ Creating Nagari Profile...');
    const nagari = await prisma.nagariProfile.create({
        data: {
            name: "Nagari Talang Anau",
            kabupaten: "Kabupaten Lima Puluh Kota",
            kecamatan: "Kecamatan Gunuang Omeh",
            address: "Jorong Talang Anau, Kecamatan Gunuang Omeh, Kabupaten Lima Puluh Kota, Sumatera Barat",
            email: "nagari.talanganau@gmail.com",
            phone: "-",
            logo: "https://placehold.co/150",
            vision: "Bersatu Mewujudkan Nagari Talang Anau Yang Madani Dan Religius Di Bawah Naungan Pemerintahan Yang Bersih, Demokratis, Dan Adil Dalam Kerangka Adat Basandi Syarak, Syarak Basandi Kitabullah",
            headName: "Nusda Anandes, S.Pd",
            headPhoto: "https://placehold.co/300x400",
            headMessage: "Selamat datang di website resmi Nagari Talang Anau. Website ini merupakan wujud transparansi dan upaya peningkatan pelayanan kepada masyarakat.",
            historyIntro: "Sekitar lebih kurang seribu lima ratus tahun silam, menurut cerita dari orang tua-tua, asal usul sejarah Nagari Talang Anau terdapat 2 versi.",
            areaTotal: 1854,
            apbdesIncome: 1633576496,
            apbdesExpense: 1633717570,
            apbdesYear: 2025
        }
    });

    // ===== MISSIONS =====
    console.log('🎯 Creating Missions...');
    const missions = [
        "Meningkatkan tata kelola pemerintahan yang transparan dan demokratis dalam melayani masyarakat",
        "Meningkatkan pembangunan infrastruktur nagari",
        "Memaksimalkan peran serta pemangku adat sebagai suluah bendang dalam nagari",
        "Mendukung dan meningkatkan program keagamaan dalam mencapai masyarakat yang beriman dan bertaqwa",
        "Memotivasi dan mendukung pemuda, mahasiswa dan pelajar dalam berkarya"
    ];

    for (let i = 0; i < missions.length; i++) {
        await prisma.mission.create({
            data: { nagariId: nagari.id, order: i + 1, content: missions[i] }
        });
    }

    // ===== JORONG =====
    console.log('🏠 Creating Jorongs...');
    const jorongs = [
        { name: "Jorong Talang Anau", area: 683, description: "Pusat Pemerintahan Nagari" },
        { name: "Jorong Simpang Padang", area: 356, distance: "1,6 Km ke arah timur" },
        { name: "Jorong Luak Begak", area: 815, distance: "5 Km dari Jorong Talang Anau" }
    ];

    for (const j of jorongs) {
        await prisma.jorong.create({
            data: { nagariId: nagari.id, ...j }
        });
    }

    // ===== GEOGRAPHY =====
    console.log('🗺️ Creating Geography...');
    await prisma.geography.create({
        data: {
            nagariId: nagari.id,
            boundaryNorth: "Nagari Sungai Naning, Kecamatan Bukik Barisan",
            boundarySouth: "Nagari Pandam Gadang, Kecamatan Gunuang Omeh",
            boundaryWest: "Nagari Koto Tinggi, Kecamatan Gunuang Omeh",
            boundaryEast: "Nagari Tanjung Bungo, Kecamatan Suliki",
            elevationMin: 800,
            elevationMax: 1700,
            watershed: "DAS Indragiri",
            rainfall: 1800,
            temperature: 24
        }
    });

    // ===== DEMOGRAPHICS =====
    console.log('📊 Creating Demographics...');
    const demographics = await prisma.demographics.create({
        data: {
            nagariId: nagari.id,
            year: 2025,
            totalPopulation: 2037,
            totalFamilies: 748,
            maleCount: 1012,
            femaleCount: 1025
        }
    });

    // Demographic Details - Jobs
    const jobs = [
        { label: "Petani", value: 1023, percentage: 50.2 },
        { label: "Swasta", value: 198, percentage: 9.7 },
        { label: "Buruh", value: 152, percentage: 7.4 },
        { label: "Dagang", value: 95, percentage: 4.6 }
    ];

    for (const job of jobs) {
        await prisma.demographicDetail.create({
            data: { demographicsId: demographics.id, category: 'job', ...job }
        });
    }

    // ===== OFFICIALS (dengan hierarchy) =====
    console.log('👥 Creating Officials...');

    // Level 0: Wali Nagari
    const waliNagari = await prisma.official.create({
        data: { nagariId: nagari.id, name: "Nusda Anandes, S.Pd", position: "Wali Nagari", order: 1, image: "https://placehold.co/150" }
    });

    // Level 1: LPM, BAMUS, Sekretaris (parent = Wali Nagari)
    await prisma.official.create({
        data: { nagariId: nagari.id, name: "-", position: "LPM", order: 2, parentId: waliNagari.id }
    });
    await prisma.official.create({
        data: { nagariId: nagari.id, name: "-", position: "BAMUS", order: 3, parentId: waliNagari.id }
    });
    const sekretaris = await prisma.official.create({
        data: { nagariId: nagari.id, name: "Nurina Witria", position: "Sekretaris Nagari", order: 4, parentId: waliNagari.id, image: "https://placehold.co/150" }
    });

    // Level 2: KASI dan KAUR (parent = Sekretaris)
    await prisma.official.create({
        data: { nagariId: nagari.id, name: "Febi Oktaviana, S.Pd", position: "Kasi Pemerintahan", order: 5, parentId: sekretaris.id }
    });
    await prisma.official.create({
        data: { nagariId: nagari.id, name: "Aspel Musli", position: "Kasi Kesejahteraan", order: 6, parentId: sekretaris.id }
    });
    await prisma.official.create({
        data: { nagariId: nagari.id, name: "-", position: "Kasi Pelayanan", order: 7, parentId: sekretaris.id }
    });
    await prisma.official.create({
        data: { nagariId: nagari.id, name: "-", position: "Kaur Tata Usaha dan Umum", order: 8, parentId: sekretaris.id }
    });
    await prisma.official.create({
        data: { nagariId: nagari.id, name: "Desi Vehira Ningsh", position: "Kaur Keuangan", order: 9, parentId: sekretaris.id }
    });
    await prisma.official.create({
        data: { nagariId: nagari.id, name: "Nono Kurnia Fairus, M.M", position: "Kaur Perencanaan", order: 10, parentId: sekretaris.id }
    });

    // Kepala Jorong
    await prisma.official.create({
        data: { nagariId: nagari.id, name: "Ahyadi Davitra, S.T", position: "Kepala Jorong Talang Anau", order: 11 }
    });
    await prisma.official.create({
        data: { nagariId: nagari.id, name: "Akhda Andespa", position: "Kepala Jorong Simpang Padang", order: 12 }
    });
    await prisma.official.create({
        data: { nagariId: nagari.id, name: "Fauzi Marjidan", position: "Kepala Jorong Luak Begak", order: 13 }
    });

    // ===== FACILITIES =====
    console.log('🏫 Creating Facilities...');
    const facilities = [
        { category: "Peribadatan", type: "Masjid", count: 4 },
        { category: "Peribadatan", type: "Mushalla", count: 12 },
        { category: "Pendidikan", type: "PAUD", count: 3 },
        { category: "Pendidikan", type: "TK", count: 2 },
        { category: "Pendidikan", type: "SD/Sederajat", count: 4 },
        { category: "Pendidikan", type: "SMP/Sederajat", count: 1 },
        { category: "Kesehatan", type: "Posyandu", count: 6 },
        { category: "Kesehatan", type: "Pustu", count: 1 },
        { category: "Olahraga", type: "Lapangan Bola", count: 2 },
        { category: "Olahraga", type: "Lapangan Volley", count: 3 }
    ];

    for (const f of facilities) {
        await prisma.facility.create({
            data: { nagariId: nagari.id, ...f }
        });
    }

    // ===== COMMODITIES =====
    console.log('🌾 Creating Commodities...');
    const commodities = [
        { name: "Padi Sawah", area: 265, production: "792 Ton/tahun", price: "Rp 7.000/kg" },
        { name: "Jeruk Siam (Jesigo)", area: 150, production: "450 Ton/tahun", price: "Rp 10.000/kg" },
        { name: "Karet", area: 120, production: "80 Ton/tahun", price: "Rp 8.000/kg" },
        { name: "Gambir", area: 85, production: "17 Ton/tahun", price: "Rp 35.000/kg" },
        { name: "Kolang Kaling", area: 50, production: "25 Ton/tahun", price: "Rp 5.000/kg" }
    ];

    for (const c of commodities) {
        await prisma.commodity.create({
            data: { nagariId: nagari.id, ...c }
        });
    }

    // ===== TOURISM =====
    console.log('🏔️ Creating Tourism...');
    const tourisms = [
        { name: "Talempong Batu", description: "Situs bersejarah talempong batu", category: "Sejarah" },
        { name: "Puncak Nagata", description: "Wisata alam puncak dengan pemandangan indah", category: "Alam" },
        { name: "Ngalau Luak Begak", description: "Wisata gua alam di Luak Begak", category: "Alam" },
        { name: "Wisata Agro Kebun Jeruk", description: "Agrowisata kebun jeruk Jesigo", category: "Agrowisata" }
    ];

    for (const t of tourisms) {
        await prisma.tourism.create({
            data: { nagariId: nagari.id, image: "https://placehold.co/400x300", ...t }
        });
    }

    // ===== GALLERY =====
    console.log('🖼️ Creating Gallery...');
    const galleries = [
        { title: "Kantor Wali Nagari", category: "Pemerintahan", order: 1 },
        { title: "Masjid Raya Talang Anau", category: "Fasilitas", order: 2 },
        { title: "Puncak Nagata", category: "Wisata", order: 3 },
        { title: "Panen Jeruk Jesigo", category: "Pertanian", order: 4 }
    ];

    for (const g of galleries) {
        await prisma.gallery.create({
            data: { nagariId: nagari.id, image: "https://placehold.co/400x300", ...g }
        });
    }

    // ===== PRODUCTS =====
    console.log('🛒 Creating Products...');
    const products = [
        { name: "Jeruk Siam Gunuang Omeh (Jesigo)", price: 10000, sellerName: "Petani Talang Anau", sellerPhone: "081234567890", category: "Pertanian" },
        { name: "Gula Aren Asli", price: 24000, sellerName: "Pengrajin Gula Aren", sellerPhone: "081234567891", category: "Olahan" },
        { name: "Kolang Kaling Segar", price: 5000, sellerName: "Petani Kolang Kaling", sellerPhone: "081234567892", category: "Pertanian" }
    ];

    for (const p of products) {
        await prisma.product.create({
            data: { nagariId: nagari.id, image: "https://placehold.co/200", ...p }
        });
    }

    // ===== NEWS =====
    console.log('📰 Creating News...');
    const news = [
        { title: "Musyawarah Nagari Talang Anau 2025", category: "Pemerintahan", summary: "Nagari Talang Anau melaksanakan musyawarah nagari untuk pembahasan program prioritas tahun 2025." },
        { title: "Panen Raya Jeruk Jesigo", category: "Pertanian", summary: "Petani jeruk Jesigo di Nagari Talang Anau merayakan panen raya dengan hasil yang melimpah." },
        { title: "Pembangunan Infrastruktur Jorong", category: "Pembangunan", summary: "Pembangunan rabat beton jalan usaha tani di tiga jorong terus dikerjakan." }
    ];

    for (const n of news) {
        await prisma.news.create({
            data: {
                nagariId: nagari.id,
                title: n.title,
                slug: n.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
                content: `<p>${n.summary}</p>`,
                summary: n.summary,
                category: n.category,
                image: "https://placehold.co/400x250",
                publishedAt: new Date()
            }
        });
    }

    // ===== ASSETS =====
    console.log('🏗️ Creating Assets...');
    const assets = [
        { category: "Tanah", value: 2500000000, year: 2025 },
        { category: "Gedung dan Bangunan", value: 1850000000, year: 2025 },
        { category: "Peralatan dan Mesin", value: 350000000, year: 2025 },
        { category: "Jalan, Irigasi dan Jaringan", value: 4200000000, year: 2025 },
        { category: "Aset Tetap Lainnya", value: 125000000, year: 2025 }
    ];

    for (const a of assets) {
        await prisma.infrastructureAsset.create({
            data: { nagariId: nagari.id, ...a }
        });
    }

    console.log('');
    console.log('✅ Seeding completed!');
    console.log('');
    console.log('📌 Login credentials:');
    console.log('   Email: admin@nagari.com');
    console.log('   Password: admin123');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
