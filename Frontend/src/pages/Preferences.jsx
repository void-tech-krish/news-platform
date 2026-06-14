import { motion } from 'framer-motion';
import { FiSettings, FiMoon, FiSun, FiBell, FiLock } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';

export default function Preferences() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto min-h-[60vh]"
    >
      <div className="flex items-center mb-8">
        <FiSettings className="w-8 h-8 text-purple-600 mr-4" />
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Preferences
        </h1>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-8">
          
          <div className="mb-10">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
              <span className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center mr-3">
                {theme === 'dark' ? <FiMoon className="w-4 h-4" /> : <FiSun className="w-4 h-4" />}
              </span>
              Appearance
            </h2>
            
            <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-800/30">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">Dark Mode</h3>
                <p className="text-sm text-gray-500">Toggle dark theme for the application</p>
              </div>
              <button 
                onClick={toggleTheme}
                className={`w-14 h-7 flex items-center rounded-full p-1 transition-colors ${theme === 'dark' ? 'bg-blue-600' : 'bg-gray-300 dark:bg-slate-700'}`}
              >
                <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform ${theme === 'dark' ? 'translate-x-7' : ''}`} />
              </button>
            </div>
          </div>

          <div className="mb-10">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
              <span className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center mr-3">
                <FiBell className="w-4 h-4" />
              </span>
              Notifications
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-800/30">
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">Email Newsletter</h3>
                  <p className="text-sm text-gray-500">Receive daily top stories</p>
                </div>
                <button className="w-14 h-7 flex items-center rounded-full p-1 transition-colors bg-blue-600">
                  <div className="bg-white w-5 h-5 rounded-full shadow-md transform transition-transform translate-x-7" />
                </button>
              </div>
              
              <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-800/30">
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">Breaking News Alerts</h3>
                  <p className="text-sm text-gray-500">Get notified about important events immediately</p>
                </div>
                <button className="w-14 h-7 flex items-center rounded-full p-1 transition-colors bg-gray-300 dark:bg-slate-700">
                  <div className="bg-white w-5 h-5 rounded-full shadow-md transform transition-transform" />
                </button>
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
              <span className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 flex items-center justify-center mr-3">
                <FiLock className="w-4 h-4" />
              </span>
              Privacy & Security
            </h2>
            
            <div className="space-y-4">
              <button className="w-full flex items-center justify-between p-4 border border-gray-200 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-800/30 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-left">
                <div>
                  <h3 className="font-medium text-gray-900 dark:text-white">Change Password</h3>
                  <p className="text-sm text-gray-500">Update your account password</p>
                </div>
                <span className="text-blue-600 dark:text-blue-400 font-medium">Edit</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
