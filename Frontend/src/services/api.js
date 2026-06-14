import { categorizeArticles } from './aiCategorizer';

const NEWS_API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const NEWSDATA_API_KEY = import.meta.env.VITE_NEWSDATA_API_KEY;
const GNEWS_API_KEY = import.meta.env.VITE_GNEWS_API_KEY;

const BASE_URL = 'https://newsapi.org/v2';

// We store a local cache of fetched articles to avoid over-hitting the API in dev
let cachedArticles = [];

const transformArticle = (article, index) => {
  const authorData = article.author || (article.creator && article.creator[0]) || (article.source && article.source.name) || 'Unknown';
  return {
    id: index + 1 + Math.floor(Math.random() * 100000), 
    title: article.title,
    description: article.description || article.content || 'No description available.',
    category: article.category || 'General', // Fallback, will be overridden by AI
    author: authorData,
    date: article.publishedAt || article.pubDate || new Date().toISOString(),
    imageUrl: article.urlToImage || article.image_url || article.image || `https://loremflickr.com/800/500/news?lock=${Math.random()}`,
    isTrending: Math.random() > 0.8,
    isBreaking: Math.random() > 0.85,
    url: article.url || article.link
  };
};

const fetchFromSources = async (newsApiUrl, newsDataUrl, gNewsUrl) => {
  const requests = [];
  if (newsApiUrl && NEWS_API_KEY) requests.push(fetch(newsApiUrl).then(r => r.json()).then(d => d.articles || []));
  if (newsDataUrl && NEWSDATA_API_KEY) requests.push(fetch(newsDataUrl).then(r => r.json()).then(d => d.results || []));
  if (gNewsUrl && GNEWS_API_KEY) requests.push(fetch(gNewsUrl).then(r => r.json()).then(d => d.articles || []));

  const results = await Promise.allSettled(requests);
  
  let combined = [];
  results.forEach(res => {
    if (res.status === 'fulfilled' && Array.isArray(res.value)) {
      combined = [...combined, ...res.value];
    }
  });

  // Filter out any articles missing a title and map them to standard format
  return combined.filter(a => a && a.title).map(transformArticle);
};

export const fetchAllNews = async (currentCategories = []) => {
  if (cachedArticles.length > 0) return cachedArticles;
  
  let allArticles = [];

  // 1. Fetch Custom Articles from Backend
  try {
    const customRes = await fetch('http://localhost:8000/articles');
    if (customRes.ok) {
      const customData = await customRes.json();
      if (Array.isArray(customData)) {
        const customMapped = customData.map(article => ({
          id: article.id + 1000000, // Offset to prevent collision
          title: article.title,
          description: article.content,
          category: article.category,
          author: article.author || 'Admin',
          date: article.createdAt,
          imageUrl: article.imageUrl || `https://loremflickr.com/800/500/news?lock=${article.id}`,
          isTrending: true,
          isBreaking: true,
          isCustom: true
        }));
        allArticles = [...customMapped];
      }
    }
  } catch (error) {
    console.error("Failed to fetch custom articles:", error);
  }

  // 2. Fetch External Articles from all 3 APIs
  const newsApiUrl = `${BASE_URL}/top-headlines?country=us&pageSize=10&apiKey=${NEWS_API_KEY}`;
  const newsDataUrl = `https://newsdata.io/api/1/news?apikey=${NEWSDATA_API_KEY}&language=en`;
  const gNewsUrl = `https://gnews.io/api/v4/top-headlines?lang=en&max=10&apikey=${GNEWS_API_KEY}`;

  let externalArticles = await fetchFromSources(newsApiUrl, newsDataUrl, gNewsUrl);

  // Run AI categorization on combined articles
  externalArticles = await categorizeArticles(externalArticles, currentCategories);
  externalArticles = externalArticles.map(a => ({ ...a, category: a.customCategory || a.category }));
  
  allArticles = [...allArticles, ...externalArticles];

  // Shuffle combined array for variety (optional, but good since we just appended 3 lists)
  allArticles.sort(() => Math.random() - 0.5);

  cachedArticles = allArticles;
  return allArticles;
};

export const fetchNewsByCategory = async (category, currentCategories = []) => {
  const encCat = encodeURIComponent(category);
  const newsApiUrl = `${BASE_URL}/everything?q=${encCat}&pageSize=10&apiKey=${NEWS_API_KEY}`;
  const newsDataUrl = `https://newsdata.io/api/1/news?apikey=${NEWSDATA_API_KEY}&q=${encCat}&language=en`;
  const gNewsUrl = `https://gnews.io/api/v4/search?q=${encCat}&lang=en&max=10&apikey=${GNEWS_API_KEY}`;

  let externalArticles = await fetchFromSources(newsApiUrl, newsDataUrl, gNewsUrl);
  externalArticles = await categorizeArticles(externalArticles, currentCategories);
  return externalArticles.map(a => ({ ...a, category: a.customCategory || category }));
};

export const fetchNewsById = async (id) => {
  return cachedArticles.find(n => n.id === parseInt(id));
};

export const fetchTrendingNews = async () => {
  if (cachedArticles.length === 0) await fetchAllNews();
  return cachedArticles.filter(n => n.isTrending).slice(0, 5);
};

export const fetchBreakingNews = async () => {
  if (cachedArticles.length === 0) await fetchAllNews();
  return cachedArticles.filter(n => n.isBreaking).slice(0, 5);
};

export const searchNews = async (query) => {
  const encQuery = encodeURIComponent(query);
  const newsApiUrl = `${BASE_URL}/everything?q=${encQuery}&pageSize=10&apiKey=${NEWS_API_KEY}`;
  const newsDataUrl = `https://newsdata.io/api/1/news?apikey=${NEWSDATA_API_KEY}&q=${encQuery}&language=en`;
  const gNewsUrl = `https://gnews.io/api/v4/search?q=${encQuery}&lang=en&max=10&apikey=${GNEWS_API_KEY}`;

  return await fetchFromSources(newsApiUrl, newsDataUrl, gNewsUrl);
};

export const fetchPastMonthNews = async (selectedDate = null) => {
  try {
    let fromDate, toDate;
    if (selectedDate) {
      fromDate = selectedDate;
      toDate = selectedDate;
    } else {
      const oneMonthAgo = new Date();
      oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
      fromDate = oneMonthAgo.toISOString().split('T')[0];
      toDate = new Date().toISOString().split('T')[0];
    }

    const gNewsFrom = `${fromDate}T00:00:00Z`;
    const gNewsTo = `${toDate}T23:59:59Z`;

    const newsApiUrl = `${BASE_URL}/everything?q=news&from=${fromDate}&to=${toDate}&sortBy=popularity&pageSize=15&apiKey=${NEWS_API_KEY}`;
    const gNewsUrl = `https://gnews.io/api/v4/search?q=news&from=${gNewsFrom}&to=${gNewsTo}&lang=en&max=15&apikey=${GNEWS_API_KEY}`;
    
    // Using NewsAPI and GNews for exact date queries. 
    let externalArticles = await fetchFromSources(newsApiUrl, null, gNewsUrl);
    return externalArticles;
  } catch (error) {
    console.error("Error fetching past month news:", error);
    return [];
  }
};
