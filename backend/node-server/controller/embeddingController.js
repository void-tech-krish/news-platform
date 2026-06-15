const embeddingService = require('../service/embeddingService');

const getEmbeddings = async (req, res) => {
    try {
        const embeddings = await embeddingService.getEmbeddings();
        res.status(200).json(embeddings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createEmbedding = async (req, res) => {
    try {
        const newEmbedding = await embeddingService.createEmbedding(req.body);
        res.status(201).json(newEmbedding);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getEmbeddings,
    createEmbedding
};
