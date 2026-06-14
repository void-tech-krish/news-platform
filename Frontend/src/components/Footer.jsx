import { Link } from 'react-router-dom';
import { FiTwitter, FiFacebook, FiInstagram, FiGithub } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 pt-10 pb-6 mt-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand & Description */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4 inline-block">
              NewsNexus
            </Link>
            <p className="text-gray-600 dark:text-gray-400 max-w-md">
              Your premium destination for the latest breaking news, deep dives, and daily stories that matter. Designed for modern readers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Categories
            </h3>
            <ul className="space-y-2">
              {['Technology', 'Business', 'Sports', 'Entertainment', 'Health', 'Science', 'Politics', 'World', 'Lifestyle', 'Finance'].map(cat => (
                <li key={cat}>
                  <Link to={`/category/${cat.toLowerCase()}`} className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
              Connect
            </h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors">
                <FiTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
                <FiFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-600 transition-colors">
                <FiInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
                <FiGithub className="w-5 h-5" />
              </a>
            </div>
            <div className="mt-6">
              <h4 className="text-sm font-medium text-gray-900 dark:text-gray-200 mb-2">Subscribe to our newsletter</h4>
              <div className="flex">
                <input type="email" placeholder="Email address" className="bg-gray-100 dark:bg-slate-800 text-sm px-3 py-2 rounded-l-md w-full outline-none focus:ring-1 focus:ring-blue-500 dark:text-white border-none" />
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-r-md text-sm transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-200 dark:border-slate-800 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              <p>&copy; {new Date().getFullYear()} NewsNexus. All rights reserved.</p>
              <p className="mt-2">Team Members:</p>
              <ul className="mt-1 space-y-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                <li>Krishna M Nariya - 2500080095</li>
                <li>Baibhav Kumar - 2500031561</li>
                <li>Adarsh Kumar Dubey - 2500031945</li>
              </ul>
            </div>
            <div className="flex space-x-4 text-sm text-gray-500 dark:text-gray-400">
              <Link to="#" className="hover:text-gray-900 dark:hover:text-white">Privacy Policy</Link>
              <Link to="#" className="hover:text-gray-900 dark:hover:text-white">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
