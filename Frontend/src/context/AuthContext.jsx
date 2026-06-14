import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);
  const [isAuthenticated, setIsAuthenticated] = useState(!!token);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      setIsAuthenticated(true);
      // Setup Axios interceptor
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setIsAuthenticated(false);
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [token, user]);

  const login = async (email, password) => {
    try {
      let response = await axios.post(`${API_URL}/login`, { email, password });
      
      // Auto-register admin if they try to login but the account doesn't exist yet
      if (email === 'krishna@gmail.com' && password === 'krishna06' && response.data.message !== 'Login Successful') {
        await axios.post(`${API_URL}/register`, { username: 'Krishna Admin', email, password, role: 'ADMIN' });
        response = await axios.post(`${API_URL}/login`, { email, password });
      }

      if (response.data.message === 'Login Successful' && response.data.token) {
        setToken(response.data.token);
        
        // Strictly enforce that ONLY krishna@gmail.com is the Admin
        let role = (email === 'krishna@gmail.com') ? 'ADMIN' : 'USER';

        // We simulate a user object for now since the backend doesn't return full user details on login
        setUser({ email, role }); 
        return { success: true, role };
      } else {
        return { success: false, message: response.data.message || 'Login failed' };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, message: 'An error occurred during login' };
    }
  };

  const register = async (username, email, password, role = 'USER') => {
    try {
      const response = await axios.post(`${API_URL}/register`, { username, email, password, role });
      
      if (response.data.message === 'Email already exists') {
        return { success: false, message: 'Email already exists' };
      } else if (response.data.id) { // Successful registration returns the created user
        return { success: true };
      }
      
      return { success: false, message: 'Registration failed' };
    } catch (error) {
      console.error('Registration error:', error);
      return { success: false, message: 'An error occurred during registration' };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ token, user, isAuthenticated, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};
