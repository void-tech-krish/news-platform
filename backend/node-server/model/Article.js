const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: false,
  },
  content: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: false,
    default: 'Admin'
  },
  urlToImage: {
    type: String,
    required: false,
  },
  publishedAt: {
    type: Date,
    default: Date.now,
  },
  category: {
    type: String,
    default: 'General'
  },
  status: {
    type: String,
    enum: ['pending', 'published', 'rejected'],
    default: 'pending'
  },
  source: {
    type: String,
    default: 'custom'
  }
}, {
  timestamps: true
});

const Article = mongoose.model('Article', articleSchema);

module.exports = Article;
