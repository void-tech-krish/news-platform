const articleService = require('../services/articleService');
const jwtService = require('../services/jwtService');

const validateAndGetRole = (token) => {
    try {
        if (token && token.startsWith("Bearer ")) {
            token = token.substring(7);
        }
        return jwtService.validateJWT(token);
    } catch (e) {
        return null;
    }
};

const getArticles = async (req, res) => {
    try {
        const articles = await articleService.getArticles();
        res.json(articles);
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

const getArticleById = async (req, res) => {
    try {
        const article = await articleService.getArticleById(req.params.id);
        res.json(article);
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

const createArticle = async (req, res) => {
    try {
        const token = req.headers['authorization'];
        const userData = validateAndGetRole(token);
        
        if (!userData || userData.role !== "ADMIN") {
            return res.status(403).json({ message: "Unauthorized. Only ADMIN can create articles." });
        }
        
        const result = await articleService.createArticle(req.body);
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

const updateArticle = async (req, res) => {
    try {
        const token = req.headers['authorization'];
        const userData = validateAndGetRole(token);
        
        if (!userData || userData.role !== "ADMIN") {
            return res.status(403).json({ message: "Unauthorized. Only ADMIN can update articles." });
        }
        
        const result = await articleService.updateArticle(req.params.id, req.body);
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

const deleteArticle = async (req, res) => {
    try {
        const token = req.headers['authorization'];
        const userData = validateAndGetRole(token);
        
        if (!userData || userData.role !== "ADMIN") {
            return res.status(403).json({ message: "Unauthorized. Only ADMIN can delete articles." });
        }
        
        const result = await articleService.deleteArticle(req.params.id);
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};

module.exports = {
    getArticles,
    getArticleById,
    createArticle,
    updateArticle,
    deleteArticle
};
