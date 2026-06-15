const newsService = require('../service/newsService');

const getNews = async (req, res) => {
    try {
        const news = await newsService.getAllNews();
        res.status(200).json(news);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createNews = async (req, res) => {
    try {
        const newNews = await newsService.createNews(req.body);
        res.status(201).json(newNews);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getNews,
    createNews
};
