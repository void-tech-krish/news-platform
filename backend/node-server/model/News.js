const mongoose = require('mongoose');

const newsSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    source: {
        type: String,
        trim: true
    },
    url: {
        type: String
    },
    content: {
        type: String
    },
    publishedAt: {
        type: Date,
        default: Date.now
    },
    category: {
        type: String
    }
}, { timestamps: true });

module.exports = mongoose.model('News', newsSchema);
