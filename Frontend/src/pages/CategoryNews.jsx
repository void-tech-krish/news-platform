import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { fetchNewsByCategory } from '../services/api';
import { useCategory } from '../context/CategoryContext';
import NewsCard from '../components/NewsCard';
import { motion } from 'framer-motion';

export default function CategoryNews() {
  const { category } = useParams();
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const { allCategories, addCategories } = useCategory();

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const data = await fetchNewsByCategory(category, allCategories);
        const newCats = data.map(n => n.category).filter(Boolean);
        addCategories(newCats);
        setNews(data);
      } catch (error) {
        console.error("Error loading category news:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [category]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      key={category}
    >
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white capitalize mb-4">
          {category} News
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Discover the latest updates, breaking news, and in-depth articles related to {category}.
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
          <h3 className="text-2xl text-gray-500 dark:text-gray-400">No news found for this category.</h3>
        </div>
      )}
    </motion.div>
  );
}
