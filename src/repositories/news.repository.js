const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const findPublishedNews = async (searchQuery) => {
  const filter = { published: true };
  if (searchQuery) {
    filter.title = { contains: searchQuery }; // SQLite implicitly handles LIKE query
  }
  return await prisma.newsArticle.findMany({
    where: filter,
    orderBy: { createdAt: 'desc' }
  });
};

const findNewsById = async (id) => {
  return await prisma.newsArticle.findUnique({
    where: { id: parseInt(id) }
  });
};

const createNews = async (data) => {
  return await prisma.newsArticle.create({
    data: data
  });
};

const updateNews = async (id, data) => {
  return await prisma.newsArticle.update({
    where: { id: parseInt(id) },
    data: data
  });
};

const deleteNews = async (id) => {
  return await prisma.newsArticle.delete({
    where: { id: parseInt(id) }
  });
};

module.exports = {
  findPublishedNews,
  findNewsById,
  createNews,
  updateNews,
  deleteNews
};
