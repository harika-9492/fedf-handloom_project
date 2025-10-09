import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock user database
  const users = [
    { id: 1, email: 'buyer@example.com', password: 'password', role: 'buyer', name: 'John Buyer' },
    { id: 2, email: 'artisan@example.com', password: 'password', role: 'artisan', name: 'Sarah Artisan' },
    { id: 3, email: 'marketing@example.com', password: 'password', role: 'marketing', name: 'Mike Marketing' },
    { id: 4, email: 'admin@example.com', password: 'admin123', role: 'admin', name: 'Admin User' }
  ];

  // Check if user is logged in on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('handloomhub_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const foundUser = users.find(u => u.email === email && u.password === password);
        
        if (foundUser) {
          const userData = { ...foundUser };
          delete userData.password; // Don't store password
          setUser(userData);
          localStorage.setItem('handloomhub_user', JSON.stringify(userData));
          resolve(userData);
        } else {
          reject(new Error('Invalid email or password'));
        }
        
        setLoading(false);
      }, 1000);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('handloomhub_user');
  };

  const value = {
    user,
    login,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;