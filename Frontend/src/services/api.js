import { categorizeArticles } from './aiCategorizer';

// We store a local cache of fetched articles to avoid over-hitting the backend in dev
let cachedArticles = [];
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

export const clearNewsCache = () => {
  cachedArticles = [];
};

export const fetchAllNews = async (currentCategories = []) => {
  if (cachedArticles.length > 0) return cachedArticles;
  
  try {
    const res = await fetch(`${API_URL}/articles`);
    if (!res.ok) throw new Error('Failed to fetch articles from backend');
    const data = await res.json();
    
    if (!Array.isArray(data)) return [];

    let articles = data.map(article => ({
      id: article._id || article.id,
      title: article.title,
      description: article.content || article.description || 'No description available.',
      category: article.category || 'General',
      author: article.author || article.source || 'Admin',
      date: article.publishedAt || article.createdAt || new Date().toISOString(),
      imageUrl: article.urlToImage || `https://loremflickr.com/800/500/news?lock=${Math.random()}`,
      isTrending: Math.random() > 0.8,
      isBreaking: Math.random() > 0.85,
      url: article.url,
      status: article.status
    }));

    // Run AI categorization
    articles = await categorizeArticles(articles, currentCategories);
    articles = articles.map(a => ({ ...a, category: a.customCategory || a.category }));
    
    // Shuffle
    articles.sort(() => Math.random() - 0.5);

    cachedArticles = articles;
    return articles;
  } catch (error) {
    console.error("Failed to fetch articles:", error);
    return [];
  }
};

export const fetchNewsByCategory = async (category, currentCategories = []) => {
  if (cachedArticles.length === 0) await fetchAllNews(currentCategories);
  return cachedArticles.filter(n => n.category.toLowerCase() === category.toLowerCase());
};

export const fetchNewsById = async (id) => {
  if (cachedArticles.length === 0) await fetchAllNews();
  return cachedArticles.find(n => String(n.id) === String(id));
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
  if (cachedArticles.length === 0) await fetchAllNews();
  const lowerQuery = query.toLowerCase();
  return cachedArticles.filter(n => 
    n.title.toLowerCase().includes(lowerQuery) || 
    n.description.toLowerCase().includes(lowerQuery) ||
    n.category.toLowerCase().includes(lowerQuery)
  );
};

export const fetchPastMonthNews = async (selectedDate = null) => {
  if (cachedArticles.length === 0) await fetchAllNews();
  // Filter by date simply using the cached articles
  let filtered = cachedArticles;
  if (selectedDate) {
    filtered = cachedArticles.filter(n => n.date.startsWith(selectedDate));
  }
  return filtered;
};

