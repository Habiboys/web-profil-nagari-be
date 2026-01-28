const prisma = require('../lib/prisma');
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// Get all media with pagination
const getAllMedia = async (req, res) => {
    try {
        const { page = 1, limit = 20, search } = req.query;
        const skip = (parseInt(page) - 1) * parseInt(limit);

        const where = search ? {
            OR: [
                { filename: { contains: search } },
                { alt: { contains: search } }
            ]
        } : {};

        const [media, total] = await Promise.all([
            prisma.media.findMany({
                where,
                orderBy: { createdAt: 'desc' },
                skip,
                take: parseInt(limit)
            }),
            prisma.media.count({ where })
        ]);

        res.json({
            data: media,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                totalPages: Math.ceil(total / parseInt(limit))
            }
        });
    } catch (error) {
        console.error('getAllMedia error:', error);
        res.status(500).json({ error: 'Gagal mengambil data media' });
    }
};

// Get single media by ID
const getMediaById = async (req, res) => {
    try {
        const { id } = req.params;
        const media = await prisma.media.findUnique({
            where: { id: parseInt(id) }
        });
        if (!media) {
            return res.status(404).json({ error: 'Media tidak ditemukan' });
        }
        res.json(media);
    } catch (error) {
        console.error('getMediaById error:', error);
        res.status(500).json({ error: 'Gagal mengambil data media' });
    }
};

// Upload media with WebP conversion and compression
const uploadMedia = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'File tidak ditemukan' });
        }

        const { alt, cropData } = req.body;
        const originalPath = req.file.path;
        const originalName = path.parse(req.file.originalname).name;
        const timestamp = Date.now();
        const webpFilename = `${originalName}-${timestamp}.webp`;
        const webpPath = path.join(__dirname, '../../uploads/media', webpFilename);

        // Ensure uploads/media directory exists
        const mediaDir = path.join(__dirname, '../../uploads/media');
        if (!fs.existsSync(mediaDir)) {
            fs.mkdirSync(mediaDir, { recursive: true });
        }

        // Process image with sharp
        let sharpInstance = sharp(originalPath);

        // Auto-rotate based on EXIF orientation to fix rotation issues
        sharpInstance = sharpInstance.rotate();

        // Apply crop if cropData is provided
        if (cropData) {
            try {
                const crop = JSON.parse(cropData);
                if (crop.x !== undefined && crop.y !== undefined && crop.width && crop.height) {
                    sharpInstance = sharpInstance.extract({
                        left: Math.round(crop.x),
                        top: Math.round(crop.y),
                        width: Math.round(crop.width),
                        height: Math.round(crop.height)
                    });
                }
            } catch (e) {
                console.log('Invalid crop data, skipping crop');
            }
        }

        // Get file size to determine compression level
        const stats = fs.statSync(originalPath);
        const fileSizeMB = stats.size / (1024 * 1024);

        // Compress more aggressively if file is large
        let quality = 85;
        if (fileSizeMB > 5) {
            quality = 60;
        } else if (fileSizeMB > 2) {
            quality = 75;
        }

        // Convert to WebP with compression
        await sharpInstance
            .webp({ quality })
            .toFile(webpPath);

        // Get new file stats
        const newStats = fs.statSync(webpPath);

        // Delete original uploaded file
        fs.unlinkSync(originalPath);

        // Create URL path for accessing the file
        const urlPath = `/uploads/media/${webpFilename}`;

        const media = await prisma.media.create({
            data: {
                filename: webpFilename,
                path: urlPath,
                mimetype: 'image/webp',
                size: newStats.size,
                alt: alt || originalName
            }
        });

        res.status(201).json(media);
    } catch (error) {
        console.error('uploadMedia error:', error);
        // Clean up original file if exists
        if (req.file && req.file.path && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        res.status(500).json({ error: 'Gagal mengupload media' });
    }
};

// Update media (alt text)
const updateMedia = async (req, res) => {
    try {
        const { id } = req.params;
        const { alt } = req.body;

        const media = await prisma.media.update({
            where: { id: parseInt(id) },
            data: { alt }
        });

        res.json(media);
    } catch (error) {
        console.error('updateMedia error:', error);
        res.status(500).json({ error: 'Gagal mengupdate media' });
    }
};

// Delete media
const deleteMedia = async (req, res) => {
    try {
        const { id } = req.params;

        // Get media info first
        const media = await prisma.media.findUnique({
            where: { id: parseInt(id) }
        });

        if (!media) {
            return res.status(404).json({ error: 'Media tidak ditemukan' });
        }

        // Delete file from filesystem
        const filePath = path.join(__dirname, '../../uploads/media', media.filename);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        // Delete from database
        await prisma.media.delete({
            where: { id: parseInt(id) }
        });

        res.json({ message: 'Media berhasil dihapus' });
    } catch (error) {
        console.error('deleteMedia error:', error);
        res.status(500).json({ error: 'Gagal menghapus media' });
    }
};

// Bulk delete media
const bulkDeleteMedia = async (req, res) => {
    try {
        const { ids } = req.body;

        if (!ids || !Array.isArray(ids) || ids.length === 0) {
            return res.status(400).json({ error: 'IDs tidak valid' });
        }

        // Get all media to delete files
        const mediaList = await prisma.media.findMany({
            where: { id: { in: ids.map(id => parseInt(id)) } }
        });

        // Delete files from filesystem
        for (const media of mediaList) {
            const filePath = path.join(__dirname, '../../uploads/media', media.filename);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }

        // Delete from database
        await prisma.media.deleteMany({
            where: { id: { in: ids.map(id => parseInt(id)) } }
        });

        res.json({ message: `${mediaList.length} media berhasil dihapus` });
    } catch (error) {
        console.error('bulkDeleteMedia error:', error);
        res.status(500).json({ error: 'Gagal menghapus media' });
    }
};

// Upload logo WITHOUT WebP conversion (preserves original format for favicon/navbar)
const uploadLogo = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'File tidak ditemukan' });
        }

        const { alt } = req.body;
        const originalPath = req.file.path;
        const originalExtension = path.extname(req.file.originalname);
        const originalName = path.parse(req.file.originalname).name;
        const timestamp = Date.now();
        const newFilename = `logo-${originalName}-${timestamp}${originalExtension}`;
        const finalPath = path.join(__dirname, '../../uploads/media', newFilename);

        // Ensure uploads/media directory exists
        const mediaDir = path.join(__dirname, '../../uploads/media');
        if (!fs.existsSync(mediaDir)) {
            fs.mkdirSync(mediaDir, { recursive: true });
        }

        // Move file without conversion (keep original format)
        fs.renameSync(originalPath, finalPath);

        // Get file stats
        const stats = fs.statSync(finalPath);

        // Create URL path for accessing the file
        const urlPath = `/uploads/media/${newFilename}`;

        const media = await prisma.media.create({
            data: {
                filename: newFilename,
                path: urlPath,
                mimetype: req.file.mimetype,
                size: stats.size,
                alt: alt || 'Website Logo'
            }
        });

        res.status(201).json(media);
    } catch (error) {
        console.error('uploadLogo error:', error);
        // Clean up file if exists
        if (req.file && req.file.path && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }
        res.status(500).json({ error: 'Gagal mengupload logo' });
    }
};

module.exports = {
    getAllMedia,
    getMediaById,
    uploadMedia,
    uploadLogo,
    updateMedia,
    deleteMedia,
    bulkDeleteMedia
};
