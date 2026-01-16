const prisma = require('../lib/prisma');

// Helper to convert BigInt to string for JSON serialization
const serializeData = (data) => {
    return JSON.parse(JSON.stringify(data, (key, value) =>
        typeof value === 'bigint' ? value.toString() : value
    ));
};

// Get profile with all related data
const getProfile = async (req, res) => {
    try {
        const profile = await prisma.nagariProfile.findFirst({
            include: {
                missions: { orderBy: { order: 'asc' } },
                historyVersions: true,
            }
        });

        if (!profile) {
            return res.status(404).json({ error: 'Profile not found' });
        }

        res.json(serializeData(profile));
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

// Update profile
const updateProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;

        const profile = await prisma.nagariProfile.update({
            where: { id: parseInt(id) },
            data
        });

        res.json(profile);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = { getProfile, updateProfile };
