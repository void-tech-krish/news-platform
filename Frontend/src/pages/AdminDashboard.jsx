import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { FiUsers, FiFileText, FiTrash2, FiPlus, FiLogOut, FiUserPlus, FiActivity, FiShield } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import FactCheckModal from '../components/FactCheckModal';
import { verifyFactuality } from '../services/aiCategorizer';

export default function AdminDashboard() {
  const { user, token, logout } = useAuth();
  const [users, setUsers] = useState([]);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newArticle, setNewArticle] = useState({ title: '', content: '', category: 'Technology' });
  const [newUserReg, setNewUserReg] = useState({ username: '', email: '', password: '', role: 'USER' });
  
  // Fact Check State
  const [isFactCheckModalOpen, setIsFactCheckModalOpen] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [factCheckResult, setFactCheckResult] = useState(null);
  const [selectedArticleToVerify, setSelectedArticleToVerify] = useState(null);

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

  const handleVerifyArticle = async (article) => {
    setSelectedArticleToVerify(article);
    setFactCheckResult(null);
    setIsFactCheckModalOpen(true);
    setIsVerifying(true);
    const result = await verifyFactuality(article.title, article.content || 'No content provided');
    setFactCheckResult(result);
    setIsVerifying(false);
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

  const handleCreateUser = async (e) => {
    e.preventDefault();
    if (!newUserReg.username || !newUserReg.email || !newUserReg.password) return;

    try {
      await fetch('http://localhost:8000/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newUserReg)
      });
      setNewUserReg({ username: '', email: '', password: '', role: 'USER' });
      fetchData(); // Refresh list
    } catch (error) {
      console.error('Error creating user:', error);
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      await fetch(`http://localhost:8000/users/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      fetchData(); // Refresh list
    } catch (error) {
      console.error('Error deleting user:', error);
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

        {/* Dashboard Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-center gap-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
              <FiUsers className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Total Users</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{users.length}</h3>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-center gap-4">
            <div className="p-4 bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl">
              <FiFileText className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Total Articles</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{articles.length}</h3>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-center gap-4">
            <div className="p-4 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl">
              <FiActivity className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">System Status</p>
              <h3 className="text-2xl font-bold text-green-500">Active</h3>
            </div>
          </motion.div>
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
                  <option>Health</option>
                  <option>Science</option>
                  <option>Politics</option>
                  <option>World</option>
                  <option>Lifestyle</option>
                  <option>Finance</option>
                  <option>Automotive</option>
                  <option>Education</option>
                  <option>Travel</option>
                  <option>Gaming</option>
                  <option>Food</option>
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
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleVerifyArticle(article)}
                          className="p-2 text-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/30 rounded-lg transition"
                          title="Verify Factuality"
                        >
                          <FiShield />
                        </button>
                        <button 
                          onClick={() => handleDeleteArticle(article.id)}
                          className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition"
                          title="Delete Article"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>

          </div>

          {/* Right Column: User Management */}
          <div className="space-y-8">
            {/* Create User Form */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 h-fit">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <FiUserPlus className="text-blue-500" /> Create New User
              </h2>
              <form onSubmit={handleCreateUser} className="space-y-4">
                <input
                  type="text"
                  placeholder="Username"
                  required
                  value={newUserReg.username}
                  onChange={e => setNewUserReg({...newUserReg, username: e.target.value})}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  value={newUserReg.email}
                  onChange={e => setNewUserReg({...newUserReg, email: e.target.value})}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none"
                />
                <input
                  type="password"
                  placeholder="Password"
                  required
                  value={newUserReg.password}
                  onChange={e => setNewUserReg({...newUserReg, password: e.target.value})}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none"
                />
                <select
                  value={newUserReg.role}
                  onChange={e => setNewUserReg({...newUserReg, role: e.target.value})}
                  className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-purple-500 outline-none"
                >
                  <option value="USER">User</option>
                  <option value="ADMIN">Admin</option>
                </select>
                <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition">
                  Create User
                </button>
              </form>
            </motion.div>

            {/* Users List */}
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 h-fit">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <FiUsers className="text-green-500" /> Registered Users ({users.length})
              </h2>
              <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                {users.map((u, idx) => (
                  <div key={u.id || idx} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-slate-700/30 rounded-xl">
                    <div className="h-10 w-10 shrink-0 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold">
                      {u.username ? u.username.charAt(0).toUpperCase() : '?'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{u.username}</p>
                      <p className="text-xs text-gray-500 truncate">{u.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {u.role === 'ADMIN' && (
                        <span className="text-[10px] bg-purple-100 text-purple-600 px-2 py-1 rounded-md font-bold">ADMIN</span>
                      )}
                      {u.id && u.id !== user?.id && (
                        <button
                          onClick={() => handleDeleteUser(u.id)}
                          className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition"
                          title="Delete User"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {selectedArticleToVerify && (
        <FactCheckModal 
          isOpen={isFactCheckModalOpen}
          onClose={() => setIsFactCheckModalOpen(false)}
          article={{ title: selectedArticleToVerify.title, description: selectedArticleToVerify.content || '' }}
          isVerifying={isVerifying}
          result={factCheckResult}
        />
      )}
    </div>
  );
}
