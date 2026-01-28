const express = require('express');
const router = express.Router();

// Middleware
const { authMiddleware, adminOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Controllers
const { register, login, me, updatePassword } = require('../controllers/authController');
const { getProfile, updateProfile } = require('../controllers/profileController');
const { getNews, getNewsById, createNews, updateNews, deleteNews } = require('../controllers/newsController');
const { getProducts, getProductById, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const { uploadFile, uploadMultiple, deleteFile } = require('../controllers/uploadController');

const {
    getTourism, getTourismById, createTourism, updateTourism, deleteTourism,
    getOfficials, getOfficialById, createOfficial, updateOfficial, deleteOfficial,
    getFacilities, createFacility, updateFacility, deleteFacility,
    getGallery, createGallery, updateGallery, deleteGallery,
    getCommodities, createCommodity, updateCommodity, deleteCommodity
} = require('../controllers/dataController');
const {
    getPotensi, getPotensiById, createPotensi, updatePotensi, deletePotensi
} = require('../controllers/potensiController');
const {
    getDemographics, updateDemographics,
    getGeography, updateGeography,
    getJorongs, createJorong, updateJorong, deleteJorong,
    getMissions, createMission, updateMission, deleteMission,
    getAssets, createAsset, updateAsset, deleteAsset
} = require('../controllers/additionalController');
const {
    getAllMedia, getMediaById, uploadMedia, uploadLogo, updateMedia, deleteMedia, bulkDeleteMedia
} = require('../controllers/mediaController');
const {
    getHistoryVersions, createHistoryVersion, updateHistoryVersion, deleteHistoryVersion
} = require('../controllers/historyController');
const {
    getInfographics, createInfographic, updateInfographic, deleteInfographic
} = require('../controllers/infographicController');
const {
    getPPID, createPPID, updatePPID, deletePPID
} = require('../controllers/ppidController');
const {
    getPageHeroes, getPageHeroByName, updatePageHero
} = require('../controllers/pageController');
const {
    getIDM, getAllIDM, upsertIDM, deleteIDM
} = require('../controllers/idmController');

// ===== AUTH ROUTES =====
router.post('/auth/register', register);
router.post('/auth/login', login);
router.get('/auth/me', authMiddleware, me);
router.put('/auth/password', authMiddleware, updatePassword);

// ===== PROFILE =====
router.get('/profile', getProfile);
router.put('/profile/:id', authMiddleware, updateProfile);

// ===== DEMOGRAPHICS & GEOGRAPHY =====
router.get('/demographics', getDemographics);
router.put('/demographics/:id', authMiddleware, updateDemographics);
router.get('/geography', getGeography);
router.put('/geography/:id', authMiddleware, updateGeography);

// ===== JORONG =====
router.get('/jorongs', getJorongs);
router.post('/jorongs', authMiddleware, createJorong);
router.put('/jorongs/:id', authMiddleware, updateJorong);
router.delete('/jorongs/:id', authMiddleware, deleteJorong);

// ===== MISSIONS =====
router.get('/missions', getMissions);
router.post('/missions', authMiddleware, createMission);
router.put('/missions/:id', authMiddleware, updateMission);
router.delete('/missions/:id', authMiddleware, deleteMission);

// ===== HISTORY =====
router.get('/history', getHistoryVersions);
router.post('/history', authMiddleware, createHistoryVersion);
router.put('/history/:id', authMiddleware, updateHistoryVersion);
router.delete('/history/:id', authMiddleware, deleteHistoryVersion);

// ===== TOURISM =====
router.get('/tourism', getTourism);
router.get('/tourism/:id', getTourismById);
router.post('/tourism', authMiddleware, createTourism);
router.put('/tourism/:id', authMiddleware, updateTourism);
router.delete('/tourism/:id', authMiddleware, deleteTourism);

// ===== OFFICIALS =====
router.get('/officials', getOfficials);
router.get('/officials/:id', getOfficialById);
router.post('/officials', authMiddleware, createOfficial);
router.put('/officials/:id', authMiddleware, updateOfficial);
router.delete('/officials/:id', authMiddleware, deleteOfficial);

// ===== FACILITIES =====
router.get('/facilities', getFacilities);
router.post('/facilities', authMiddleware, createFacility);
router.put('/facilities/:id', authMiddleware, updateFacility);
router.delete('/facilities/:id', authMiddleware, deleteFacility);

// ===== COMMODITIES =====
router.get('/commodities', getCommodities);
router.post('/commodities', authMiddleware, createCommodity);
router.put('/commodities/:id', authMiddleware, updateCommodity);
router.delete('/commodities/:id', authMiddleware, deleteCommodity);

// ===== GALLERY =====
router.get('/gallery', getGallery);
router.post('/gallery', authMiddleware, createGallery);
router.put('/gallery/:id', authMiddleware, updateGallery);
router.delete('/gallery/:id', authMiddleware, deleteGallery);

// ===== ASSETS =====
router.get('/assets', getAssets);
router.post('/assets', authMiddleware, createAsset);
router.put('/assets/:id', authMiddleware, updateAsset);
router.delete('/assets/:id', authMiddleware, deleteAsset);

// ===== POTENSI =====
router.get('/potensi', getPotensi);
router.get('/potensi/:id', getPotensiById);
router.post('/potensi', authMiddleware, createPotensi);
router.put('/potensi/:id', authMiddleware, updatePotensi);
router.delete('/potensi/:id', authMiddleware, deletePotensi);

// ===== NEWS =====
router.get('/news', getNews);
router.get('/news/:id', getNewsById);
router.post('/news', authMiddleware, createNews);
router.put('/news/:id', authMiddleware, updateNews);
router.delete('/news/:id', authMiddleware, deleteNews);

// ===== PRODUCTS =====
router.get('/products', getProducts);
router.get('/products/:id', getProductById);
router.post('/products', authMiddleware, createProduct);
router.put('/products/:id', authMiddleware, updateProduct);
router.delete('/products/:id', authMiddleware, deleteProduct);

// ===== INFOGRAPHICS =====
router.get('/infographics', getInfographics);
router.post('/infographics', authMiddleware, createInfographic);
router.put('/infographics/:id', authMiddleware, updateInfographic);
router.delete('/infographics/:id', authMiddleware, deleteInfographic);

// ===== PPID =====
router.get('/ppid', getPPID);
router.post('/ppid', authMiddleware, createPPID);
router.put('/ppid/:id', authMiddleware, updatePPID);
router.delete('/ppid/:id', authMiddleware, deletePPID);

// ===== PAGE HEROES =====
router.get('/page-heroes', getPageHeroes);
router.get('/page-heroes/:name', getPageHeroByName);
router.put('/page-heroes/:page', authMiddleware, updatePageHero);

// ===== IDM =====
router.get('/idm', getIDM);
router.get('/idm/all', getAllIDM);
router.post('/idm', authMiddleware, upsertIDM);
router.delete('/idm/:id', authMiddleware, deleteIDM);

// ===== UPLOAD =====
router.post('/upload', authMiddleware, upload.single('file'), uploadFile);
router.post('/upload/multiple', authMiddleware, upload.array('files', 10), uploadMultiple);
router.delete('/upload/:type/:filename', authMiddleware, deleteFile);

// ===== MEDIA LIBRARY =====
router.get('/media', authMiddleware, getAllMedia);
router.get('/media/:id', authMiddleware, getMediaById);
router.post('/media', authMiddleware, upload.single('file'), uploadMedia);
router.post('/media/upload-logo', authMiddleware, upload.single('file'), uploadLogo); // Logo upload tanpa konversi webp
router.put('/media/:id', authMiddleware, updateMedia);
router.delete('/media/:id', authMiddleware, deleteMedia);
router.post('/media/bulk-delete', authMiddleware, bulkDeleteMedia);

module.exports = router;

