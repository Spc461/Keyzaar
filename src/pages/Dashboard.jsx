import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import OrderHistory from '../components/dashboard/OrderHistory'
import ActiveKeys from '../components/dashboard/ActiveKeys'
import WishlistView from '../components/dashboard/WishlistView'
import UserSettings from '../components/dashboard/UserSettings'
import SupportTickets from '../components/dashboard/SupportTickets'

const Dashboard = () => {
  const { t, i18n } = useTranslation()
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('orders')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const isRTL = i18n.language === 'ar'

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  const menuItems = [
    { id: 'orders', label: t('dashboard.orders') || 'Orders', icon: '📦' },
    { id: 'keys', label: t('dashboard.activeKeys') || 'Active Keys', icon: '🔑' },
    { id: 'wishlist', label: t('dashboard.wishlist') || 'Wishlist', icon: '❤️' },
    { id: 'settings', label: t('dashboard.settings') || 'Settings', icon: '⚙️' },
    { id: 'support', label: t('dashboard.support') || 'Support', icon: '💬' },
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
            {t('dashboard.title') || 'My Dashboard'}
          </h1>
          <p className="text-gray-400 text-lg">
            {t('dashboard.subtitle') || 'Manage your orders, keys, and account settings'}
          </p>
        </div>
      </motion.section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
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
                {/* User Info */}
                <div className="pb-4 border-b border-gray-200 mb-4">
                  <p className="text-sm text-gray-500">{t('dashboard.welcomeBack') || 'Welcome back,'}</p>
                  <p className="font-bold text-gray-800">{currentUser?.displayName || 'User'}</p>
                  <p className="text-xs text-gray-400">{currentUser?.email}</p>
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
                  transition={{ delay: 0.3 }}
                  onClick={handleLogout}
                  className="w-full mt-6 bg-error text-highlight px-4 py-2 rounded-lg font-bold hover:bg-opacity-90 transition"
                >
                  {t('dashboard.logout') || 'Logout'}
                </motion.button>
              </motion.div>
            )}
          </motion.div>

          {/* Content Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-3"
          >
            {activeTab === 'orders' && <OrderHistory />}
            {activeTab === 'keys' && <ActiveKeys />}
            {activeTab === 'wishlist' && <WishlistView />}
            {activeTab === 'settings' && <UserSettings />}
            {activeTab === 'support' && <SupportTickets />}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
