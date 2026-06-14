import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiBookmark, FiCalendar, FiUser, FiArrowRight, FiShield } from 'react-icons/fi';
import { useBookmarks } from '../context/BookmarkContext';
import { motion } from 'framer-motion';
import FactCheckModal from './FactCheckModal';
import { verifyFactuality } from '../services/aiCategorizer';

// We can define card variants so that lists of cards can be staggered
export const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      type: "spring", 
      stiffness: 100, 
      damping: 15 
    }
  }
};

export default function NewsCard({ article, featured = false }) {
  const { toggleBookmark, isBookmarked } = useBookmarks();
  const bookmarked = isBookmarked(article.id);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [factCheckResult, setFactCheckResult] = useState(null);

  const formattedDate = new Date(article.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const handleVerifyClick = async (e) => {
    e.preventDefault();
    setIsModalOpen(true);
    // Only verify if we haven't already for this session
    if (!factCheckResult && !isVerifying) {
      setIsVerifying(true);
      const result = await verifyFactuality(article.title, article.description);
      setFactCheckResult(result);
      setIsVerifying(false);
    }
  };

  return (
    <motion.div 
      variants={cardVariants}
      whileHover={{ y: -8, scale: 1.01 }}
      className={`group relative overflow-hidden rounded-[2rem] glass-card transition-all duration-500 flex ${featured ? 'flex-col md:flex-row' : 'flex-col'} hover:shadow-[0_20px_40px_-15px_rgba(59,130,246,0.2)] dark:hover:shadow-[0_20px_40px_-15px_rgba(99,102,241,0.25)] border border-transparent hover:border-blue-400/30 dark:hover:border-indigo-400/30`}
    >
      <div className={`relative overflow-hidden ${featured ? 'md:w-1/2' : 'w-full aspect-[4/3] sm:aspect-video'}`}>
        <div className="absolute inset-0 bg-slate-900/10 dark:bg-slate-900/40 z-10 group-hover:opacity-0 transition-opacity duration-500" />
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Gradients for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <div className="absolute top-4 left-4 z-20 flex gap-2">
          <span className="px-3 py-1.5 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-blue-600 dark:text-blue-400 text-xs font-bold rounded-xl uppercase tracking-wider shadow-sm">
            {article.category}
          </span>
        </div>
        
        <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => { e.preventDefault(); toggleBookmark(article); }}
            className={`p-2.5 rounded-full backdrop-blur-md transition-all shadow-sm ${
              bookmarked 
                ? 'bg-blue-600 text-white' 
                : 'bg-white/80 dark:bg-slate-900/80 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-slate-900 hover:text-blue-600'
            }`}
            title="Bookmark"
          >
            <FiBookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleVerifyClick}
            className="p-2.5 rounded-full backdrop-blur-md transition-all shadow-sm bg-white/80 dark:bg-slate-900/80 text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/50"
            title="Verify Factuality"
          >
            <FiShield className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      <div className={`p-6 md:p-8 flex flex-col justify-between ${featured ? 'md:w-1/2' : 'flex-grow'} relative z-20 bg-white dark:bg-slate-900`}>
        <div className="transition-transform duration-300 transform group-hover:-translate-y-1">
          <div className="flex items-center space-x-4 text-xs font-medium text-gray-500 dark:text-gray-400 mb-4">
            <span className="flex items-center text-gray-700 dark:text-gray-300">
              <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center mr-2">
                <FiUser className="w-3 h-3 text-blue-600 dark:text-blue-400" />
              </div>
              {article.author}
            </span>
            <span className="flex items-center">
              <FiCalendar className="mr-1.5" /> 
              {formattedDate}
            </span>
          </div>
          
          <Link to={`/news/${article.id}`}>
            <h3 className={`font-black tracking-tight text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-indigo-600 dark:group-hover:from-blue-400 dark:group-hover:to-indigo-400 transition-all duration-300 leading-tight ${featured ? 'text-3xl md:text-4xl mb-4 line-clamp-2' : 'text-xl mb-3 line-clamp-2'}`}>
              {article.title}
            </h3>
          </Link>
          
          <p className={`text-gray-600 dark:text-gray-400 leading-relaxed ${featured ? 'line-clamp-3 mb-6 text-lg' : 'line-clamp-2 mb-6 text-sm'}`}>
            {article.description}
          </p>
        </div>
        
        <div className="mt-auto pt-4 border-t border-gray-100 dark:border-slate-800 transition-colors duration-300">
          <Link 
            to={`/news/${article.id}`}
            className="inline-flex items-center font-semibold text-blue-600 dark:text-blue-400 group/btn"
          >
            Read Article
            <motion.span 
              className="ml-2"
              initial={{ x: 0 }}
              whileHover={{ x: 5 }}
            >
              <FiArrowRight />
            </motion.span>
          </Link>
        </div>
      </div>

      <FactCheckModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        article={article}
        isVerifying={isVerifying}
        result={factCheckResult}
      />
    </motion.div>
  );
}
