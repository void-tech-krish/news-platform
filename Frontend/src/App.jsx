import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { BookmarkProvider } from './context/BookmarkContext';
import { AuthProvider } from './context/AuthContext';
import { CategoryProvider } from './context/CategoryContext';

import MainLayout from './layouts/MainLayout';
// We'll create these pages next
import Home from './pages/Home';
import CategoryNews from './pages/CategoryNews';
import NewsDetails from './pages/NewsDetails';
import Bookmarks from './pages/Bookmarks';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import Preferences from './pages/Preferences';
import Search from './pages/Search';
import Archive from './pages/Archive';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <ThemeProvider>
      <CategoryProvider>
        <BookmarkProvider>
          <AuthProvider>
            <Router>
              <Routes>
              <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="category/:category" element={<ProtectedRoute><CategoryNews /></ProtectedRoute>} />
                <Route path="news/:id" element={<ProtectedRoute><NewsDetails /></ProtectedRoute>} />
                <Route path="bookmarks" element={<ProtectedRoute><Bookmarks /></ProtectedRoute>} />
                <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                <Route path="preferences" element={<ProtectedRoute><Preferences /></ProtectedRoute>} />
                <Route path="search" element={<Search />} />
                <Route path="archive" element={<Archive />} />
                <Route path="login" element={<Login />} />
                <Route path="register" element={<Register />} />
                <Route 
                  path="admin" 
                  element={
                    <ProtectedRoute requireAdmin={true}>
                      <AdminDashboard />
                    </ProtectedRoute>
                  } 
                />
                <Route path="*" element={<NotFound />} />
              </Route>
              </Routes>
            </Router>
          </AuthProvider>
        </BookmarkProvider>
      </CategoryProvider>
    </ThemeProvider>
  );
}

export default App;
