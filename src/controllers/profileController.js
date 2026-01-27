const prisma = require('../lib/prisma');

// Helper to convert BigInt to string for JSON serialization
const serializeData = (data) => {
    return JSON.parse(JSON.stringify(data, (key, value) =>
        typeof value === 'bigint' ? value.toString() : value
    ));
};

// Get profile (only one profile exists)
const getProfile = async (req, res) => {
    try {
        let profile = await prisma.nagariProfile.findFirst();

        // If no profile exists, create a default one
        if (!profile) {
            profile = await prisma.nagariProfile.create({
                data: {
                    name: 'Nagari Talang Anau',
                    kabupaten: 'Lima Puluh Kota',
                    kecamatan: 'Gunuang Omeh',
                    address: '-',
                    vision: '-'
                }
            });
        }

        // Fetch related data
        const missions = await prisma.mission.findMany({ orderBy: { order: 'asc' } });
        const historyVersions = await prisma.historyVersion.findMany();

        res.json(serializeData({
            ...profile,
            missions,
            historyVersions
        }));
    } catch (error) {
        console.error('getProfile error:', error);
        res.status(500).json({ error: 'Server error' });
    }
};

// Update profile (upsert - create if not exists, update if exists)
const updateProfile = async (req, res) => {
    try {
        const data = req.body;

        // Find the existing profile first
        const existingProfile = await prisma.nagariProfile.findFirst();

        let profile;
        if (existingProfile) {
            // Update existing profile
            profile = await prisma.nagariProfile.update({
                where: { id: existingProfile.id },
                data
            });
        } else {
            // Create new profile with the data
            profile = await prisma.nagariProfile.create({
                data: {
                    name: data.name || 'Nagari',
                    kabupaten: data.kabupaten || '-',
                    kecamatan: data.kecamatan || '-',
                    address: data.address || '-',
                    vision: data.vision || '-',
                    email: data.email,
                    phone: data.phone,
                    logo: data.logo,
                    headName: data.headName,
                    headPhoto: data.headPhoto,
                    headMessage: data.headMessage,
                    historyIntro: data.historyIntro
                }
            });
        }

        res.json(serializeData(profile));
    } catch (error) {
        console.error('updateProfile error:', error);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = { getProfile, updateProfile };
