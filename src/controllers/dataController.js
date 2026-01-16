const prisma = require('../lib/prisma');

// ===== TOURISM CRUD =====
const getTourism = async (req, res) => {
    try {
        const tourism = await prisma.tourism.findMany();
        res.json(tourism);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const getTourismById = async (req, res) => {
    try {
        const { id } = req.params;
        const tourism = await prisma.tourism.findUnique({ where: { id: parseInt(id) } });
        if (!tourism) return res.status(404).json({ error: 'Not found' });
        res.json(tourism);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const createTourism = async (req, res) => {
    try {
        const tourism = await prisma.tourism.create({ data: req.body });
        res.status(201).json(tourism);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const updateTourism = async (req, res) => {
    try {
        const { id } = req.params;
        const tourism = await prisma.tourism.update({ where: { id: parseInt(id) }, data: req.body });
        res.json(tourism);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const deleteTourism = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.tourism.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

// ===== OFFICIALS CRUD =====
const getOfficials = async (req, res) => {
    try {
        const officials = await prisma.official.findMany({
            orderBy: { order: 'asc' },
            include: {
                parent: true,
                children: {
                    orderBy: { order: 'asc' }
                }
            }
        });
        res.json(officials);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const getOfficialById = async (req, res) => {
    try {
        const { id } = req.params;
        const official = await prisma.official.findUnique({ where: { id: parseInt(id) } });
        if (!official) return res.status(404).json({ error: 'Not found' });
        res.json(official);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const createOfficial = async (req, res) => {
    try {
        const official = await prisma.official.create({ data: req.body });
        res.status(201).json(official);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const updateOfficial = async (req, res) => {
    try {
        const { id } = req.params;
        const official = await prisma.official.update({ where: { id: parseInt(id) }, data: req.body });
        res.json(official);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const deleteOfficial = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.official.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

// ===== FACILITIES CRUD =====
const getFacilities = async (req, res) => {
    try {
        const facilities = await prisma.facility.findMany({
            orderBy: { category: 'asc' }
        });
        res.json(facilities);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const createFacility = async (req, res) => {
    try {
        const facility = await prisma.facility.create({ data: req.body });
        res.status(201).json(facility);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const updateFacility = async (req, res) => {
    try {
        const { id } = req.params;
        const facility = await prisma.facility.update({ where: { id: parseInt(id) }, data: req.body });
        res.json(facility);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const deleteFacility = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.facility.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

// ===== GALLERY CRUD =====
const getGallery = async (req, res) => {
    try {
        const gallery = await prisma.gallery.findMany({ orderBy: { order: 'asc' } });
        res.json(gallery);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const createGallery = async (req, res) => {
    try {
        const gallery = await prisma.gallery.create({ data: req.body });
        res.status(201).json(gallery);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const updateGallery = async (req, res) => {
    try {
        const { id } = req.params;
        const gallery = await prisma.gallery.update({ where: { id: parseInt(id) }, data: req.body });
        res.json(gallery);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const deleteGallery = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.gallery.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

// ===== COMMODITIES CRUD =====
const getCommodities = async (req, res) => {
    try {
        const commodities = await prisma.commodity.findMany();
        res.json(commodities);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const createCommodity = async (req, res) => {
    try {
        const commodity = await prisma.commodity.create({ data: req.body });
        res.status(201).json(commodity);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const updateCommodity = async (req, res) => {
    try {
        const { id } = req.params;
        const commodity = await prisma.commodity.update({ where: { id: parseInt(id) }, data: req.body });
        res.json(commodity);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const deleteCommodity = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.commodity.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = {
    getTourism, getTourismById, createTourism, updateTourism, deleteTourism,
    getOfficials, getOfficialById, createOfficial, updateOfficial, deleteOfficial,
    getFacilities, createFacility, updateFacility, deleteFacility,
    getGallery, createGallery, updateGallery, deleteGallery,
    getCommodities, createCommodity, updateCommodity, deleteCommodity
};
