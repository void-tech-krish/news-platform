import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiArrowRight } from 'react-icons/fi';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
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

export default function HeroSection({ breakingNews }) {
  if (!breakingNews || breakingNews.length === 0) return null;

  const featured = breakingNews[0];

  return (
    <div className="relative mb-16 rounded-[2.5rem] overflow-hidden group shadow-[0_20px_60px_-15px_rgba(0,0,0,0.5)] dark:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] border border-white/20 dark:border-white/10">
      {/* Gradient overlays for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/50 to-transparent z-10" />
      
      <motion.img 
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        src={featured.imageUrl} 
        alt={featured.title} 
        className="w-full h-[70vh] md:h-[80vh] object-cover transition-transform duration-[2s] group-hover:scale-105"
      />
      
      <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 z-20">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.div variants={itemVariants} className="flex items-center space-x-3 mb-5">
            <span className="flex items-center px-3 py-1.5 bg-red-600 text-white text-xs font-bold rounded-full uppercase tracking-widest shadow-lg shadow-red-600/30">
              <span className="relative flex h-2 w-2 mr-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              Breaking
            </span>
            <span className="px-3 py-1.5 bg-white/20 backdrop-blur-md border border-white/10 text-white text-xs font-semibold rounded-full uppercase tracking-wider">
              {featured.category}
            </span>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <Link to={`/news/${featured.id}`} className="group/link inline-block mt-2">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-[1.05] tracking-tight transition-colors group-hover/link:text-blue-400 drop-shadow-xl">
                {featured.title}
              </h1>
            </Link>
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <p className="text-gray-300 md:text-xl max-w-2xl mb-8 line-clamp-2 leading-relaxed">
              {featured.description}
            </p>
          </motion.div>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center text-sm font-medium text-gray-400 space-x-4">
              <span className="flex items-center text-white">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 mr-3"></div>
                {featured.author}
              </span>
              <span>•</span>
              <span>{new Date(featured.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            </div>
            
            <Link 
              to={`/news/${featured.id}`}
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-slate-900 font-semibold rounded-xl hover:bg-blue-50 transition-colors shadow-lg hover:-translate-y-1 transform duration-200"
            >
              Read Full Story
              <FiArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
