import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiTrendingUp } from 'react-icons/fi';

export default function HeroSection({ breakingNews }) {
  if (!breakingNews || breakingNews.length === 0) return null;

  const featured = breakingNews[0];

  return (
    <div className="relative mb-12 rounded-3xl overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10" />
      
      <img 
        src={featured.imageUrl} 
        alt={featured.title} 
        className="w-full h-[60vh] object-cover transition-transform duration-1000 group-hover:scale-105"
      />
      
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 z-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center space-x-3 mb-4">
            <span className="flex items-center px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full uppercase tracking-widest animate-pulse">
              <FiTrendingUp className="mr-1" /> Breaking
            </span>
            <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-semibold rounded-full uppercase tracking-wider">
              {featured.category}
            </span>
          </div>
          
          <Link to={`/news/${featured.id}`}>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 leading-tight hover:text-blue-400 transition-colors">
              {featured.title}
            </h1>
          </Link>
          
          <p className="text-gray-300 md:text-lg max-w-2xl mb-6 line-clamp-2">
            {featured.description}
          </p>
          
          <div className="flex items-center text-sm text-gray-400 space-x-4">
            <span className="font-medium text-white">{featured.author}</span>
            <span>•</span>
            <span>{new Date(featured.date).toLocaleDateString()}</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
