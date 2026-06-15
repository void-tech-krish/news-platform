const Article = require('../model/Article');

const getPublishedArticles = async () => {
    return await Article.find({ status: 'published' }).sort({ publishedAt: -1 });
};

const getPendingArticles = async () => {
    return await Article.find({ status: 'pending' }).sort({ publishedAt: -1 });
};

const getAllArticles = async () => {
    return await Article.find().sort({ publishedAt: -1 });
};

const getArticleById = async (id) => {
    return await Article.findById(id);
};

const createArticle = async (articleData) => {
    const article = new Article(articleData);
    return await article.save();
};

const updateArticle = async (id, articleData) => {
    return await Article.findByIdAndUpdate(id, articleData, { new: true });
};

const updateArticleStatus = async (id, status) => {
    return await Article.findByIdAndUpdate(id, { status }, { new: true });
};

const deleteArticle = async (id) => {
    return await Article.findByIdAndDelete(id);
};

module.exports = {
    getPublishedArticles,
    getPendingArticles,
    getAllArticles,
    getArticleById,
    createArticle,
    updateArticle,
    updateArticleStatus,
    deleteArticle
};
