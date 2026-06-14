import { useState, useEffect } from 'react';
import { fetchAllNews, fetchBreakingNews, fetchTrendingNews } from '../services/api';
import { useCategory } from '../context/CategoryContext';
import HeroSection from '../components/HeroSection';
import NewsCard, { cardVariants } from '../components/NewsCard';
import SidebarWidget from '../components/SidebarWidget';
import { motion } from 'framer-motion';

const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  const [news, setNews] = useState([]);
  const [breakingNews, setBreakingNews] = useState([]);
  const [trendingNews, setTrendingNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const { allCategories, addCategories } = useCategory();

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const all = await fetchAllNews(allCategories);
        const breaking = await fetchBreakingNews();
        const trending = await fetchTrendingNews();
        
        // Add any newly discovered categories to the context
        const newCats = all.map(n => n.category).filter(Boolean);
        addCategories(newCats);

        setNews(all);
        setBreakingNews(breaking);
        setTrendingNews(trending);
      } catch (error) {
        console.error("Failed to load news", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-full border-t-4 border-blue-600 animate-spin"></div>
          <div className="absolute inset-2 rounded-full border-r-4 border-indigo-400 animate-spin direction-reverse"></div>
        </div>
      </div>
    );
  }

  const featuredPost = news.find(n => !n.isBreaking);
  const regularPosts = news.filter(n => n.id !== featuredPost?.id && !n.isBreaking);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="space-y-16"
    >
      <HeroSection breakingNews={breakingNews} />

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Main Content Area */}
        <div className="lg:w-2/3">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-4xl font-black text-gray-900 dark:text-white flex items-center tracking-tight">
              <span className="w-2.5 h-10 bg-gradient-to-b from-blue-600 to-indigo-600 rounded-full mr-5 shadow-[0_0_15px_rgba(59,130,246,0.5)]"></span>
              Latest Stories
            </h2>
          </div>

          <motion.div 
            variants={gridVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {featuredPost && (
              <NewsCard article={featuredPost} featured={true} />
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              {regularPosts.map(article => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Sidebar */}
        <div className="lg:w-1/3 space-y-8">
          <SidebarWidget title="Trending Now" items={trendingNews} />
          
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 rounded-[2.5rem] p-8 text-white shadow-[0_20px_40px_-15px_rgba(79,70,229,0.5)] border border-white/20 relative overflow-hidden group"
          >
            {/* Animated background blobs */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-white opacity-10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-400 opacity-20 rounded-full blur-2xl -ml-10 -mb-10 group-hover:scale-150 transition-transform duration-700"></div>
            
            <h3 className="text-2xl font-bold mb-4 relative z-10 leading-tight">Get the best stories delivered to your inbox</h3>
            <p className="text-blue-100 mb-8 relative z-10 text-sm">Subscribe to our newsletter for daily updates and exclusive content.</p>
            <form className="relative z-10 flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full px-5 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50 backdrop-blur-sm transition-all" 
              />
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-white text-indigo-700 font-bold py-3.5 rounded-xl hover:bg-blue-50 transition-all shadow-[0_10px_20px_-10px_rgba(255,255,255,0.5)] hover:shadow-[0_15px_25px_-10px_rgba(255,255,255,0.6)]"
              >
                Subscribe Now
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
