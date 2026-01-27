const prisma = require('../lib/prisma');

// ===== TOURISM CRUD =====
const getTourism = async (req, res) => {
    try {
        const tourism = await prisma.tourism.findMany();
        res.json(tourism);
    } catch (error) {
        console.error('getTourism Error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const getTourismById = async (req, res) => {
    try {
        const { id } = req.params;
        const tourism = await prisma.tourism.findUnique({ where: { id: parseInt(id) } });
        if (!tourism) return res.status(404).json({ error: 'Not found' });
        res.json(tourism);
    } catch (error) {
        console.error('getTourismById Error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const createTourism = async (req, res) => {
    try {
        // Log incoming body for debugging
        console.log('createTourism Body:', req.body);

        const { name, description, image, category, location } = req.body;

        const tourism = await prisma.tourism.create({
            data: {
                name,
                description,
                image,
                category,
                location
            }
        });
        res.status(201).json(tourism);
    } catch (error) {
        console.error('createTourism Error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const updateTourism = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, image, category, location } = req.body;

        console.log('updateTourism Body:', req.body);

        const tourism = await prisma.tourism.update({
            where: { id: parseInt(id) },
            data: {
                name,
                description,
                image,
                category,
                location
            }
        });
        res.json(tourism);
    } catch (error) {
        console.error('updateTourism Error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const deleteTourism = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.tourism.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Deleted' });
    } catch (error) {
        console.error('deleteTourism Error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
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
        const { name, position, image, parentId, order } = req.body;
        const official = await prisma.official.create({
            data: { name, position, image, parentId, order }
        });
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
        const { category, type, count, description } = req.body;
        // frontend sends 'description' but schema uses 'note'. Map it if needed.
        // Checking schema... it has 'note' String? @db.Text.
        // I'll map description from FE to note in BE.

        const facility = await prisma.facility.create({
            data: {
                category,
                type,
                count: parseInt(count),
                note: description // Map description to note
            }
        });
        res.status(201).json(facility);
    } catch (error) {
        console.error('createFacility Error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const updateFacility = async (req, res) => {
    try {
        const { id } = req.params;
        const { category, type, count, description } = req.body;

        const facility = await prisma.facility.update({
            where: { id: parseInt(id) },
            data: {
                category,
                type,
                count: parseInt(count),
                note: description
            }
        });
        res.json(facility);
    } catch (error) {
        console.error('updateFacility Error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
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
        const { title, image, category, order } = req.body;

        const gallery = await prisma.gallery.create({
            data: {
                title,
                image,
                category,
                order: parseInt(order) || 0
            }
        });
        res.status(201).json(gallery);
    } catch (error) {
        console.error('createGallery Error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const updateGallery = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, image, category, order } = req.body;

        const gallery = await prisma.gallery.update({
            where: { id: parseInt(id) },
            data: {
                title,
                image,
                category,
                order: parseInt(order) || 0
            }
        });
        res.json(gallery);
    } catch (error) {
        console.error('updateGallery Error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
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
        const { name, area, production, price } = req.body;

        const commodity = await prisma.commodity.create({
            data: {
                name,
                area: parseFloat(area) || 0,
                production,
                price
            }
        });
        res.status(201).json(commodity);
    } catch (error) {
        console.error('createCommodity Error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const updateCommodity = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, area, production, price } = req.body;

        const commodity = await prisma.commodity.update({
            where: { id: parseInt(id) },
            data: {
                name,
                area: parseFloat(area) || 0,
                production,
                price
            }
        });
        res.json(commodity);
    } catch (error) {
        console.error('updateCommodity Error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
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
