import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { FiUsers, FiFileText, FiTrash2, FiPlus, FiLogOut } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function AdminDashboard() {
  const { user, token, logout } = useAuth();
  const [users, setUsers] = useState([]);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newArticle, setNewArticle] = useState({ title: '', content: '', category: 'Technology' });
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, [token]);

  const fetchData = async () => {
    try {
      // Fetch Users
      const usersRes = await fetch('http://localhost:8000/users');
      const usersData = await usersRes.json();
      setUsers(Array.isArray(usersData) ? usersData : []);

      // Fetch Articles
      const articlesRes = await fetch('http://localhost:8000/articles');
      const articlesData = await articlesRes.json();
      setArticles(Array.isArray(articlesData) ? articlesData : []);
      
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateArticle = async (e) => {
    e.preventDefault();
    if (!newArticle.title || !newArticle.content) return;

    try {
      await fetch('http://localhost:8000/articles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ ...newArticle, author: user?.email })
      });
      setNewArticle({ title: '', content: '', category: 'Technology' });
      fetchData(); // Refresh list
    } catch (error) {
      console.error('Error creating article:', error);
    }
  };

  const handleDeleteArticle = async (id) => {
    try {
      await fetch(`http://localhost:8000/articles/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      fetchData(); // Refresh list
    } catch (error) {
      console.error('Error deleting article:', error);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading Admin Panel...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 p-8 transition-colors">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex justify-between items-center bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-purple-100 dark:border-slate-700">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <span className="bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400 py-1 px-3 rounded-lg text-sm tracking-widest uppercase">Admin</span>
              Publisher Dashboard
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Logged in as {user?.email}</p>
          </div>
          <button 
            onClick={() => { logout(); navigate('/login'); }}
            className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
          >
            <FiLogOut /> Logout
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Manage Articles */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Create Article Form */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <FiPlus className="text-purple-500" /> Publish New Article
              </h2>
              <form onSubmit={handleCreateArticle} className="space-y-4">
                <input
                  type="text"
                  placeholder="Article Title"
                  required
                  value={newArticle.title}
                  onChange={e => setNewArticle({...newArticle, title: e.target.value})}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none"
                />
                <select
                  value={newArticle.category}
                  onChange={e => setNewArticle({...newArticle, category: e.target.value})}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none"
                >
                  <option>Technology</option>
                  <option>Business</option>
                  <option>Sports</option>
                  <option>Entertainment</option>
                </select>
                <textarea
                  placeholder="Article Content"
                  required
                  rows="4"
                  value={newArticle.content}
                  onChange={e => setNewArticle({...newArticle, content: e.target.value})}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none resize-none"
                ></textarea>
                <button type="submit" className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-medium transition">
                  Publish to Platform
                </button>
              </form>
            </motion.div>

            {/* Published Articles List */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <FiFileText className="text-blue-500" /> Manage Articles ({articles.length})
              </h2>
              <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                {articles.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No articles published yet.</p>
                ) : (
                  articles.map((article) => (
                    <div key={article.id} className="flex justify-between items-center p-4 border border-gray-100 dark:border-slate-700 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700/50 transition">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{article.title}</h3>
                        <p className="text-sm text-gray-500">{article.category} • {article.author}</p>
                      </div>
                      <button 
                        onClick={() => handleDeleteArticle(article.id)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition"
                        title="Delete Article"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.div>

          </div>

          {/* Right Column: Users List */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 h-fit">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <FiUsers className="text-green-500" /> Registered Users ({users.length})
            </h2>
            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
              {users.map((u, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-slate-700/30 rounded-xl">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold">
                    {u.username ? u.username.charAt(0).toUpperCase() : '?'}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">{u.username}</p>
                    <p className="text-xs text-gray-500">{u.email}</p>
                  </div>
                  {u.role === 'ADMIN' && (
                    <span className="ml-auto text-[10px] bg-purple-100 text-purple-600 px-2 py-1 rounded-md font-bold">ADMIN</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
