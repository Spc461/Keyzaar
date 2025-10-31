import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useSeller } from '../context/SellerContext'
import SellerAnalytics from '../components/seller/SellerAnalytics'
import ProductManager from '../components/seller/ProductManager'
import InventoryManager from '../components/seller/InventoryManager'
import SellerProfile from '../components/seller/SellerProfile'

const SellerDashboard = () => {
  const { t, i18n } = useTranslation()
  const { currentUser, logout } = useAuth()
  const { getProductStats } = useSeller()
  const [activeTab, setActiveTab] = useState('analytics')
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const isRTL = i18n.language === 'ar'

  const stats = getProductStats()

  const handleLogout = async () => {
    await logout()
  }

  const menuItems = [
    { id: 'analytics', label: t('seller.analytics') || 'Analytics', icon: '📊' },
    { id: 'products', label: t('seller.myProducts') || 'My Products', icon: '🎮' },
    { id: 'inventory', label: t('seller.inventory') || 'Inventory', icon: '📦' },
    { id: 'profile', label: t('seller.sellerProfile') || 'Store Profile', icon: '🏪' },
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
            {t('seller.sellerDashboard') || 'Seller Dashboard'}
          </h1>
          <p className="text-gray-400 text-lg">
            {t('seller.manageProducts') || 'Manage your products, inventory, and sales'}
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
                {/* Store Info */}
                <div className="pb-4 border-b border-gray-200 mb-4">
                  <p className="text-sm text-gray-500">{t('seller.storeName') || 'Store'}</p>
                  <p className="font-bold text-gray-800">🏪 My Gaming Store</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {stats.totalProducts} {t('seller.products') || 'Products'}
                  </p>
                </div>

                {/* Stats Cards */}
                <div className="space-y-2 pb-4 border-b border-gray-200 mb-4">
                  <div className="bg-blue-50 p-2 rounded">
                    <p className="text-xs text-gray-600">{t('seller.totalProducts') || 'Total Products'}</p>
                    <p className="text-xl font-bold text-primary">{stats.totalProducts}</p>
                  </div>
                  <div className="bg-green-50 p-2 rounded">
                    <p className="text-xs text-gray-600">{t('seller.totalKeys') || 'Available Keys'}</p>
                    <p className="text-xl font-bold text-green-600">{stats.totalKeys}</p>
                  </div>
                  <div className="bg-orange-50 p-2 rounded">
                    <p className="text-xs text-gray-600">{t('seller.lowStock') || 'Low Stock'}</p>
                    <p className="text-xl font-bold text-orange-600">{stats.lowStockCount}</p>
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
                  transition={{ delay: 0.3 }}
                  onClick={handleLogout}
                  className="w-full mt-6 bg-error text-highlight px-4 py-2 rounded-lg font-bold hover:bg-opacity-90 transition"
                >
                  {t('seller.logout') || 'Logout'}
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
            {activeTab === 'analytics' && <SellerAnalytics />}
            {activeTab === 'products' && <ProductManager />}
            {activeTab === 'inventory' && <InventoryManager />}
            {activeTab === 'profile' && <SellerProfile />}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default SellerDashboard
