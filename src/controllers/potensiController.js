const prisma = require('../lib/prisma');

// Get all potensi
const getPotensi = async (req, res) => {
    try {
        const potensi = await prisma.potensi.findMany({
            orderBy: { order: 'asc' },
        });
        res.json(potensi);
    } catch (error) {
        console.error('Get potensi error:', error);
        res.status(500).json({ error: 'Gagal mengambil data potensi' });
    }
};

// Get potensi by ID
const getPotensiById = async (req, res) => {
    try {
        const { id } = req.params;
        const potensi = await prisma.potensi.findUnique({
            where: { id: parseInt(id) },
        });
        if (!potensi) {
            return res.status(404).json({ error: 'Potensi tidak ditemukan' });
        }
        res.json(potensi);
    } catch (error) {
        console.error('Get potensi by ID error:', error);
        res.status(500).json({ error: 'Gagal mengambil data potensi' });
    }
};

// Create potensi
const createPotensi = async (req, res) => {
    try {
        const { title, category, description, image, order } = req.body;
        const potensi = await prisma.potensi.create({
            data: {
                nagariId: 1, // Default nagari
                title,
                category,
                description,
                image,
                order: order || 0,
            },
        });
        res.status(201).json(potensi);
    } catch (error) {
        console.error('Create potensi error:', error);
        res.status(500).json({ error: 'Gagal membuat potensi' });
    }
};

// Update potensi
const updatePotensi = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, category, description, image, order } = req.body;
        const potensi = await prisma.potensi.update({
            where: { id: parseInt(id) },
            data: {
                title,
                category,
                description,
                image,
                order,
            },
        });
        res.json(potensi);
    } catch (error) {
        console.error('Update potensi error:', error);
        res.status(500).json({ error: 'Gagal mengupdate potensi' });
    }
};

// Delete potensi
const deletePotensi = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.potensi.delete({
            where: { id: parseInt(id) },
        });
        res.json({ message: 'Potensi berhasil dihapus' });
    } catch (error) {
        console.error('Delete potensi error:', error);
        res.status(500).json({ error: 'Gagal menghapus potensi' });
    }
};

module.exports = {
    getPotensi,
    getPotensiById,
    createPotensi,
    updatePotensi,
    deletePotensi,
};
