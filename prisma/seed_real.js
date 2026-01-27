const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Seeding database with REAL DATA...');

    // ===== 1. CLEAR EXISTING DATA =====
    await prisma.demographicDetail.deleteMany();
    await prisma.demographics.deleteMany();
    await prisma.landUse.deleteMany();
    await prisma.jorong.deleteMany();
    await prisma.mission.deleteMany();
    await prisma.historyVersion.deleteMany();
    await prisma.geography.deleteMany();
    await prisma.facility.deleteMany();
    await prisma.tourism.deleteMany();
    await prisma.potensi.deleteMany();
    await prisma.commodity.deleteMany();
    await prisma.official.deleteMany();
    await prisma.news.deleteMany();
    await prisma.product.deleteMany();
    await prisma.gallery.deleteMany();
    await prisma.publicService.deleteMany();
    await prisma.infrastructureAsset.deleteMany();
    await prisma.user.deleteMany();
    await prisma.nagariProfile.deleteMany();
    await prisma.infographic.deleteMany();
    await prisma.pPID.deleteMany();
    await prisma.pageHero.deleteMany();

    console.log('🧹 Old data cleared.');

    // ===== 2. CREATE USERS =====
    console.log('👤 Creating users...');
    const hashedPassword = await bcrypt.hash('admin123', 10);

    await prisma.user.createMany({
        data: [
            { name: 'Admin Nagari', email: 'admin@nagari.com', password: hashedPassword, role: 'admin' },
            { name: 'Editor', email: 'editor@nagari.com', password: hashedPassword, role: 'editor' }
        ],
        skipDuplicates: true
    });

    // ===== 3. CREATE NAGARI PROFILE =====
    console.log('🏘️ Creating Nagari Profile...');
    await prisma.nagariProfile.create({
        data: {
            name: "Nagari Talang Anau",
            kabupaten: "Lima Puluh Kota",
            kecamatan: "Gunuang Omeh",
            address: "Jorong Talang Anau, Kecamatan Gunuang Omeh, Kabupaten Lima Puluh Kota, Sumatera Barat",
            email: "nagari.talanganau@gmail.com",
            phone: "-",
            logo: "https://placehold.co/150",
            vision: "Bersatu Mewujudkan Nagari Talang Anau Yang Madani Dan Religius Di Bawah Naungan Pemerintahan Yang Bersih, Demokratis, Dan Adil Dalam Kerangka Adat Basandi Syarak, Syarak Basandi Kitabullah",
            headName: "Nusda Anandes, S.Pd",
            headPhoto: "https://placehold.co/300x400",
            headMessage: "Selamat datang di website resmi Nagari Talang Anau. Website ini merupakan wujud transparansi dan upaya peningkatan pelayanan kepada masyarakat.",
            historyIntro: "Sekitar lebih kurang seribu lima ratus tahun silam, menurut cerita dari orang tua-tua, asal usul sejarah Nagari Talang Anau terdapat 2 versi. Versi pertama berkaitan dengan keturunan Dt. Kondo dan Dt. Bandaro. Versi kedua berkaitan dengan pohon Talang yang tumbuh di atas pohon Enau.",
            areaTotal: 1854,
            apbdesIncome: 1633576496,
            apbdesExpense: 1633717570,
            apbdesYear: 2025
        }
    });

    // ===== 4. HISTORY VERSIONS =====
    console.log('📜 Creating History...');
    await prisma.historyVersion.createMany({
        data: [
            {
                title: "Versi Pertama (Asal Mula Nama)",
                content: "Versi pertama mengatakan bahwa, setelah dihuni oleh manusia nenek moyang pertama yang bermukim di suatu tempat bernama baliak tompat, dengan selang waktu yang tidak beberapa lama datang pula rombongan kedua keturunan koto loweh dibawah pimpinan Dt Kondo, beberapa tahun kemudian setelah semakin berkembangnya penduduk dan telah ada beberapa orang niniak mamak maka bermaksudlah mendirikan Nagari sedangkan pasukuan masih belum lengkap, baru yang ada pasukuan sudut Sembilan dibawah pimpinan Dt Mongguang dan pasukuan sudut nan limo dibawah pimpinan Dt Bandaro. Kemudian didirikanlah pandangan kesebuah kota yang dinamakan Luak Begak disana ada pimpinan sudut nan empat waktu itu Dt. Biso Dirajo, baru ada tiga orang pimpinan atau keempat suku, karena tidak dapat membentuk suatu Nagari, maka sebutlah Toalangno (bahasa sangsekerta) dari situlah asal katanya Talang Anau, kemudian karena tidak cukup pasukuan maka dijemputlah salah seorang dunsanak dari sudut nan enam ke Agam yang bergelar Dt.Perpatiah Nan Sabatang, setelah lengkap keempat suku empat orang maka didirikanlah Nagari yaitu Talang Anau."
            },
            {
                title: "Versi Kedua (Pohon)",
                content: "Versi kedua mengatakan bahwa setelah dihuni oleh kelompok pertama dan kedua, mereka menemukan waktu itu ada sebuah pohon yang aneh, konon ceritanya pohon talang tumbuh di atas pohon enau justru itu diberi nama Talang Anau."
            },
            {
                title: "Pembentukan Nagari",
                content: "Maka dari asal usul di atas terjadilah nagari: Taratak mulo dibuek, Sudah taratak menjadi dusun, Sudah dusun menjadi kampoang, Baru bakoto banagari. Dengan bukti bahwa ada namanya kapalo koto yaitu yang terletak di Luak Begak dan ada namanya ujuang koto yaitu di Talang Anau. Syarat berdirinya nagari: Basosok bajurami, Basawah baladang, Batanjung bapanjamuran, Balumbung baperong, Bahalaman bapamedanan, Balabuah batapian, Babalai bamusajik, Bapanghulu bakaampek suku."
            }
        ]
    });

    // ===== 5. MISSIONS =====
    console.log('🎯 Creating Missions...');
    const missions = [
        "Meningkatkan tata kelola pemerintahan yang transparan dan demokratis dalam melayani masyarakat",
        "Meningkatkan pembangunan infrastruktur nagari",
        "Memaksimalkan peran serta pemangku adat sebagai suluah bendang dalam nagari",
        "Mendukung dan meningkatkan program keagamaan dalam mencapai masyarakat yang beriman dan bertaqwa",
        "Memotivasi dan mendukung pemuda, mahasiswa dan pelajar dalam berkarya dan pengembangan diri menuju prestasi yang gemilang",
        "Memaksimalkan peran serta kelompok usaha kecil dan menengah sebagai ujung tombak meningkatkan ekonomi masyarakat",
        "Mewujudkan hubungan harmonis antara pemerintah dengan seluruh elemen masyarakat",
        "Memaksimalkan peran serta perantau untuk seayun, selangkah dalam membangun Nagari Talang Anau menjadi kiblat nagari berprestasi di Lima Puluh Kota",
        "Memaksimalkan Pelayanan Masyarakat di bidang kesehatan",
        "Memaksimalkan pelayanan masyarakat di bidang pendidikan",
        "Memaksimalkan pelayanan sosial dalam penanggulangan bencana alam"
    ];

    for (let i = 0; i < missions.length; i++) {
        await prisma.mission.create({
            data: { order: i + 1, content: missions[i] }
        });
    }

    // ===== 6. JORONG & LAND USE =====
    console.log('🏠 Creating Jorongs...');
    const jorongsData = [
        {
            name: "Jorong Talang Anau",
            area: 683,
            description: "Pusat Pemerintahan Nagari",
            landUse: { dryLand: 559, wetLand: 83, housing: 7, forest: 34 }
        },
        {
            name: "Jorong Simpang Padang",
            area: 356,
            distance: "1,6 Km ke arah timur",
            landUse: { dryLand: 266, wetLand: 50, housing: 5, forest: 35 }
        },
        {
            name: "Jorong Luak Begak",
            area: 815,
            distance: "5 Km dari Jorong Talang Anau",
            landUse: { dryLand: 535, wetLand: 32, housing: 4, forest: 244 }
        }
    ];

    for (const j of jorongsData) {
        const { landUse, ...jorongData } = j;
        const createdJorong = await prisma.jorong.create({
            data: { ...jorongData }
        });

        if (landUse) {
            await prisma.landUse.create({
                data: {
                    jorongId: createdJorong.id,
                    ...landUse
                }
            });
        }
    }

    // ===== 7. GEOGRAPHY =====
    console.log('🗺️ Creating Geography...');
    await prisma.geography.create({
        data: {
            boundaryNorth: "Nagari Sungai Naning Kecamatan Bukik Barisan",
            boundarySouth: "Nagari Pandam Gadang Kecamatan Gunuang Omeh",
            boundaryWest: "Nagari Koto Tinggi Kecamatan Gunuang Omeh",
            boundaryEast: "Nagari Tanjung Bungo Kecamatan Suliki",
            elevationMin: 800,
            elevationMax: 1700,
            watershed: "DAS Indragiri (Sub DAS Sinamar)",
            rainfall: 1800,
            temperature: 24
        }
    });

    // ===== 8. DEMOGRAPHICS =====
    console.log('📊 Creating Demographics...');
    const demographics = await prisma.demographics.create({
        data: {
            year: 2025,
            totalPopulation: 2037,
            totalFamilies: 748,
            maleCount: 1012,
            femaleCount: 1025
        }
    });

    const jobs = [
        { label: "Petani", value: 1023, percentage: 50.2 },
        { label: "Swasta", value: 198, percentage: 9.7 },
        { label: "Buruh", value: 152, percentage: 7.4 },
        { label: "Dagang", value: 95, percentage: 4.6 },
        { label: "PNS", value: 28, percentage: 1.3 },
        { label: "Pengangguran", value: 210, percentage: 10.3 },
        { label: "Lain-lain", value: 222, percentage: 10.8 }
    ];

    for (const job of jobs) {
        await prisma.demographicDetail.create({
            data: { demographicsId: demographics.id, category: 'job', ...job }
        });
    }

    // Education (Approximated from text "Tingkat pendidikan")
    const education = [
        { label: "SD", value: 1256, percentage: 47.5 }, // Data seems mismatched in text vs percentage, using text values
        { label: "SLTP", value: 183, percentage: 25.4 },
        { label: "SLTA", value: 228, percentage: 19.9 },
        { label: "Diploma / Sarjana", value: 106, percentage: 7.2 }
    ];

    for (const edu of education) {
        await prisma.demographicDetail.create({
            data: { demographicsId: demographics.id, category: 'education', ...edu }
        });
    }

    // ===== 9. ASSETS =====
    console.log('🏗️ Creating Assets...');
    // Tanah
    const assetsTanah = [
        { category: "Tanah", note: "Tanah Poskesri Talang Anau (2004)", value: 32000000, year: 2004 },
        { category: "Tanah", note: "Tanah Kantor Wali Nagari (2023)", value: 95000000, year: 2023 },
    ];
    // Kendaraan
    const assetsKendaraan = [
        { category: "Peralatan dan Mesin", note: "Sepeda Motor Win (2004)", value: 9000000, year: 2004 },
        { category: "Peralatan dan Mesin", note: "Sepeda Motor Supra X (2016) - BA 5962 C", value: 16922300, year: 2016 },
        { category: "Peralatan dan Mesin", note: "Sepeda Motor Supra X (2016) - BA 5629 C", value: 16922260, year: 2016 },
        { category: "Peralatan dan Mesin", note: "Sepeda Motor Supra X (2017) - BA 3048 C", value: 17290000, year: 2017 },
        { category: "Peralatan dan Mesin", note: "Becak Motor (2021) - BA 2331 C", value: 30000000, year: 2021 },
    ];
    // Buildings summary from table
    const assetsBangunan = [
        { category: "Gedung dan Bangunan", note: "Kantor Wali Nagari (2003)", value: 100000000, year: 2003 },
        { category: "Gedung dan Bangunan", note: "Pembangunan Los Pasar Nagari (2015)", value: 12494646, year: 2015 },
        { category: "Gedung dan Bangunan", note: "Rehabilitas Pasar nagari (2016)", value: 32757000, year: 2016 },
        { category: "Gedung dan Bangunan", note: "Pembangunan Kantor Jorong Simpang Padang (2019)", value: 173748592, year: 2019 },
        { category: "Gedung dan Bangunan", note: "Kantor Wali Nagari Talang Anau (2024)", value: 268297100, year: 2024 },
    ];

    const allAssets = [...assetsTanah, ...assetsKendaraan, ...assetsBangunan];

    for (const a of allAssets) {
        await prisma.infrastructureAsset.create({
            data: {
                category: a.category,
                value: BigInt(parseInt(a.value)),
                year: a.year
            }
        });
    }

    // ===== 10. FACILITIES =====
    console.log('🏫 Creating Facilities...');
    const facilities = [
        { category: "worship", type: "Masjid", count: 5 },
        { category: "worship", type: "Mushalla", count: 12 }, // Assuming 1 + 11 from text context often implies totals
        { category: "worship", type: "Surau", count: 7 },
        { category: "education", type: "PAUD", count: 3 }, // Not explicitly in 2.5 but inferred
        { category: "education", type: "TK", count: 3 },
        { category: "education", type: "SD", count: 3 },
        { category: "education", type: "MTSs", count: 1 },
        { category: "health", type: "Posyandu", count: 3 },
        { category: "health", type: "Poskesri", count: 2 },
        { category: "health", type: "Polindes", count: 1 },
        { category: "sports", type: "Lapangan Bola Kaki", count: 2 },
        { category: "sports", type: "Lapangan Bola Volley", count: 3 }
    ];

    for (const f of facilities) {
        await prisma.facility.create({
            data: { ...f }
        });
    }

    // ===== 11. COMMODITIES =====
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
            data: { ...c }
        });
    }

    // ===== 12. OFFICIALS =====
    console.log('👥 Creating Officials...');
    // Wali Nagari
    const wali = await prisma.official.create({
        data: { name: "Nusda Anandes, S.Pd", position: "Wali Nagari", order: 1, image: "https://placehold.co/150" }
    });

    // Sekretaris
    const sekretaris = await prisma.official.create({
        data: { name: "Nurina Witria", position: "Sekretaris Nagari", order: 2, parentId: wali.id, image: "https://placehold.co/150" }
    });

    // Kasi / Kaur
    const staff = [
        { name: "Febi Oktaviana, S.Pd", position: "Kasi Pemerintahan" },
        { name: "Aspel Musli", position: "Kasi Kesejahteraan" },
        { name: "-", position: "Kasi Pelayanan" },
        { name: "-", position: "Kaur Tata Usaha dan Umum" },
        { name: "Desi Vehira Ningsh", position: "Kaur Keuangan" },
        { name: "Nono Kurnia Fairus, M.M", position: "Kaur Perencanaan" }
    ];

    let order = 3;
    for (const s of staff) {
        await prisma.official.create({
            data: { ...s, order: order++, parentId: sekretaris.id }
        });
    }

    // Kepala Jorong
    const jorongHeads = [
        { name: "Ahyadi Davitra, S.T", position: "Kepala Jorong Talang Anau" },
        { name: "Akhda Andespa", position: "Kepala Jorong Simpang Padang" },
        { name: "Fauzi Marjidan", position: "Kepala Jorong Luak Begak" }
    ];

    for (const h of jorongHeads) {
        await prisma.official.create({
            data: { ...h, order: order++ }
        });
    }

    // ===== 13. TOURISM =====
    console.log('🏔️ Creating Tourism...');
    const tourisms = [
        { name: "Talempong Batu", description: "Situs bersejarah talempong batu", category: "Sejarah", location: "Jorong Talang Anau" },
        { name: "Puncak Nagata", description: "Wisata alam puncak dengan pemandangan indah", category: "Alam", location: "Jorong Simpang Padang" },
        { name: "Ngalau Luak Begak", description: "Wisata gua alam di Luak Begak", category: "Alam", location: "Jorong Luak Begak" },
        { name: "Wisata Agro Kebun Jeruk", description: "Agrowisata kebun jeruk Jesigo", category: "Agrowisata", location: "Talang Anau" }
    ];

    for (const t of tourisms) {
        await prisma.tourism.create({
            data: { image: "https://placehold.co/400x300", ...t }
        });
    }

    // ===== 14. PAGE HEROES (DEFAULTS) =====
    console.log('🖼️ Creating Page Heroes...');
    const heroes = [
        { page: "home", title: "Selamat Datang di Nagari Talang Anau", subtitle: "Mewujudkan Nagari Madani dan Religius" },
        { page: "profile", title: "Profil Nagari", subtitle: "Sejarah, Visi Misi, dan Wilayah" },
        { page: "institutions", title: "Lembaga Nagari", subtitle: "Bersinergi Membangun Nagari" },
        { page: "statistics", title: "Data Statistik", subtitle: "Transparansi Data Penduduk dan Potensi" },
        { page: "tourism", title: "Destinasi Wisata", subtitle: "Jelajahi Keindahan Alam dan Budaya" },
        { page: "news", title: "Kabar Nagari", subtitle: "Informasi Terkini Kegiatan Nagari" },
        { page: "ppid", title: "PPID", subtitle: "Pejabat Pengelola Informasi dan Dokumentasi" },
    ];

    for (const h of heroes) {
        await prisma.pageHero.create({
            data: { image: "https://placehold.co/1200x400", ...h }
        });
    }

    // ===== 15. PPID DATA (SAMPLE) =====
    console.log('📄 Creating PPID Data...');
    const ppidData = [
        { title: "APB Nagari 2025", type: "Berkala", description: "Dokumen Anggaran Pendapatan dan Belanja Nagari Tahun 2025" },
        { title: "Laporan Kinerja Wali Nagari 2024", type: "Berkala", description: "Laporan pertanggungjawaban kinerja tahunan" },
        { title: "Prosedur Layanan Surat", type: "Serta Merta", description: "Panduan pengurusan surat menyurat bagi masyarakat" }
    ];

    for (const p of ppidData) {
        await prisma.pPID.create({
            data: { ...p }
        });
    }

    console.log('✅ Real Data Seeding completed successfully!');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
