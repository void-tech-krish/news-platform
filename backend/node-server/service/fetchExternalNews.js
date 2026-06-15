const Article = require('../model/Article');

const NEWS_API_KEY = process.env.VITE_NEWS_API_KEY || process.env.NEWS_API_KEY;
const NEWSDATA_API_KEY = process.env.VITE_NEWSDATA_API_KEY || process.env.NEWSDATA_API_KEY;
const GNEWS_API_KEY = process.env.VITE_GNEWS_API_KEY || process.env.GNEWS_API_KEY;

const BASE_URL = 'https://newsapi.org/v2';

const transformArticle = (article, index, sourceName) => {
  const authorData = article.author || (article.creator && article.creator[0]) || (article.source && article.source.name) || 'Unknown';
  let categoryStr = 'General';
  if (Array.isArray(article.category) && article.category.length > 0) {
      categoryStr = article.category[0];
  } else if (typeof article.category === 'string') {
      categoryStr = article.category;
  }

  return {
    title: article.title,
    description: article.description || article.content || 'No description available.',
    content: article.content || article.description || 'No content available.',
    category: categoryStr,
    author: authorData,
    urlToImage: article.urlToImage || article.image_url || article.image || `https://loremflickr.com/800/500/news?lock=${Math.random()}`,
    publishedAt: article.publishedAt || article.pubDate || new Date().toISOString(),
    status: 'pending', // IMPORTANT: New articles are pending by default
    source: sourceName
  };
};

const fetchExternalNews = async () => {
    let newArticlesCount = 0;
    const requests = [];
    
    const newsApiUrl = NEWS_API_KEY ? `${BASE_URL}/top-headlines?country=us&pageSize=10&apiKey=${NEWS_API_KEY}` : null;
    const newsDataUrl = NEWSDATA_API_KEY ? `https://newsdata.io/api/1/news?apikey=${NEWSDATA_API_KEY}&language=en` : null;
    const gNewsUrl = GNEWS_API_KEY ? `https://gnews.io/api/v4/top-headlines?lang=en&max=10&apikey=${GNEWS_API_KEY}` : null;

    if (newsApiUrl) requests.push(fetch(newsApiUrl).then(r => r.json()).then(d => (d.articles || []).map((a, i) => transformArticle(a, i, 'NewsAPI'))).catch(() => []));
    if (newsDataUrl) requests.push(fetch(newsDataUrl).then(r => r.json()).then(d => (d.results || []).map((a, i) => transformArticle(a, i, 'NewsData'))).catch(() => []));
    if (gNewsUrl) requests.push(fetch(gNewsUrl).then(r => r.json()).then(d => (d.articles || []).map((a, i) => transformArticle(a, i, 'GNews'))).catch(() => []));

    const results = await Promise.allSettled(requests);
    
    let combined = [];
    results.forEach(res => {
        if (res.status === 'fulfilled' && Array.isArray(res.value)) {
            combined = [...combined, ...res.value];
        }
    });

    // Save to DB, avoiding duplicates by title
    for (const articleData of combined) {
        if (!articleData.title) continue;
        
        try {
            const existing = await Article.findOne({ title: articleData.title });
            if (!existing) {
                const newArticle = new Article(articleData);
                await newArticle.save();
                newArticlesCount++;
            }
        } catch (error) {
            console.error("Error saving external article:", error);
        }
    }

    return newArticlesCount;
};

module.exports = {
    fetchExternalNews
};
