const prisma = require('../lib/prisma');

// Helper to convert BigInt to string for JSON serialization
const serializeData = (data) => {
    return JSON.parse(JSON.stringify(data, (key, value) =>
        typeof value === 'bigint' ? value.toString() : value
    ));
};

// Get demographics data
const getDemographics = async (req, res) => {
    try {
        const demographics = await prisma.demographics.findFirst({
            orderBy: { year: 'desc' },
            include: { details: true }
        });

        if (!demographics) {
            // Return empty data instead of 404
            return res.json({
                id: null,
                year: new Date().getFullYear(),
                totalPopulation: 0,
                totalFamilies: 0,
                maleCount: 0,
                femaleCount: 0,
                ageGroups: [],
                education: [],
                jobs: [],
                religion: []
            });
        }

        const formatted = {
            id: demographics.id,
            year: demographics.year,
            totalPopulation: demographics.totalPopulation,
            totalFamilies: demographics.totalFamilies,
            maleCount: demographics.maleCount,
            femaleCount: demographics.femaleCount,
            ageGroups: demographics.details.filter(d => d.category === 'age'),
            education: demographics.details.filter(d => d.category === 'education'),
            jobs: demographics.details.filter(d => d.category === 'job'),
            religion: demographics.details.filter(d => d.category === 'religion')
        };

        res.json(formatted);
    } catch (error) {
        console.error('getDemographics error:', error);
        res.status(500).json({ error: 'Server error' });
    }
};

const updateDemographics = async (req, res) => {
    try {
        const { id } = req.params;
        const { totalPopulation, totalFamilies, maleCount, femaleCount, year } = req.body;

        const demographics = await prisma.demographics.update({
            where: { id: parseInt(id) },
            data: { totalPopulation, totalFamilies, maleCount, femaleCount, year }
        });

        res.json(demographics);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

// Get geography data
const getGeography = async (req, res) => {
    try {
        const geography = await prisma.geography.findFirst();

        if (!geography) {
            // Return empty data instead of 404
            return res.json({
                id: null,
                totalArea: 0,
                boundaryNorth: '',
                boundarySouth: '',
                boundaryWest: '',
                boundaryEast: ''
            });
        }

        // Fetch jorongs with land uses separately
        const jorongs = await prisma.jorong.findMany({
            include: { landUses: true }
        });

        res.json(serializeData({
            ...geography,
            jorongs
        }));
    } catch (error) {
        console.error('getGeography error:', error);
        res.status(500).json({ error: 'Server error' });
    }
};

const updateGeography = async (req, res) => {
    try {
        const { id } = req.params;
        const geography = await prisma.geography.update({
            where: { id: parseInt(id) },
            data: req.body
        });
        res.json(geography);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

// ===== JORONG CRUD =====
const getJorongs = async (req, res) => {
    try {
        const jorongs = await prisma.jorong.findMany({ include: { landUses: true } });
        res.json(jorongs);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const createJorong = async (req, res) => {
    try {
        const { name, area, distance, description } = req.body;
        const jorong = await prisma.jorong.create({
            data: {
                name,
                area: parseFloat(area) || 0,
                distance,
                description
            }
        });
        res.status(201).json(jorong);
    } catch (error) {
        console.error('createJorong error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const updateJorong = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, area, distance, description } = req.body;
        const jorong = await prisma.jorong.update({
            where: { id: parseInt(id) },
            data: {
                name,
                area: parseFloat(area) || 0,
                distance,
                description
            }
        });
        res.json(jorong);
    } catch (error) {
        console.error('updateJorong error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const deleteJorong = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.jorong.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Deleted' });
    } catch (error) {
        console.error('deleteJorong error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

// ===== MISSIONS CRUD =====
const getMissions = async (req, res) => {
    try {
        const missions = await prisma.mission.findMany({ orderBy: { order: 'asc' } });
        res.json(missions);
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const createMission = async (req, res) => {
    try {
        const { order, content } = req.body;
        const mission = await prisma.mission.create({
            data: {
                order: parseInt(order) || 0,
                content
            }
        });
        res.status(201).json(mission);
    } catch (error) {
        console.error('createMission error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const updateMission = async (req, res) => {
    try {
        const { id } = req.params;
        const { order, content } = req.body;
        const mission = await prisma.mission.update({
            where: { id: parseInt(id) },
            data: {
                order: parseInt(order) || 0,
                content
            }
        });
        res.json(mission);
    } catch (error) {
        console.error('updateMission error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const deleteMission = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.mission.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Deleted' });
    } catch (error) {
        console.error('deleteMission error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

// ===== INFRASTRUCTURE ASSETS CRUD =====
const getAssets = async (req, res) => {
    try {
        const assets = await prisma.infrastructureAsset.findMany();
        res.json(serializeData(assets));
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

const createAsset = async (req, res) => {
    try {
        const { name, category, value, year } = req.body;
        const asset = await prisma.infrastructureAsset.create({
            data: {
                name: name || '',
                category,
                value: BigInt(value || 0),
                year: parseInt(year)
            }
        });
        res.status(201).json(serializeData(asset));
    } catch (error) {
        console.error('createAsset error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const updateAsset = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, category, value, year } = req.body;
        const asset = await prisma.infrastructureAsset.update({
            where: { id: parseInt(id) },
            data: {
                name: name || '',
                category,
                value: BigInt(value || 0),
                year: parseInt(year)
            }
        });
        res.json(serializeData(asset));
    } catch (error) {
        console.error('updateAsset error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const deleteAsset = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.infrastructureAsset.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = {
    getDemographics, updateDemographics,
    getGeography, updateGeography,
    getJorongs, createJorong, updateJorong, deleteJorong,
    getMissions, createMission, updateMission, deleteMission,
    getAssets, createAsset, updateAsset, deleteAsset
};
