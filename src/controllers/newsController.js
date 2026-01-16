const prisma = require('../lib/prisma');

// Get all news
const getNews = async (req, res) => {
    try {
        const { page = 1, limit = 10, category } = req.query;
        const skip = (page - 1) * limit;

        const where = category ? { category } : {};

        const [news, total] = await Promise.all([
            prisma.news.findMany({
                where,
                orderBy: { publishedAt: 'desc' },
                skip,
                take: parseInt(limit),
            }),
            prisma.news.count({ where })
        ]);

        res.json({
            data: news,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                totalPages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

// Get single news
const getNewsById = async (req, res) => {
    try {
        const { id } = req.params;
        const news = await prisma.news.findUnique({
            where: { id: parseInt(id) }
        });

        if (!news) {
            return res.status(404).json({ error: 'News not found' });
        }

        res.json(news);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

// Create news
const createNews = async (req, res) => {
    try {
        const { title, content, summary, image, category, nagariId } = req.body;
        const slug = title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

        const news = await prisma.news.create({
            data: {
                title,
                slug,
                content,
                summary,
                image,
                category,
                nagariId: parseInt(nagariId),
                publishedAt: new Date()
            }
        });

        res.status(201).json(news);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

// Update news
const updateNews = async (req, res) => {
    try {
        const { id } = req.params;
        const data = req.body;

        const news = await prisma.news.update({
            where: { id: parseInt(id) },
            data
        });

        res.json(news);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

// Delete news
const deleteNews = async (req, res) => {
    try {
        const { id } = req.params;

        await prisma.news.delete({
            where: { id: parseInt(id) }
        });

        res.json({ message: 'News deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = { getNews, getNewsById, createNews, updateNews, deleteNews };
