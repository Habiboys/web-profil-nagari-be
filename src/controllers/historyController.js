const prisma = require('../lib/prisma');

const getHistoryVersions = async (req, res) => {
    try {
        const history = await prisma.historyVersion.findMany();
        res.json(history);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const createHistoryVersion = async (req, res) => {
    try {
        const { title, content } = req.body;
        const history = await prisma.historyVersion.create({
            data: { title, content }
        });
        res.status(201).json(history);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const updateHistoryVersion = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content } = req.body;
        const history = await prisma.historyVersion.update({
            where: { id: parseInt(id) },
            data: { title, content }
        });
        res.json(history);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const deleteHistoryVersion = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.historyVersion.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

module.exports = {
    getHistoryVersions,
    createHistoryVersion,
    updateHistoryVersion,
    deleteHistoryVersion
};
