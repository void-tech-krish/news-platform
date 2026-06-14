import { useState, useEffect } from 'react';
import { fetchPastMonthNews } from '../services/api';
import NewsCard from '../components/NewsCard';
import { motion } from 'framer-motion';

export default function Archive() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState('');

  // Calculate min and max dates (last 30 days)
  const maxDate = new Date().toISOString().split('T')[0];
  const minDateObj = new Date();
  minDateObj.setMonth(minDateObj.getMonth() - 1);
  const minDate = minDateObj.toISOString().split('T')[0];

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const data = await fetchPastMonthNews(selectedDate || null);
        setNews(data);
      } catch (error) {
        console.error("Error fetching archive news:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [selectedDate]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
    >
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          News Archive
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-6">
          Catch up on stories from the past 30 days.
        </p>

        {/* Date Picker */}
        <div className="flex justify-center items-center gap-4">
          <label htmlFor="date-picker" className="font-semibold text-gray-700 dark:text-gray-300">
            Select a Date:
          </label>
          <input 
            type="date" 
            id="date-picker"
            min={minDate}
            max={maxDate}
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2 rounded-xl border border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
          />
          {selectedDate && (
            <button 
              onClick={() => setSelectedDate('')}
              className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
            >
              Clear Filter
            </button>
          )}
        </div>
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
            No archived news found.
          </h3>
        </div>
      )}
    </motion.div>
  );
}
