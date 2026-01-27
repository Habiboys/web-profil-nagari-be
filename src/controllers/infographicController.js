const prisma = require('../lib/prisma');

const getInfographics = async (req, res) => {
    try {
        const infographics = await prisma.infographic.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json(infographics);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const createInfographic = async (req, res) => {
    try {
        const { title, image, description } = req.body;
        const infographic = await prisma.infographic.create({
            data: { title, image, description }
        });
        res.status(201).json(infographic);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const updateInfographic = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, image, description } = req.body;
        const infographic = await prisma.infographic.update({
            where: { id: parseInt(id) },
            data: { title, image, description }
        });
        res.json(infographic);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const deleteInfographic = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.infographic.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

module.exports = {
    getInfographics,
    createInfographic,
    updateInfographic,
    deleteInfographic
};
