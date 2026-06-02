import { useBookmarks } from '../context/BookmarkContext';
import NewsCard from '../components/NewsCard';
import { motion } from 'framer-motion';
import { FiBookmark } from 'react-icons/fi';

export default function Bookmarks() {
  const { bookmarks } = useBookmarks();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-[60vh]"
    >
      <div className="flex items-center mb-10">
        <FiBookmark className="w-8 h-8 text-blue-600 mr-4" />
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
          Saved Articles
        </h1>
      </div>

      {bookmarks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bookmarks.map(article => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm">
          <FiBookmark className="w-16 h-16 text-gray-300 dark:text-gray-700 mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No saved articles yet</h3>
          <p className="text-gray-500 dark:text-gray-400">
            Bookmark articles you want to read later, and they will appear here.
          </p>
        </div>
      )}
    </motion.div>
  );
}
