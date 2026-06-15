const mongoose = require('mongoose');

const readingActivitySchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true
    },
    articleId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Article',
        required: true
    },
    timeSpentSeconds: {
        type: Number,
        default: 0
    },
    readAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

module.exports = mongoose.model('ReadingActivity', readingActivitySchema);
