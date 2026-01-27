const prisma = require('../lib/prisma');

// Get all products
const getProducts = async (req, res) => {
    try {
        const { page = 1, limit = 12, category } = req.query;
        const skip = (page - 1) * limit;

        const where = { isActive: true };
        if (category) where.category = category;

        const [products, total] = await Promise.all([
            prisma.product.findMany({
                where,
                orderBy: { createdAt: 'desc' },
                skip,
                take: parseInt(limit),
            }),
            prisma.product.count({ where })
        ]);

        res.json({
            data: products,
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

// Get single product
const getProductById = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await prisma.product.findUnique({
            where: { id: parseInt(id) }
        });

        if (!product) {
            return res.status(404).json({ error: 'Product not found' });
        }

        res.json(product);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

// Create product
const createProduct = async (req, res) => {
    try {
        console.log('createProduct Body:', req.body);
        const { name, description, price, seller, image, category } = req.body;

        const product = await prisma.product.create({
            data: {
                name,
                description,
                price,
                sellerName: seller,
                image,
                category
            }
        });

        res.status(201).json(product);
    } catch (error) {
        console.error('createProduct Error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

// Update product
const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        console.log('updateProduct Body:', req.body);
        const { name, description, price, seller, image, category } = req.body;

        const product = await prisma.product.update({
            where: { id: parseInt(id) },
            data: {
                name,
                description,
                price,
                sellerName: seller,
                image,
                category
            }
        });

        res.json(product);
    } catch (error) {
        console.error('updateProduct Error:', error);
        res.status(500).json({ error: 'Server error', details: error.message });
    }
};

// Delete product
const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        await prisma.product.delete({
            where: { id: parseInt(id) }
        });

        res.json({ message: 'Product deleted' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Server error' });
    }
};

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct };
