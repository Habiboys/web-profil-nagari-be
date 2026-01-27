const prisma = require('../lib/prisma');

// Get latest IDM
const getIDM = async (req, res) => {
    try {
        const idm = await prisma.iDM.findFirst({
            orderBy: { year: 'desc' }
        });
        res.json(idm || {});
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

// Get all IDM records
const getAllIDM = async (req, res) => {
    try {
        const records = await prisma.iDM.findMany({
            orderBy: { year: 'desc' }
        });
        res.json(records);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

// Create or Update IDM
const upsertIDM = async (req, res) => {
    try {
        const { year, score, status, scoreSocial, scoreEconomy, scoreEnv, prevScore, analysis, reportFile } = req.body;

        // Check if record for this year exists
        const existing = await prisma.iDM.findFirst({ where: { year: parseInt(year) } });

        let idm;
        if (existing) {
            idm = await prisma.iDM.update({
                where: { id: existing.id },
                data: { score, status, scoreSocial, scoreEconomy, scoreEnv, prevScore, analysis, reportFile }
            });
        } else {
            idm = await prisma.iDM.create({
                data: { year: parseInt(year), score, status, scoreSocial, scoreEconomy, scoreEnv, prevScore, analysis, reportFile }
            });
        }
        res.json(idm);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

// Delete IDM
const deleteIDM = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.iDM.delete({ where: { id: parseInt(id) } });
        res.json({ message: 'Deleted' });
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

module.exports = {
    getIDM,
    getAllIDM,
    upsertIDM,
    deleteIDM
};
