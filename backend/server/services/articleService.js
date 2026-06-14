const Article = require('../models/Article');

const getArticles = async () => {
    return await Article.find({});
};

const getArticleById = async (id) => {
    try {
        const article = await Article.findById(id);
        if (article) {
            return article;
        }
        return { message: "Article not found" };
    } catch (error) {
        return { message: "Article not found" };
    }
};

const createArticle = async (articleData) => {
    const article = new Article(articleData);
    return await article.save();
};

const updateArticle = async (id, articleDetails) => {
    try {
        const article = await Article.findById(id);
        if (article) {
            article.title = articleDetails.title || article.title;
            article.content = articleDetails.content || article.content;
            article.category = articleDetails.category || article.category;
            article.author = articleDetails.author || article.author;
            article.imageUrl = articleDetails.imageUrl || article.imageUrl;
            
            return await article.save();
        }
        return { message: "Article not found" };
    } catch (error) {
        return { message: "Article not found" };
    }
};

const deleteArticle = async (id) => {
    try {
        const article = await Article.findById(id);
        if (article) {
            await Article.findByIdAndDelete(id);
            return { message: "Article deleted successfully" };
        }
        return { message: "Article not found" };
    } catch (error) {
        return { message: "Article not found" };
    }
};

module.exports = {
    getArticles,
    getArticleById,
    createArticle,
    updateArticle,
    deleteArticle
};
