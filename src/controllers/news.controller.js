const newsService = require('../services/news.service');

const getNews = async (req, res, next) => {
  try {
    const { search } = req.query;
    const news = await newsService.getPublishedNews(search);
    res.status(200).json({
      success: true,
      message: 'Berhasil mengambil daftar berita rilis',
      data: news
    });
  } catch (error) {
    next(error);
  }
};

const createNews = async (req, res, next) => {
  try {
    const { title, content, author, published } = req.body;
    
    if (!title || !content || !author) {
      return res.status(400).json({ success: false, message: 'Harap isi judul, konten, dan nama penulis' });
    }
    
    let thumbnailPath = null;
    if (req.file) {
      thumbnailPath = `public/uploads/${req.file.filename}`;
    } else {
      return res.status(400).json({ success: false, message: 'Thumbnail berita wajib diupload' });
    }

    const newsData = {
      title,
      content,
      author,
      thumbnail: thumbnailPath,
      // API defaults to unpublished (false), unless explicitly required to handle published field from the request (though requirement said default is false)
      published: published === 'true' || published === true ? true : false
    };

    const newArticle = await newsService.addNews(newsData);
    
    res.status(201).json({
      success: true,
      message: 'Berita berhasil ditambahkan',
      data: newArticle
    });
  } catch (error) {
    next(error);
  }
};

const updateNews = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, content, author, published } = req.body;
    
    // We only update what is provided
    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (content !== undefined) updateData.content = content;
    if (author !== undefined) updateData.author = author;
    if (published !== undefined) updateData.published = published === 'true' || published === true;

    if (req.file) {
      updateData.thumbnail = `public/uploads/${req.file.filename}`;
    }

    const updatedArticle = await newsService.editNews(id, updateData);
    
    res.status(200).json({
      success: true,
      message: 'Berita berhasil diubah',
      data: updatedArticle
    });
  } catch (error) {
    if (error.message === 'Berita tidak ditemukan') {
      return res.status(404).json({ success: false, message: error.message });
    }
    next(error);
  }
};

const deleteNews = async (req, res, next) => {
  try {
    const { id } = req.params;
    await newsService.removeNews(id);
    res.status(200).json({
      success: true,
      message: 'Berita berhasil dihapus'
    });
  } catch (error) {
    if (error.message === 'Berita tidak ditemukan') {
      return res.status(404).json({ success: false, message: error.message });
    }
    next(error);
  }
};

const publishNews = async (req, res, next) => {
  try {
    const { id } = req.params;
    const publishedArticle = await newsService.publishNews(id);
    res.status(200).json({
      success: true,
      message: 'Berita berhasil dirilis',
      data: publishedArticle
    });
  } catch (error) {
    if (error.message === 'Berita tidak ditemukan') {
      return res.status(404).json({ success: false, message: error.message });
    }
    if (error.message === 'Berita sudah di-publish sebelumnya') {
      return res.status(400).json({ success: false, message: error.message });
    }
    next(error);
  }
};

module.exports = {
  getNews,
  createNews,
  updateNews,
  deleteNews,
  publishNews
};
