import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchNews } from '../services/api';
import NewsCard from '../components/NewsCard';
import { motion } from 'framer-motion';

export default function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      if (!query) {
        setNews([]);
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const data = await searchNews(query);
        setNews(data);
      } catch (error) {
        console.error("Error searching news:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [query]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      key={query}
    >
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          Search Results
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          {query ? `Showing results for "${query}"` : 'Enter a search term to find news.'}
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="animate-pulse bg-gray-200 dark:bg-slate-800 rounded-2xl h-[400px]"></div>
          ))}
        </div>
      ) : news.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map(article => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <h3 className="text-2xl text-gray-500 dark:text-gray-400">
            {query ? 'No news found matching your search.' : ''}
          </h3>
        </div>
      )}
    </motion.div>
  );
}
