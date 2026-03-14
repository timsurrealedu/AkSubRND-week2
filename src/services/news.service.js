const fs = require('fs');
const path = require('path');
const newsRepository = require('../repositories/news.repository');

const getPublishedNews = async (searchQuery) => {
  return await newsRepository.findPublishedNews(searchQuery);
};

const addNews = async (newsData) => {
  // Requirement: By default, not published
  const payload = {
    ...newsData,
    published: false
  };
  return await newsRepository.createNews(payload);
};

const editNews = async (id, updateData) => {
  const existing = await newsRepository.findNewsById(id);
  if (!existing) {
    throw new Error('Berita tidak ditemukan');
  }

  // Delete old thumbnail if new thumbnail is provided
  if (updateData.thumbnail && existing.thumbnail !== updateData.thumbnail) {
    const oldPath = path.join(__dirname, '../../', existing.thumbnail);
    if (fs.existsSync(oldPath)) {
      fs.unlinkSync(oldPath);
    }
  }

  return await newsRepository.updateNews(id, updateData);
};

const removeNews = async (id) => {
  const existing = await newsRepository.findNewsById(id);
  if (!existing) {
    throw new Error('Berita tidak ditemukan');
  }

  // Also remove thumbnail file
  if (existing.thumbnail) {
    const filePath = path.join(__dirname, '../../', existing.thumbnail);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }

  return await newsRepository.deleteNews(id);
};

const publishNews = async (id) => {
  const existing = await newsRepository.findNewsById(id);
  if (!existing) {
    throw new Error('Berita tidak ditemukan');
  }
  
  if (existing.published) {
    throw new Error('Berita sudah di-publish sebelumnya');
  }

  return await newsRepository.updateNews(id, { published: true });
};

module.exports = {
  getPublishedNews,
  addNews,
  editNews,
  removeNews,
  publishNews
};
