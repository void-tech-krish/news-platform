import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useCategory } from '../context/CategoryContext';
import { FiSun, FiMoon, FiMenu, FiX, FiSearch, FiUser, FiLogOut, FiShield, FiChevronDown } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated, logout, user } = useAuth();
  const { visibleCategories: VISIBLE_CATEGORIES, moreCategories: MORE_CATEGORIES, allCategories: CATEGORIES } = useCategory();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsMobileMenuOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <div className="sticky top-0 z-50 pt-6 pb-4 pointer-events-none">
      <div className="absolute top-0 left-0 w-full h-6 bg-slate-50 dark:bg-[#0f172a]" />
      <nav className="relative mx-auto max-w-7xl w-[95%] glass-pill rounded-3xl transition-all duration-500 overflow-visible pointer-events-auto">
        <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.05 }} className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold text-gradient">
              NewsNexus
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {VISIBLE_CATEGORIES.map(category => (
              <NavLink
                key={category}
                to={`/category/${category.toLowerCase()}`}
                className="relative px-3 py-2 text-sm font-medium transition-colors"
              >
                {({ isActive }) => (
                  <>
                    <span className={`relative z-10 transition-colors duration-200 ${isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-300'}`}>
                      {category}
                    </span>
                    {isActive && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute inset-0 bg-blue-50 dark:bg-blue-900/20 rounded-xl"
                        initial={false}
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}

            <NavLink
              to="/archive"
              className={({ isActive }) =>
                `relative px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-300'
                }`
              }
            >
              Archive
            </NavLink>

            {/* "More" Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsMoreMenuOpen(true)}
              onMouseLeave={() => setIsMoreMenuOpen(false)}
            >
              <button className="px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-500 dark:hover:text-blue-300 flex items-center transition-colors">
                Categories <FiChevronDown className="w-4 h-4 ml-1" />
              </button>
              <AnimatePresence>
                {isMoreMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-gray-100 dark:border-slate-700 overflow-hidden"
                  >
                    <div className="py-2">
                      {MORE_CATEGORIES.map(category => (
                        <NavLink
                          key={category}
                          to={`/category/${category.toLowerCase()}`}
                          className={({ isActive }) =>
                            `block px-4 py-2 text-sm transition-colors ${
                              isActive 
                                ? 'bg-blue-50 dark:bg-slate-700 text-blue-600 dark:text-blue-400 font-medium' 
                                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700/50'
                            }`
                          }
                          onClick={() => setIsMoreMenuOpen(false)}
                        >
                          {category}
                        </NavLink>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <form onSubmit={handleSearch} className="relative group">
              <input
                type="text"
                placeholder="Search news..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 pl-9 pr-4 py-1.5 rounded-full bg-gray-100/80 dark:bg-slate-800/80 border border-transparent focus:border-blue-300 dark:focus:border-blue-700 focus:bg-white dark:focus:bg-slate-900 text-sm outline-none transition-all duration-300 dark:text-white group-hover:bg-gray-100 dark:group-hover:bg-slate-800"
              />
              <FiSearch className="absolute left-3 top-2 text-gray-400 group-hover:text-blue-500 transition-colors" />
            </form>

            <motion.button
              whileHover={{ scale: 1.1, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2 rounded-full bg-gray-100 dark:bg-slate-800 text-gray-600 dark:text-gray-300 transition-colors"
              aria-label="Toggle Theme"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={theme}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.15 }}
                >
                  {theme === 'dark' ? <FiSun className="w-4 h-4" /> : <FiMoon className="w-4 h-4" />}
                </motion.div>
              </AnimatePresence>
            </motion.button>

            {isAuthenticated ? (
                  <div className="flex items-center space-x-3">
                    {user?.role === 'ADMIN' && (
                      <Link 
                        to="/admin" 
                        className="flex items-center space-x-1 px-3 py-1.5 bg-purple-100/50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 rounded-lg font-medium hover:bg-purple-100 dark:hover:bg-purple-900/50 transition-colors text-sm"
                      >
                        <FiShield className="w-4 h-4" />
                        <span>Admin</span>
                      </Link>
                    )}
                    <Link to="/profile" className="p-2 bg-gray-100 dark:bg-slate-800 rounded-full text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-blue-400 transition-colors">
                      <FiUser className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="p-2 bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400 rounded-full hover:bg-red-100 dark:hover:bg-red-900/50 transition-colors"
                    >
                      <FiLogOut className="w-4 h-4" />
                    </button>
                  </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 transform"
                >
                  Sign up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 focus:outline-none transition-colors"
            >
              {isMobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden border-t border-gray-100/20 dark:border-slate-800/20 bg-white/40 dark:bg-slate-900/40 rounded-b-3xl overflow-hidden mt-2"
          >
            <div className="px-4 pt-2 pb-4 space-y-1">
              {CATEGORIES.map(category => (
                <Link
                  key={category}
                  to={`/category/${category.toLowerCase()}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-xl text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {category}
                </Link>
              ))}
              <Link
                to="/archive"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-xl text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Archive
              </Link>
              <div className="mt-4 pt-4 border-t border-gray-100 dark:border-slate-800 flex justify-between items-center px-3">
                <button
                  onClick={toggleTheme}
                  className="flex items-center space-x-2 text-gray-600 dark:text-gray-300"
                >
                  <div className="p-2 bg-gray-100 dark:bg-slate-800 rounded-lg">
                    {theme === 'dark' ? <FiSun className="w-4 h-4" /> : <FiMoon className="w-4 h-4" />}
                  </div>
                  <span className="font-medium text-sm">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
                
                {isAuthenticated ? (
                  <div className="flex space-x-4 items-center">
                    <Link to="/profile" className="text-sm font-medium text-gray-600 dark:text-gray-300" onClick={() => setIsMobileMenuOpen(false)}>
                      Profile
                    </Link>
                    <button onClick={handleLogout} className="text-sm font-medium px-3 py-1 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg">
                      Logout
                    </button>
                  </div>
                ) : (
                  <div className="flex space-x-4 items-center">
                    <Link to="/login" className="text-sm font-medium text-gray-600 dark:text-gray-300" onClick={() => setIsMobileMenuOpen(false)}>
                      Log in
                    </Link>
                    <Link to="/register" className="text-sm font-medium bg-blue-600 text-white px-3 py-1.5 rounded-lg" onClick={() => setIsMobileMenuOpen(false)}>
                      Sign up
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
    </div>
  );
}
