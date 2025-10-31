import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useAdmin } from '../context/AdminContext'
import AnalyticsDashboard from '../components/admin/AnalyticsDashboard'
import UserManagement from '../components/admin/UserManagement'
import OrderManagement from '../components/admin/OrderManagement'
import ProductManagement from '../components/admin/ProductManagement'
import CouponManager from '../components/admin/CouponManager'
import SellerVerification from '../components/admin/SellerVerification'
import FraudMonitor from '../components/admin/FraudMonitor'

const AdminDashboard = () => {
  const { t, i18n } = useTranslation()
  const { currentUser, logout } = useAuth()
  const { getAnalytics, users, orders } = useAdmin()
  const [activeTab, setActiveTab] = useState('analytics')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const isRTL = i18n.language === 'ar'

  const analytics = getAnalytics()

  const handleLogout = async () => {
    await logout()
  }

  const menuItems = [
    { id: 'analytics', label: t('admin.analytics') || 'Analytics', icon: '📊' },
    { id: 'users', label: t('admin.users') || 'Users', icon: '👥' },
    { id: 'orders', label: t('admin.orders') || 'Orders', icon: '📦' },
    { id: 'products', label: t('admin.products') || 'Products', icon: '🎮' },
    { id: 'coupons', label: t('admin.coupons') || 'Coupons', icon: '🎟️' },
    { id: 'sellers', label: t('admin.sellers') || 'Sellers', icon: '🏪' },
    { id: 'fraud', label: t('admin.fraudMonitor') || 'Fraud Monitor', icon: '🚨' },
  ]

  return (
    <div className="min-h-screen bg-highlight">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-to-r from-secondary via-neutral-800 to-secondary text-highlight py-8 md:py-12"
      >
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            {t('admin.adminDashboard') || 'Admin Dashboard'}
          </h1>
          <p className="text-gray-400 text-lg">
            {t('admin.manageAll') || 'Manage all platform operations, users, and content'}
          </p>
        </div>
      </motion.section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            {/* Mobile Toggle Button */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden w-full mb-4 bg-primary text-highlight px-4 py-2 rounded-lg font-bold hover:bg-opacity-90 transition"
            >
              {sidebarOpen ? '✕ Close Menu' : '☰ Open Menu'}
            </button>

            {/* Sidebar Menu */}
            {sidebarOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-lg shadow-md p-6 space-y-2"
              >
                {/* Quick Stats */}
                <div className="pb-4 border-b border-gray-200 mb-4 space-y-2">
                  <div className="bg-blue-50 p-2 rounded">
                    <p className="text-xs text-gray-600">{t('admin.totalUsers') || 'Total Users'}</p>
                    <p className="text-lg font-bold text-primary">{analytics.totalUsers}</p>
                  </div>
                  <div className="bg-green-50 p-2 rounded">
                    <p className="text-xs text-gray-600">{t('admin.todaysRevenue') || 'Today Revenue'}</p>
                    <p className="text-lg font-bold text-green-600">{analytics.revenueToday} DZD</p>
                  </div>
                  <div className="bg-purple-50 p-2 rounded">
                    <p className="text-xs text-gray-600">{t('admin.fraudFlags') || 'Fraud Flags'}</p>
                    <p className="text-lg font-bold text-red-600">{analytics.fraudFlags}</p>
                  </div>
                </div>

                {/* Menu Items */}
                {menuItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => {
                      setActiveTab(item.id)
                      if (window.innerWidth < 1024) setSidebarOpen(false)
                    }}
                    className={`w-full text-left px-4 py-3 rounded-lg transition flex items-center gap-3 ${
                      activeTab === item.id
                        ? 'bg-primary text-highlight font-bold'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <span className="text-xl">{item.icon}</span>
                    <span>{item.label}</span>
                  </motion.button>
                ))}

                {/* Logout Button */}
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  onClick={handleLogout}
                  className="w-full mt-6 bg-error text-highlight px-4 py-2 rounded-lg font-bold hover:bg-opacity-90 transition"
                >
                  {t('admin.logout') || 'Logout'}
                </motion.button>
              </motion.div>
            )}
          </motion.div>

          {/* Content Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-4"
          >
            {activeTab === 'analytics' && <AnalyticsDashboard />}
            {activeTab === 'users' && <UserManagement />}
            {activeTab === 'orders' && <OrderManagement />}
            {activeTab === 'products' && <ProductManagement />}
            {activeTab === 'coupons' && <CouponManager />}
            {activeTab === 'sellers' && <SellerVerification />}
            {activeTab === 'fraud' && <FraudMonitor />}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
