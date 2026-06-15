const articleService = require('../service/articleService');
const { fetchExternalNews } = require('../service/fetchExternalNews');
const { generateAndSaveEmbedding, verifyArticleAuthenticity } = require('../service/embeddingService');
const getArticles = async (req, res) => {
    try {
        const articles = await articleService.getPublishedArticles();
        res.status(200).json(articles);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getPendingArticles = async (req, res) => {
    try {
        const articles = await articleService.getPendingArticles();
        res.status(200).json(articles);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getArticleById = async (req, res) => {
    try {
        const article = await articleService.getArticleById(req.params.id);
        if (!article) {
            return res.status(404).json({ message: 'Article not found' });
        }
        res.status(200).json(article);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createArticle = async (req, res) => {
    try {
        // New custom articles are pending by default (can be overridden by admin if needed)
        const articleData = { ...req.body, status: 'pending', source: 'custom' };
        const newArticle = await articleService.createArticle(articleData);
        res.status(201).json(newArticle);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const approveArticle = async (req, res) => {
    try {
        const updatedArticle = await articleService.updateArticleStatus(req.params.id, 'published');
        if (!updatedArticle) {
            return res.status(404).json({ message: 'Article not found' });
        }
        
        // Generate and save embedding in the background
        generateAndSaveEmbedding(updatedArticle);

        res.status(200).json(updatedArticle);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const rejectArticle = async (req, res) => {
    try {
        const updatedArticle = await articleService.updateArticleStatus(req.params.id, 'rejected');
        if (!updatedArticle) {
            return res.status(404).json({ message: 'Article not found' });
        }
        res.status(200).json(updatedArticle);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const triggerFetchExternalNews = async (req, res) => {
    try {
        const count = await fetchExternalNews();
        res.status(200).json({ message: `Successfully fetched and added ${count} new external articles to pending queue.` });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateArticle = async (req, res) => {
    try {
        const updatedArticle = await articleService.updateArticle(req.params.id, req.body);
        if (!updatedArticle) {
            return res.status(404).json({ message: 'Article not found' });
        }
        res.status(200).json(updatedArticle);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteArticle = async (req, res) => {
    try {
        const deletedArticle = await articleService.deleteArticle(req.params.id);
        if (!deletedArticle) {
            return res.status(404).json({ message: 'Article not found' });
        }
        res.status(200).json({ message: 'Article deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const verifyArticleAuthenticityController = async (req, res) => {
    try {
        const article = await articleService.getArticleById(req.params.id);
        if (!article) {
            return res.status(404).json({ message: 'Article not found' });
        }
        
        const analysis = await verifyArticleAuthenticity(article);
        res.status(200).json({ analysis });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getArticles,
    getPendingArticles,
    getArticleById,
    createArticle,
    approveArticle,
    rejectArticle,
    triggerFetchExternalNews,
    updateArticle,
    deleteArticle,
    verifyArticleAuthenticityController
};
