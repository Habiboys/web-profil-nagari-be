const prisma = require('../lib/prisma');

const getPPID = async (req, res) => {
    try {
        const docs = await prisma.pPID.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.json(docs);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const createPPID = async (req, res) => {
    try {
        const { title, description, file, type } = req.body;
        const doc = await prisma.pPID.create({
            data: { title, description, file, type }
        });
        res.status(201).json(doc);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const updatePPID = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, file, type } = req.body;
        const doc = await prisma.pPID.update({
            where: { id: parseInt(id) },
            data: { title, description, file, type }
        });
        res.json(doc);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const deletePPID = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.pPID.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

module.exports = {
    getPPID,
    createPPID,
    updatePPID,
    deletePPID
};
