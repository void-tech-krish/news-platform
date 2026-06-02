import { Link } from 'react-router-dom';
import { FiBookmark, FiCalendar, FiUser } from 'react-icons/fi';
import { useBookmarks } from '../context/BookmarkContext';
import { motion } from 'framer-motion';

export default function NewsCard({ article, featured = false }) {
  const { toggleBookmark, isBookmarked } = useBookmarks();
  const bookmarked = isBookmarked(article.id);

  const formattedDate = new Date(article.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className={`group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 flex ${featured ? 'flex-col md:flex-row' : 'flex-col'}`}
    >
      <div className={`relative overflow-hidden ${featured ? 'md:w-1/2' : 'w-full aspect-video'}`}>
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full uppercase tracking-wider backdrop-blur-md bg-opacity-90">
            {article.category}
          </span>
        </div>
        <button
          onClick={(e) => { e.preventDefault(); toggleBookmark(article); }}
          className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-md transition-colors ${
            bookmarked ? 'bg-blue-600 text-white' : 'bg-white/70 dark:bg-slate-900/70 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-slate-900'
          }`}
        >
          <FiBookmark className={bookmarked ? 'fill-current' : ''} />
        </button>
      </div>

      <div className={`p-6 flex flex-col justify-between ${featured ? 'md:w-1/2' : 'flex-grow'}`}>
        <div>
          <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400 mb-3">
            <span className="flex items-center"><FiUser className="mr-1" /> {article.author}</span>
            <span className="flex items-center"><FiCalendar className="mr-1" /> {formattedDate}</span>
          </div>
          <Link to={`/news/${article.id}`}>
            <h3 className={`font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors ${featured ? 'text-2xl mb-4 line-clamp-2' : 'text-lg mb-2 line-clamp-2'}`}>
              {article.title}
            </h3>
          </Link>
          <p className={`text-gray-600 dark:text-gray-400 ${featured ? 'line-clamp-3 mb-6 text-base' : 'line-clamp-2 mb-4 text-sm'}`}>
            {article.description}
          </p>
        </div>
        
        <div>
          <Link 
            to={`/news/${article.id}`}
            className="inline-flex items-center font-medium text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors"
          >
            Read More
            <svg className="ml-1 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
