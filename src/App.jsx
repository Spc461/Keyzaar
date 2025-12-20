import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';

// Pages
import Home from './pages/Home';
import Product from './pages/Product';
import Checkout from './pages/Checkout';
import Dashboard from './pages/Dashboard';
import AdminPanel from './pages/AdminPanel';
import GameGrid from './components/GameGrid';

// Styles
import './App.css';

// Protected Route Component
const ProtectedRoute = ({ children, admin = false }) => {
  // For demo purposes, we'll assume user is authenticated
  // In real implementation, check auth state and admin privileges
  const isAuthenticated = true; // Mock authentication
  const isAdmin = admin; // Mock admin check
  
  if (!isAuthenticated) {
    return <div className="min-h-screen bg-secondary-900 flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-soft-white mb-4">Access Denied</h2>
        <p className="text-secondary-400">Please log in to access this page.</p>
      </div>
    </div>;
  }
  
  if (admin && !isAdmin) {
    return <div className="min-h-screen bg-secondary-900 flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-soft-white mb-4">Admin Access Required</h2>
        <p className="text-secondary-400">You need administrator privileges to access this page.</p>
      </div>
    </div>;
  }
  
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App min-h-screen bg-secondary-900">
          {/* Navigation */}
          <Navbar />
          
          {/* Main Content */}
          <main className="flex-1">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/browse" element={<GameGrid />} />
              <Route path="/product/:id" element={<Product />} />
              <Route path="/checkout" element={<Checkout />} />
              
              {/* Protected Routes */}
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute admin={true}>
                    <AdminPanel />
                  </ProtectedRoute>
                } 
              />
              
              {/* Auth Routes (to be created) */}
              <Route path="/login" element={<div className="min-h-screen bg-secondary-900 flex items-center justify-center"><div className="text-center"><h2 className="text-2xl font-semibold text-soft-white mb-4">Login Page</h2><p className="text-secondary-400">Coming Soon...</p></div></div>} />
              <Route path="/register" element={<div className="min-h-screen bg-secondary-900 flex items-center justify-center"><div className="text-center"><h2 className="text-2xl font-semibold text-soft-white mb-4">Register Page</h2><p className="text-secondary-400">Coming Soon...</p></div></div>} />
              
              {/* Additional Routes */}
              <Route path="/cart" element={<div className="min-h-screen bg-secondary-900 flex items-center justify-center"><div className="text-center"><h2 className="text-2xl font-semibold text-soft-white mb-4">Shopping Cart</h2><p className="text-secondary-400">Coming Soon...</p></div></div>} />
              <Route path="/deals" element={<div className="min-h-screen bg-secondary-900 flex items-center justify-center"><div className="text-center"><h2 className="text-2xl font-semibold text-soft-white mb-4">Deals & Offers</h2><p className="text-secondary-400">Coming Soon...</p></div></div>} />
              
              {/* 404 Route */}
              <Route path="*" element={
                <div className="min-h-screen bg-secondary-900 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🎮</div>
                    <h1 className="text-4xl font-heading font-bold text-soft-white mb-4">404 - Page Not Found</h1>
                    <p className="text-secondary-400 mb-8">The page you're looking for doesn't exist.</p>
                    <a href="/" className="glow-button">Go Home</a>
                  </div>
                </div>
              } />
            </Routes>
          </main>
          
          {/* Footer */}
          <Footer />
          
          {/* Chatbot */}
          <Chatbot />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;