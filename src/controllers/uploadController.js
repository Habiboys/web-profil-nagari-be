const path = require('path');
const fs = require('fs');

// Upload single file
const uploadFile = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'Tidak ada file yang diupload' });
        }

        const type = req.query.type || 'general';
        const fileUrl = `/uploads/${type}/${req.file.filename}`;

        res.json({
            message: 'Upload berhasil',
            file: {
                filename: req.file.filename,
                originalname: req.file.originalname,
                size: req.file.size,
                url: fileUrl
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Upload gagal' });
    }
};

// Upload multiple files
const uploadMultiple = async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ error: 'Tidak ada file yang diupload' });
        }

        const type = req.query.type || 'general';
        const files = req.files.map(file => ({
            filename: file.filename,
            originalname: file.originalname,
            size: file.size,
            url: `/uploads/${type}/${file.filename}`
        }));

        res.json({
            message: 'Upload berhasil',
            files
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Upload gagal' });
    }
};

// Delete file
const deleteFile = async (req, res) => {
    try {
        const { type, filename } = req.params;
        const filePath = path.join(__dirname, '../../uploads', type, filename);

        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ error: 'File tidak ditemukan' });
        }

        fs.unlinkSync(filePath);
        res.json({ message: 'File berhasil dihapus' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Gagal menghapus file' });
    }
};

module.exports = { uploadFile, uploadMultiple, deleteFile };
