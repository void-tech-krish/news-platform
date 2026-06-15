import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { FiUsers, FiFileText, FiTrash2, FiPlus, FiLogOut, FiUserPlus, FiActivity, FiCheck, FiX, FiRefreshCw, FiGrid, FiEye } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { clearNewsCache } from '../services/api';

export default function AdminDashboard() {
  const { user, token, logout } = useAuth();
  const [users, setUsers] = useState([]);
  const [publishedArticles, setPublishedArticles] = useState([]);
  const [pendingArticles, setPendingArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchingExternal, setFetchingExternal] = useState(false);
  const [newArticle, setNewArticle] = useState({ title: '', content: '', category: 'Technology' });
  const [newUserReg, setNewUserReg] = useState({ username: '', email: '', password: '', role: 'USER' });
  const [newCategory, setNewCategory] = useState({ name: '', description: '', isActive: true });
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [verificationResult, setVerificationResult] = useState(null);
  const [verifying, setVerifying] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, [token]);

  const fetchData = async () => {
    try {
      // Fetch Users
      const usersRes = await fetch('http://localhost:8000/users', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const usersData = await usersRes.json();
      setUsers(Array.isArray(usersData) ? usersData : []);

      // Fetch Published Articles
      const pubRes = await fetch('http://localhost:8000/articles');
      const pubData = await pubRes.json();
      setPublishedArticles(Array.isArray(pubData) ? pubData : []);

      // Fetch Pending Articles
      const penRes = await fetch('http://localhost:8000/articles/pending', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const penData = await penRes.json();
      setPendingArticles(Array.isArray(penData) ? penData : []);
      
      // Fetch Categories
      const catRes = await fetch('http://localhost:8000/categories');
      const catData = await catRes.json();
      setCategories(Array.isArray(catData) ? catData : []);
      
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
      clearNewsCache(); // Clear cache so new article appears
      fetchData(); // Refresh list
      alert("Article Added to Pending Queue Successfully!");
    } catch (error) {
      console.error('Error creating article:', error);
    }
  };

  const handleApproveArticle = async (id) => {
    try {
      const res = await fetch(`http://localhost:8000/articles/${id}/approve`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) {
        throw new Error('Failed to approve');
      }
      clearNewsCache(); // Clear cache so approved article appears on website
      fetchData();
      setSelectedArticle(null);
      alert("Article Approved and Published Successfully!");
    } catch (error) {
      console.error('Error approving article:', error);
      alert("Failed to approve article.");
    }
  };

  const handleRejectArticle = async (id) => {
    try {
      const res = await fetch(`http://localhost:8000/articles/${id}/reject`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) {
        throw new Error('Failed to reject');
      }
      clearNewsCache(); // Clear cache so rejected article is removed
      fetchData();
      setSelectedArticle(null);
      alert("Article Rejected and Removed from Queue.");
    } catch (error) {
      console.error('Error rejecting article:', error);
    }
  };

  const handleTriggerFetch = async () => {
    setFetchingExternal(true);
    try {
      const res = await fetch(`http://localhost:8000/articles/fetch-external`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      alert(data.message || "Fetch triggered");
      fetchData();
    } catch (error) {
      console.error('Error fetching external news:', error);
    } finally {
      setFetchingExternal(false);
    }
  };

  const handleVerifyArticle = async (id) => {
    setVerifying(true);
    setVerificationResult(null);
    try {
      const res = await fetch(`http://localhost:8000/articles/${id}/verify`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      setVerificationResult(data.analysis || "Could not retrieve analysis.");
    } catch (error) {
      console.error('Error verifying article:', error);
      setVerificationResult("Error communicating with AI verification service.");
    } finally {
      setVerifying(false);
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

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    if (!newCategory.name) return;

    try {
      await fetch('http://localhost:8000/categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(newCategory)
      });
      setNewCategory({ name: '', description: '', isActive: true });
      fetchData(); // Refresh list
    } catch (error) {
      console.error('Error creating category:', error);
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
          <div className="flex gap-4">
            <button 
              onClick={handleTriggerFetch}
              disabled={fetchingExternal}
              className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition disabled:opacity-50"
            >
              <FiRefreshCw className={fetchingExternal ? "animate-spin" : ""} /> {fetchingExternal ? 'Fetching...' : 'Fetch 3rd Party News'}
            </button>
            <button 
              onClick={() => { logout(); navigate('/login'); }}
              className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
            >
              <FiLogOut /> Logout
            </button>
          </div>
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
            <div className="p-4 bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-xl">
              <FiFileText className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Pending Articles</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{pendingArticles.length}</h3>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-center gap-4">
            <div className="p-4 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl">
              <FiCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Published Articles</p>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{publishedArticles.length}</h3>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Column: Manage Articles */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Create Article Form */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <FiPlus className="text-purple-500" /> Draft New Article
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
                  {categories.map((c, i) => (
                    <option key={i} value={c.name}>{c.name}</option>
                  ))}
                  {categories.length === 0 && <option>General</option>}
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
                  Submit to Pending Queue
                </button>
              </form>
            </motion.div>

            {/* Pending Articles List */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <FiActivity className="text-orange-500" /> Pending Approval ({pendingArticles.length})
              </h2>
              <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                {pendingArticles.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No pending articles to review.</p>
                ) : (
                  pendingArticles.map((article) => (
                    <div key={article._id || article.id} className="flex justify-between items-center p-4 border border-orange-100 dark:border-slate-700 rounded-xl hover:bg-orange-50 dark:hover:bg-slate-700/50 transition">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{article.title}</h3>
                        <p className="text-sm text-gray-500">{article.category} • Source: {article.source}</p>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => setSelectedArticle(article)}
                          className="p-2 text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg transition"
                          title="Read Article"
                        >
                          <FiEye />
                        </button>
                        <button 
                          onClick={() => handleApproveArticle(article._id || article.id)}
                          className="p-2 text-green-500 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-lg transition"
                          title="Approve & Publish"
                        >
                          <FiCheck />
                        </button>
                        <button 
                          onClick={() => handleRejectArticle(article._id || article.id)}
                          className="p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition"
                          title="Reject"
                        >
                          <FiX />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
            
            {/* Published Articles List */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <FiCheck className="text-green-500" /> Published Articles ({publishedArticles.length})
              </h2>
              <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                {publishedArticles.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">No published articles yet.</p>
                ) : (
                  publishedArticles.map((article) => (
                    <div key={article._id || article.id} className="flex justify-between items-center p-4 border border-gray-100 dark:border-slate-700 rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700/50 transition">
                      <div>
                        <h3 className="font-semibold text-gray-900 dark:text-white">{article.title}</h3>
                        <p className="text-sm text-gray-500">{article.category} • Source: {article.source}</p>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleRejectArticle(article._id || article.id)}
                          className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition"
                          title="Remove from Published"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>

            {/* Categories Management */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <FiGrid className="text-blue-500" /> Manage Categories
              </h2>
              
              <form onSubmit={handleCreateCategory} className="flex gap-3 mb-6">
                <input
                  type="text"
                  placeholder="New Category Name"
                  required
                  value={newCategory.name}
                  onChange={e => setNewCategory({...newCategory, name: e.target.value})}
                  className="flex-1 px-4 py-2 rounded-xl border border-gray-200 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <button type="submit" className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition">
                  Add Category
                </button>
              </form>

              <div className="flex flex-wrap gap-2">
                {categories.length === 0 ? (
                  <p className="text-gray-500 text-sm">No categories found.</p>
                ) : (
                  categories.map((cat, idx) => (
                    <span key={idx} className="px-3 py-1 bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm border border-gray-200 dark:border-slate-600 flex items-center gap-2">
                      {cat.name}
                    </span>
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

      {/* Article Review Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-6 border-b border-gray-100 dark:border-slate-700 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <FiFileText className="text-blue-500" /> Review Article
              </h2>
              <button onClick={() => { setSelectedArticle(null); setVerificationResult(null); }} className="p-2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition">
                <FiX className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 leading-tight">{selectedArticle.title}</h3>
              <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 mb-8 border-b border-gray-100 dark:border-slate-700 pb-6">
                <span className="px-3 py-1 bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 rounded-full font-medium">
                  {selectedArticle.category}
                </span>
                <span>By <span className="font-medium text-gray-700 dark:text-gray-300">{selectedArticle.author}</span></span>
                <span>•</span>
                <span>Source: <span className="font-medium text-gray-700 dark:text-gray-300">{selectedArticle.source}</span></span>
              </div>
              
              {verificationResult && (
                <div className="mb-6 p-4 bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800 rounded-xl">
                  <h4 className="font-bold text-indigo-800 dark:text-indigo-300 mb-2 flex items-center gap-2">
                    ✨ Gemini Authenticity Report
                  </h4>
                  <p className="text-indigo-700 dark:text-indigo-200 text-sm leading-relaxed whitespace-pre-wrap">
                    {verificationResult}
                  </p>
                </div>
              )}

              <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                {selectedArticle.content}
              </div>
            </div>
            
            {selectedArticle.status === 'pending' && (
              <div className="p-6 border-t border-gray-100 dark:border-slate-700 flex flex-wrap justify-between items-center gap-4 bg-gray-50 dark:bg-slate-800/50">
                <button 
                  onClick={() => handleVerifyArticle(selectedArticle._id || selectedArticle.id)}
                  disabled={verifying}
                  className="px-5 py-2.5 bg-indigo-100 text-indigo-700 hover:bg-indigo-200 dark:bg-indigo-900/50 dark:text-indigo-300 rounded-xl transition font-medium flex items-center gap-2 disabled:opacity-50"
                >
                  {verifying ? 'Analyzing...' : '✨ Verify Authenticity with AI'}
                </button>

                <div className="flex gap-4">
                  <button 
                    onClick={() => handleRejectArticle(selectedArticle._id || selectedArticle.id)} 
                    className="px-6 py-2.5 bg-white dark:bg-slate-700 border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 rounded-xl hover:bg-red-50 dark:hover:bg-slate-600 transition font-medium"
                  >
                    Reject & Delete
                  </button>
                  <button 
                    onClick={() => handleApproveArticle(selectedArticle._id || selectedArticle.id)} 
                    className="px-8 py-2.5 bg-green-500 text-white rounded-xl hover:bg-green-600 shadow-md shadow-green-500/20 transition font-medium flex items-center gap-2"
                  >
                    <FiCheck /> Approve & Publish
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}

    </div>
  );
}
