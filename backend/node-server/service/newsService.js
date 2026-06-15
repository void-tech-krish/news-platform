const News = require('../model/News');

const getAllNews = async () => {
    return await News.find().sort({ publishedAt: -1 });
};

const createNews = async (newsData) => {
    const newNews = new News(newsData);
    return await newNews.save();
};

module.exports = {
    getAllNews,
    createNews
};
