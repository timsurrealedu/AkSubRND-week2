const express = require('express');
const router = express.Router();
const newsController = require('../controllers/news.controller');
const upload = require('../middlewares/upload.middleware');

// Routes mapping
// GET /api/news?search=keyword - Get published news
router.get('/', newsController.getNews);

// POST /api/news - Create news article
router.post('/', upload.single('thumbnail'), newsController.createNews);

// PUT /api/news/:id - Edit news article
router.put('/:id', upload.single('thumbnail'), newsController.updateNews);

// DELETE /api/news/:id - Delete news article
router.delete('/:id', newsController.deleteNews);

// PATCH /api/news/:id/publish - Publish news article
router.patch('/:id/publish', newsController.publishNews);

module.exports = router;
