import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchNewsById } from '../services/api';
import { useBookmarks } from '../context/BookmarkContext';
import { FiCalendar, FiUser, FiBookmark, FiArrowLeft, FiShare2 } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function NewsDetails() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const { toggleBookmark, isBookmarked } = useBookmarks();

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const data = await fetchNewsById(id);
        setArticle(data);
      } catch (error) {
        console.error("Error loading article:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="text-center py-20 min-h-[60vh]">
        <h2 className="text-3xl font-bold mb-4">Article Not Found</h2>
        <Link to="/" className="text-blue-600 hover:underline">Return to Home</Link>
      </div>
    );
  }

  const bookmarked = isBookmarked(article.id);

  return (
    <motion.article 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto"
    >
      <Link to="/" className="inline-flex items-center text-gray-500 hover:text-blue-600 mb-8 transition-colors">
        <FiArrowLeft className="mr-2" /> Back to News
      </Link>

      <div className="mb-8">
        <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-full uppercase tracking-wider mb-4 inline-block">
          {article.category}
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white leading-tight mb-6">
          {article.title}
        </h1>
        
        <div className="flex items-center justify-between border-y border-gray-200 dark:border-slate-800 py-4">
          <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center"><FiUser className="mr-2" /> {article.author}</span>
            <span className="flex items-center"><FiCalendar className="mr-2" /> {new Date(article.date).toLocaleDateString()}</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-500 hover:text-blue-600 transition-colors">
              <FiShare2 className="w-5 h-5" />
            </button>
            <button 
              onClick={() => toggleBookmark(article)}
              className={`p-2 transition-colors ${bookmarked ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600'}`}
            >
              <FiBookmark className={`w-5 h-5 ${bookmarked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      <img 
        src={article.imageUrl} 
        alt={article.title} 
        className="w-full h-auto md:h-[500px] object-cover rounded-2xl mb-10 shadow-lg"
      />

      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p className="text-xl text-gray-700 dark:text-gray-300 leading-relaxed font-medium mb-6">
          {article.description}
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in venenatis enim. Mauris ac elit sed sapien hendrerit condimentum. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. 
        </p>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
          Phasellus volutpat mi eu neque sagittis, eu sollicitudin lectus faucibus. Praesent vestibulum, est pretium vulputate dapibus, tortor elit pulvinar justo, sed malesuada urna tortor a ipsum. Curabitur vitae sem vitae felis tempor scelerisque eget eget est.
        </p>
        <blockquote className="border-l-4 border-blue-600 pl-4 italic text-gray-700 dark:text-gray-300 my-8">
          "The advancements we are seeing today will fundamentally alter how we interact with technology tomorrow."
        </blockquote>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Donec id varius sem. Duis rutrum quam est, vel sollicitudin risus sodales ut. Vestibulum ac dui lacus. Curabitur hendrerit justo sit amet augue suscipit scelerisque. Morbi viverra dui nec varius tincidunt.
        </p>
      </div>
    </motion.article>
  );
}
