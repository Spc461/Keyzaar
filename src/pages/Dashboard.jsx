import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';

const Dashboard = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data
  const [orders] = useState([
    {
      id: 'ORD-2024-001',
      game: 'Cyberpunk 2077',
      price: 29.99,
      status: 'completed',
      date: '2024-12-15',
      key: 'XXXXX-XXXXX-XXXXX-XXXXX-XXXXX'
    },
    {
      id: 'ORD-2024-002',
      game: 'The Witcher 3: Wild Hunt',
      price: 39.99,
      status: 'completed',
      date: '2024-12-10',
      key: 'YYYYY-YYYYY-YYYYY-YYYYY-YYYYY'
    },
    {
      id: 'ORD-2024-003',
      game: 'FIFA 24',
      price: 39.99,
      status: 'processing',
      date: '2024-12-20',
      key: null
    }
  ]);

  const [wishlist] = useState([
    {
      id: 1,
      title: 'Red Dead Redemption 2',
      price: 47.99,
      image: '/api/placeholder/100/100',
      discount: 20
    },
    {
      id: 2,
      title: 'God of War',
      price: 19.99,
      image: '/api/placeholder/100/100',
      discount: 60
    }
  ]);

  const [activeKeys] = useState([
    {
      id: 1,
      game: 'Cyberpunk 2077',
      platform: 'Steam',
      key: 'XXXXX-XXXXX-XXXXX-XXXXX-XXXXX',
      status: 'available',
      date: '2024-12-15'
    },
    {
      id: 2,
      game: 'The Witcher 3: Wild Hunt',
      platform: 'Epic Games',
      key: 'YYYYY-YYYYY-YYYYY-YYYYY-YYYYY',
      status: 'redeemed',
      date: '2024-12-10'
    }
  ]);

  const tabs = [
    { id: 'overview', name: 'Overview', icon: '📊' },
    { id: 'orders', name: 'Order History', icon: '📦' },
    { id: 'keys', name: 'Active Keys', icon: '🔑' },
    { id: 'wishlist', name: 'Wishlist', icon: '❤️' },
    { id: 'settings', name: 'Account Settings', icon: '⚙️' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-400';
      case 'processing': return 'text-yellow-400';
      case 'cancelled': return 'text-red-400';
      case 'available': return 'text-green-400';
      case 'redeemed': return 'text-blue-400';
      default: return 'text-secondary-400';
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Welcome Card */}
      <div className="glass-card p-6 bg-keyzaar-gradient">
        <h2 className="text-2xl font-bold text-white mb-2">
          Welcome back, {currentUser?.email?.split('@')[0]}!
        </h2>
        <p className="text-white/90">
          Manage your games, track orders, and discover new adventures.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="glass-card p-6 text-center">
          <div className="text-3xl font-bold text-accent mb-2">{orders.length}</div>
          <div className="text-secondary-400">Total Orders</div>
        </div>
        <div className="glass-card p-6 text-center">
          <div className="text-3xl font-bold text-accent mb-2">{activeKeys.filter(k => k.status === 'available').length}</div>
          <div className="text-secondary-400">Available Keys</div>
        </div>
        <div className="glass-card p-6 text-center">
          <div className="text-3xl font-bold text-accent mb-2">{wishlist.length}</div>
          <div className="text-secondary-400">Wishlist Items</div>
        </div>
        <div className="glass-card p-6 text-center">
          <div className="text-3xl font-bold text-accent mb-2">${orders.reduce((sum, order) => sum + order.price, 0).toFixed(2)}</div>
          <div className="text-secondary-400">Total Spent</div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass-card p-6">
        <h3 className="text-xl font-semibold text-soft-white mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {orders.slice(0, 3).map((order) => (
            <div key={order.id} className="flex items-center justify-between p-4 bg-secondary-800/50 rounded-lg">
              <div>
                <div className="text-soft-white font-medium">{order.game}</div>
                <div className="text-secondary-400 text-sm">{order.id} • {order.date}</div>
              </div>
              <div className="text-right">
                <div className="text-accent font-semibold">${order.price}</div>
                <div className={`text-sm ${getStatusColor(order.status)}`}>{order.status}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderOrders = () => (
    <div className="glass-card p-6">
      <h3 className="text-xl font-semibold text-soft-white mb-6">Order History</h3>
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="border border-secondary-700 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-soft-white font-medium">{order.game}</h4>
                <p className="text-secondary-400 text-sm">{order.id} • {order.date}</p>
              </div>
              <div className="text-right">
                <div className="text-accent font-semibold">${order.price}</div>
                <div className={`text-sm ${getStatusColor(order.status)} capitalize`}>{order.status}</div>
              </div>
            </div>
            {order.key && (
              <div className="bg-secondary-800/50 p-3 rounded">
                <div className="text-sm text-secondary-400 mb-1">Game Key:</div>
                <div className="text-soft-white font-mono text-sm">{order.key}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderActiveKeys = () => (
    <div className="glass-card p-6">
      <h3 className="text-xl font-semibold text-soft-white mb-6">Active Keys</h3>
      <div className="space-y-4">
        {activeKeys.map((keyItem) => (
          <div key={keyItem.id} className="border border-secondary-700 rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-soft-white font-medium">{keyItem.game}</h4>
                <p className="text-secondary-400 text-sm">{keyItem.platform} • {keyItem.date}</p>
              </div>
              <div className={`text-sm ${getStatusColor(keyItem.status)} capitalize`}>
                {keyItem.status}
              </div>
            </div>
            <div className="bg-secondary-800/50 p-3 rounded">
              <div className="text-sm text-secondary-400 mb-1">Activation Key:</div>
              <div className="text-soft-white font-mono text-sm flex items-center justify-between">
                <span>{keyItem.key}</span>
                <Button size="sm" variant="outline" onClick={() => navigator.clipboard.writeText(keyItem.key)}>
                  Copy
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderWishlist = () => (
    <div className="glass-card p-6">
      <h3 className="text-xl font-semibold text-soft-white mb-6">Wishlist</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {wishlist.map((item) => (
          <div key={item.id} className="border border-secondary-700 rounded-lg p-4">
            <img src={item.image} alt={item.title} className="w-full aspect-video object-cover rounded-lg mb-4" />
            <h4 className="text-soft-white font-medium mb-2">{item.title}</h4>
            <div className="flex items-center justify-between">
              <div>
                <span className="text-accent font-semibold">${item.price}</span>
                {item.discount > 0 && (
                  <span className="text-secondary-400 text-sm line-through ml-2">
                    ${(item.price / (1 - item.discount / 100)).toFixed(2)}
                  </span>
                )}
              </div>
              <Button size="sm" variant="accent">
                Add to Cart
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="glass-card p-6">
      <h3 className="text-xl font-semibold text-soft-white mb-6">Account Settings</h3>
      <div className="space-y-6">
        {/* Profile Information */}
        <div>
          <h4 className="text-lg font-medium text-soft-white mb-4">Profile Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-soft-white mb-2">Email</label>
              <input
                type="email"
                value={currentUser?.email || ''}
                className="search-input w-full"
                disabled
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-soft-white mb-2">Display Name</label>
              <input
                type="text"
                placeholder="Your display name"
                className="search-input w-full"
              />
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div>
          <h4 className="text-lg font-medium text-soft-white mb-4">Preferences</h4>
          <div className="space-y-4">
            <label className="flex items-center">
              <input type="checkbox" className="mr-3 text-accent focus:ring-accent" defaultChecked />
              <span className="text-secondary-300">Email notifications for new deals</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="mr-3 text-accent focus:ring-accent" defaultChecked />
              <span className="text-secondary-300">Order status updates</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="mr-3 text-accent focus:ring-accent" />
              <span className="text-secondary-300">Marketing emails</span>
            </label>
          </div>
        </div>

        {/* Security */}
        <div>
          <h4 className="text-lg font-medium text-soft-white mb-4">Security</h4>
          <Button variant="outline">
            Change Password
          </Button>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return renderOverview();
      case 'orders': return renderOrders();
      case 'keys': return renderActiveKeys();
      case 'wishlist': return renderWishlist();
      case 'settings': return renderSettings();
      default: return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-secondary-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-heading font-bold text-soft-white mb-2">Dashboard</h1>
          <p className="text-secondary-400">Manage your account and gaming library</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="glass-card p-6">
              <nav className="space-y-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-accent text-secondary-900'
                        : 'text-secondary-300 hover:bg-secondary-700 hover:text-soft-white'
                    }`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    <span className="font-medium">{tab.name}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {renderContent()}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;