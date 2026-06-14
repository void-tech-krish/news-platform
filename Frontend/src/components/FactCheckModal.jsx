import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiShield, FiAlertTriangle, FiCheckCircle, FiXCircle } from 'react-icons/fi';

export default function FactCheckModal({ isOpen, onClose, article, isVerifying, result }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-white dark:bg-slate-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-100 dark:border-slate-700"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-slate-700">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <FiShield className="text-blue-500" /> AI Fact Checker
            </h2>
            <button
              onClick={onClose}
              className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-full transition"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="mb-6 pb-6 border-b border-gray-100 dark:border-slate-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                {article.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-3">
                {article.description}
              </p>
            </div>

            {isVerifying ? (
              <div className="flex flex-col items-center justify-center py-8">
                <div className="relative w-16 h-16 mb-4">
                  <div className="absolute inset-0 rounded-full border-t-4 border-blue-600 animate-spin"></div>
                  <div className="absolute inset-2 rounded-full border-r-4 border-indigo-400 animate-spin direction-reverse"></div>
                  <FiShield className="absolute inset-0 m-auto text-blue-500 opacity-50 animate-pulse w-6 h-6" />
                </div>
                <p className="text-gray-600 dark:text-gray-400 font-medium animate-pulse">
                  Analyzing credibility with Gemini AI...
                </p>
              </div>
            ) : result ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400 font-medium">Credibility Score</span>
                  <div className="flex items-center gap-2">
                    <span className={`text-3xl font-black ${
                      result.credibilityScore >= 70 ? 'text-green-500' :
                      result.credibilityScore >= 40 ? 'text-yellow-500' : 'text-red-500'
                    }`}>
                      {result.credibilityScore}
                    </span>
                    <span className="text-gray-400">/100</span>
                  </div>
                </div>

                {/* Score Bar */}
                <div className="w-full bg-gray-100 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${result.credibilityScore}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full rounded-full ${
                      result.credibilityScore >= 70 ? 'bg-gradient-to-r from-green-400 to-green-600' :
                      result.credibilityScore >= 40 ? 'bg-gradient-to-r from-yellow-400 to-yellow-600' : 
                      'bg-gradient-to-r from-red-400 to-red-600'
                    }`}
                  />
                </div>

                <div className={`p-4 rounded-2xl flex items-start gap-4 ${
                  result.isReal 
                    ? 'bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-900/50' 
                    : 'bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50'
                }`}>
                  <div className="mt-1">
                    {result.isReal ? (
                      <FiCheckCircle className="w-6 h-6 text-green-500" />
                    ) : result.credibilityScore >= 40 ? (
                      <FiAlertTriangle className="w-6 h-6 text-yellow-500" />
                    ) : (
                      <FiXCircle className="w-6 h-6 text-red-500" />
                    )}
                  </div>
                  <div>
                    <h4 className={`font-bold mb-1 ${
                      result.isReal ? 'text-green-700 dark:text-green-400' : 'text-red-700 dark:text-red-400'
                    }`}>
                      {result.isReal ? 'Likely Factual' : 'Potentially Misleading or Fake'}
                    </h4>
                    <p className={`text-sm ${
                      result.isReal ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'
                    }`}>
                      {result.reasoning}
                    </p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                Failed to analyze the article.
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
