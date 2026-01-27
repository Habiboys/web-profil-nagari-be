const prisma = require('../lib/prisma');

const getPageHeroes = async (req, res) => {
    try {
        const heroes = await prisma.pageHero.findMany();
        res.json(heroes);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const getPageHeroByName = async (req, res) => {
    try {
        const { name } = req.params;
        const hero = await prisma.pageHero.findUnique({ where: { page: name } });
        if (!hero) return res.status(404).json({ error: 'Page hero not found' });
        res.json(hero);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

const updatePageHero = async (req, res) => {
    try {
        const { page } = req.params;
        const { image, title, subtitle } = req.body;

        // Use empty string as default if image not provided
        const imageValue = image || '';

        const hero = await prisma.pageHero.upsert({
            where: { page },
            update: { image: imageValue, title, subtitle },
            create: { page, image: imageValue, title, subtitle }
        });
        res.json(hero);
    } catch (error) {
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

module.exports = {
    getPageHeroes,
    getPageHeroByName,
    updatePageHero
};

