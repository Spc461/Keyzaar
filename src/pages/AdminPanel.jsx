import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';

const AdminPanel = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock data for admin dashboard
  const [stats] = useState({
    totalUsers: 15420,
    totalOrders: 34567,
    totalRevenue: 1245678.99,
    totalGames: 15847,
    activeUsers: 2340,
    pendingOrders: 23
  });

  const [recentOrders] = useState([
    {
      id: 'ORD-2024-001',
      customer: 'user@example.com',
      game: 'Cyberpunk 2077',
      amount: 29.99,
      status: 'completed',
      date: '2024-12-20'
    },
    {
      id: 'ORD-2024-002',
      customer: 'gamer@email.com',
      game: 'The Witcher 3',
      amount: 39.99,
      status: 'pending',
      date: '2024-12-20'
    },
    {
      id: 'ORD-2024-003',
      customer: 'player@test.com',
      game: 'FIFA 24',
      amount: 39.99,
      status: 'processing',
      date: '2024-12-19'
    }
  ]);

  const [topGames] = useState([
    { name: 'Cyberpunk 2077', sales: 1247, revenue: 37401.53 },
    { name: 'The Witcher 3', sales: 1089, revenue: 21779.11 },
    { name: 'FIFA 24', sales: 892, revenue: 35667.08 },
    { name: 'Red Dead Redemption 2', sales: 743, revenue: 35646.17 },
    { name: 'Minecraft', sales: 634, revenue: 17088.30 }
  ]);

  const tabs = [
    { id: 'overview', name: 'Overview', icon: '📊' },
    { id: 'orders', name: 'Orders', icon: '📦' },
    { id: 'users', name: 'Users', icon: '👥' },
    { id: 'products', name: 'Products', icon: '🎮' },
    { id: 'analytics', name: 'Analytics', icon: '📈' },
    { id: 'settings', name: 'Settings', icon: '⚙️' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-400';
      case 'pending': return 'text-yellow-400';
      case 'processing': return 'text-blue-400';
      case 'cancelled': return 'text-red-400';
      default: return 'text-secondary-400';
    }
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="glass-card p-6 bg-keyzaar-gradient">
        <h2 className="text-2xl font-bold text-white mb-2">
          Admin Dashboard
        </h2>
        <p className="text-white/90">
          Monitor your platform's performance and manage operations.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="glass-card p-6 text-center">
          <div className="text-3xl font-bold text-accent mb-2">{stats.totalUsers.toLocaleString()}</div>
          <div className="text-secondary-400">Total Users</div>
          <div className="text-green-400 text-sm mt-1">+12.5% from last month</div>
        </div>
        <div className="glass-card p-6 text-center">
          <div className="text-3xl font-bold text-accent mb-2">{stats.totalOrders.toLocaleString()}</div>
          <div className="text-secondary-400">Total Orders</div>
          <div className="text-green-400 text-sm mt-1">+8.3% from last month</div>
        </div>
        <div className="glass-card p-6 text-center">
          <div className="text-3xl font-bold text-accent mb-2">${stats.totalRevenue.toLocaleString()}</div>
          <div className="text-secondary-400">Total Revenue</div>
          <div className="text-green-400 text-sm mt-1">+15.7% from last month</div>
        </div>
        <div className="glass-card p-6 text-center">
          <div className="text-3xl font-bold text-accent mb-2">{stats.totalGames.toLocaleString()}</div>
          <div className="text-secondary-400">Games Available</div>
          <div className="text-green-400 text-sm mt-1">+47 this week</div>
        </div>
        <div className="glass-card p-6 text-center">
          <div className="text-3xl font-bold text-accent mb-2">{stats.activeUsers.toLocaleString()}</div>
          <div className="text-secondary-400">Active Users</div>
          <div className="text-green-400 text-sm mt-1">+5.2% from last week</div>
        </div>
        <div className="glass-card p-6 text-center">
          <div className="text-3xl font-bold text-accent mb-2">{stats.pendingOrders}</div>
          <div className="text-secondary-400">Pending Orders</div>
          <div className="text-red-400 text-sm mt-1">-3 from yesterday</div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-xl font-semibold text-soft-white mb-4">Recent Orders</h3>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 bg-secondary-800/50 rounded-lg">
                <div>
                  <div className="text-soft-white font-medium">{order.game}</div>
                  <div className="text-secondary-400 text-sm">{order.customer}</div>
                </div>
                <div className="text-right">
                  <div className="text-accent font-semibold">${order.amount}</div>
                  <div className={`text-sm ${getStatusColor(order.status)}`}>{order.status}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="text-xl font-semibold text-soft-white mb-4">Top Selling Games</h3>
          <div className="space-y-4">
            {topGames.map((game, index) => (
              <div key={game.name} className="flex items-center justify-between p-3 bg-secondary-800/50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-accent text-secondary-900 rounded-full flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <div className="text-soft-white font-medium">{game.name}</div>
                    <div className="text-secondary-400 text-sm">{game.sales} sales</div>
                  </div>
                </div>
                <div className="text-accent font-semibold">
                  ${game.revenue.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderOrders = () => (
    <div className="glass-card p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-soft-white">Order Management</h3>
        <Button>Export Orders</Button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-secondary-700">
              <th className="text-left py-3 px-4 text-soft-white font-medium">Order ID</th>
              <th className="text-left py-3 px-4 text-soft-white font-medium">Customer</th>
              <th className="text-left py-3 px-4 text-soft-white font-medium">Game</th>
              <th className="text-left py-3 px-4 text-soft-white font-medium">Amount</th>
              <th className="text-left py-3 px-4 text-soft-white font-medium">Status</th>
              <th className="text-left py-3 px-4 text-soft-white font-medium">Date</th>
              <th className="text-left py-3 px-4 text-soft-white font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order) => (
              <tr key={order.id} className="border-b border-secondary-700/50">
                <td className="py-3 px-4 text-soft-white font-mono text-sm">{order.id}</td>
                <td className="py-3 px-4 text-secondary-300">{order.customer}</td>
                <td className="py-3 px-4 text-soft-white">{order.game}</td>
                <td className="py-3 px-4 text-accent font-semibold">${order.amount}</td>
                <td className="py-3 px-4">
                  <span className={`${getStatusColor(order.status)} capitalize`}>{order.status}</span>
                </td>
                <td className="py-3 px-4 text-secondary-400">{order.date}</td>
                <td className="py-3 px-4">
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">View</Button>
                    <Button size="sm" variant="ghost">Edit</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="glass-card p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-soft-white">User Management</h3>
        <div className="flex space-x-2">
          <Button variant="outline">Export Users</Button>
          <Button>Add User</Button>
        </div>
      </div>
      
      <div className="text-center py-16">
        <div className="text-6xl mb-4">👥</div>
        <h4 className="text-xl font-semibold text-soft-white mb-2">User Management</h4>
        <p className="text-secondary-400 mb-6">
          View and manage user accounts, permissions, and activity.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
          <div className="bg-secondary-800/50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-accent mb-1">15,420</div>
            <div className="text-secondary-400">Total Users</div>
          </div>
          <div className="bg-secondary-800/50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-accent mb-1">2,340</div>
            <div className="text-secondary-400">Active This Month</div>
          </div>
          <div className="bg-secondary-800/50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-accent mb-1">127</div>
            <div className="text-secondary-400">New This Week</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="glass-card p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-soft-white">Product Management</h3>
        <Button>Add Product</Button>
      </div>
      
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🎮</div>
        <h4 className="text-xl font-semibold text-soft-white mb-2">Product Catalog</h4>
        <p className="text-secondary-400 mb-6">
          Manage game inventory, pricing, and availability.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
          <div className="bg-secondary-800/50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-accent mb-1">15,847</div>
            <div className="text-secondary-400">Total Games</div>
          </div>
          <div className="bg-secondary-800/50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-accent mb-1">234</div>
            <div className="text-secondary-400">New This Month</div>
          </div>
          <div className="bg-secondary-800/50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-accent mb-1">12</div>
            <div className="text-secondary-400">Out of Stock</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAnalytics = () => (
    <div className="glass-card p-6">
      <h3 className="text-xl font-semibold text-soft-white mb-6">Analytics & Reports</h3>
      
      <div className="text-center py-16">
        <div className="text-6xl mb-4">📈</div>
        <h4 className="text-xl font-semibold text-soft-white mb-2">Advanced Analytics</h4>
        <p className="text-secondary-400 mb-6">
          Detailed insights into sales, user behavior, and platform performance.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          <div className="bg-secondary-800/50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-accent mb-1">$124.5K</div>
            <div className="text-secondary-400">Monthly Revenue</div>
          </div>
          <div className="bg-secondary-800/50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-accent mb-1">4.2%</div>
            <div className="text-secondary-400">Conversion Rate</div>
          </div>
          <div className="bg-secondary-800/50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-accent mb-1">$35.20</div>
            <div className="text-secondary-400">Average Order</div>
          </div>
          <div className="bg-secondary-800/50 p-4 rounded-lg">
            <div className="text-2xl font-bold text-accent mb-1">1,247</div>
            <div className="text-secondary-400">Daily Orders</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="glass-card p-6">
      <h3 className="text-xl font-semibold text-soft-white mb-6">Platform Settings</h3>
      
      <div className="space-y-6">
        <div>
          <h4 className="text-lg font-medium text-soft-white mb-4">General Settings</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-soft-white mb-2">Platform Name</label>
              <input
                type="text"
                defaultValue="Keyzaar"
                className="search-input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-soft-white mb-2">Support Email</label>
              <input
                type="email"
                defaultValue="support@keyzaar.com"
                className="search-input w-full"
              />
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-medium text-soft-white mb-4">Payment Settings</h4>
          <div className="space-y-4">
            <label className="flex items-center">
              <input type="checkbox" className="mr-3 text-accent focus:ring-accent" defaultChecked />
              <span className="text-secondary-300">Enable credit card payments</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="mr-3 text-accent focus:ring-accent" defaultChecked />
              <span className="text-secondary-300">Enable PayPal</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="mr-3 text-accent focus:ring-accent" />
              <span className="text-secondary-300">Enable CCP payments</span>
            </label>
            <label className="flex items-center">
              <input type="checkbox" className="mr-3 text-accent focus:ring-accent" />
              <span className="text-secondary-300">Enable Edahabia payments</span>
            </label>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-medium text-soft-white mb-4">Maintenance</h4>
          <div className="flex space-x-4">
            <Button variant="outline">Clear Cache</Button>
            <Button variant="outline">Rebuild Index</Button>
            <Button variant="danger">Maintenance Mode</Button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview': return renderOverview();
      case 'orders': return renderOrders();
      case 'users': return renderUsers();
      case 'products': return renderProducts();
      case 'analytics': return renderAnalytics();
      case 'settings': return renderSettings();
      default: return renderOverview();
    }
  };

  return (
    <div className="min-h-screen bg-secondary-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-heading font-bold text-soft-white mb-2">Admin Panel</h1>
          <p className="text-secondary-400">Manage your gaming platform</p>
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

export default AdminPanel;