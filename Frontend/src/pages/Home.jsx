import { useState, useEffect } from 'react';
import { fetchAllNews, fetchBreakingNews, fetchTrendingNews } from '../services/api';
import HeroSection from '../components/HeroSection';
import NewsCard from '../components/NewsCard';
import SidebarWidget from '../components/SidebarWidget';
import { motion } from 'framer-motion';

export default function Home() {
  const [news, setNews] = useState([]);
  const [breakingNews, setBreakingNews] = useState([]);
  const [trendingNews, setTrendingNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const [all, breaking, trending] = await Promise.all([
          fetchAllNews(),
          fetchBreakingNews(),
          fetchTrendingNews()
        ]);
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
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // First post after breaking can be featured
  const featuredPost = news.find(n => !n.isBreaking);
  const regularPosts = news.filter(n => n.id !== featuredPost?.id && !n.isBreaking);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="space-y-12"
    >
      <HeroSection breakingNews={breakingNews} />

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Content Area */}
        <div className="lg:w-2/3">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
              <span className="w-2 h-8 bg-blue-600 rounded-full mr-3"></span>
              Latest Stories
            </h2>
          </div>

          <div className="space-y-8">
            {featuredPost && (
              <NewsCard article={featuredPost} featured={true} />
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              {regularPosts.map(article => (
                <NewsCard key={article.id} article={article} />
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:w-1/3">
          <SidebarWidget title="Trending Now" items={trendingNews} />
          
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -mr-16 -mt-16"></div>
            <h3 className="text-2xl font-bold mb-4 relative z-10">Get the best stories delivered to your inbox</h3>
            <p className="text-blue-100 mb-6 relative z-10">Subscribe to our newsletter for daily updates.</p>
            <form className="relative z-10">
              <input type="email" placeholder="Your email" className="w-full px-4 py-3 rounded-lg text-gray-900 focus:outline-none mb-3" />
              <button className="w-full bg-white text-blue-700 font-bold py-3 rounded-lg hover:bg-gray-100 transition-colors">
                Subscribe Now
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
