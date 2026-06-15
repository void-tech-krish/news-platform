const mongoose = require('mongoose');

const articleEmbeddingSchema = new mongoose.Schema({
    articleId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Article',
        required: true
    },
    vector: {
        type: [Number],
        required: true
    },
    modelUsed: {
        type: String,
        default: 'generic-embedding-model'
    }
}, { timestamps: true });

module.exports = mongoose.model('ArticleEmbedding', articleEmbeddingSchema);
