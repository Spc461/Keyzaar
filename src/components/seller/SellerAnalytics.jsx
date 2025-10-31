import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useSeller } from '../../context/SellerContext'

const SellerAnalytics = () => {
  const { t } = useTranslation()
  const { getSalesAnalytics } = useSeller()
  const analytics = getSalesAnalytics()

  const StatCard = ({ label, value, change, icon, color }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-lg shadow p-6 border-l-4 ${color}`}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 text-sm">{label}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
          {change !== undefined && (
            <p className={`text-sm font-semibold mt-1 ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {change > 0 ? '↑' : '↓'} {Math.abs(change).toFixed(1)}%
            </p>
          )}
        </div>
        <span className="text-3xl">{icon}</span>
      </div>
    </motion.div>
  )

  const PlatformChart = () => (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-6">
        {t('seller.topSellingGames') || 'Top Selling Games'}
      </h3>
      <div className="space-y-4">
        {analytics.topProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center justify-between"
          >
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <p className="font-semibold text-gray-700">
                  {index + 1}. Game {product.id.slice(-3)}
                </p>
                <span className="text-sm text-gray-500">{product.sales} sales</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all"
                  style={{ width: `${(product.sales / analytics.topProducts[0].sales) * 100}%` }}
                ></div>
              </div>
              <p className="text-xs text-gray-500 mt-1">{product.revenue.toLocaleString()} DZD</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800">{t('seller.analytics') || 'Analytics'}</h2>
        <p className="text-gray-600 text-sm mt-1">{t('seller.viewYourSales') || 'View your sales and revenue'}</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          label={t('seller.totalRevenue') || 'Total Revenue'}
          value={`${analytics.totalRevenue.toLocaleString()} DZD`}
          icon="💰"
          color="border-primary"
        />
        <StatCard
          label={t('seller.revenueThisMonth') || 'This Month'}
          value={`${analytics.thisMonth.toLocaleString()} DZD`}
          change={analytics.growth}
          icon="📈"
          color="border-green-500"
        />
        <StatCard
          label={t('seller.totalOrders') || 'Total Orders'}
          value={analytics.totalOrders}
          icon="📦"
          color="border-accent"
        />
        <StatCard
          label={t('seller.averageOrderValue') || 'Avg Order Value'}
          value={`${analytics.averageOrderValue.toLocaleString()} DZD`}
          icon="🔢"
          color="border-blue-500"
        />
        <StatCard
          label={t('seller.monthlyComparison') || 'vs Last Month'}
          value={`${analytics.thisMonth - analytics.lastMonth > 0 ? '+' : ''}${(analytics.thisMonth - analytics.lastMonth).toLocaleString()} DZD`}
          change={analytics.growth}
          icon="📊"
          color="border-yellow-500"
        />
        <StatCard
          label={t('seller.lastMonth') || 'Last Month'}
          value={`${analytics.lastMonth.toLocaleString()} DZD`}
          icon="📉"
          color="border-gray-500"
        />
      </div>

      {/* Revenue Trend Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-lg shadow p-6"
      >
        <h3 className="text-lg font-bold text-gray-800 mb-6">{t('seller.revenueTrend') || 'Revenue Trend'}</h3>
        <div className="h-40 flex items-end justify-between gap-2">
          {[
            { month: 'Jan', revenue: 8000 },
            { month: 'Feb', revenue: 9500 },
            { month: 'Mar', revenue: 7200 },
            { month: 'Apr', revenue: 11000 },
            { month: 'May', revenue: 10800 },
            { month: 'Jun', revenue: 12800 },
          ].map((data, index) => (
            <motion.div
              key={data.month}
              initial={{ height: 0 }}
              animate={{ height: `${(data.revenue / 12800) * 100}%` }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="flex-1 bg-gradient-to-t from-primary to-accent rounded-t hover:opacity-80 transition group relative"
            >
              <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-0 right-0 text-center text-xs font-bold text-gray-700 transition">
                {(data.revenue / 1000).toFixed(1)}k
              </div>
            </motion.div>
          ))}
        </div>
        <div className="flex justify-between mt-6 text-xs text-gray-500">
          <span>Jan</span>
          <span>Feb</span>
          <span>Mar</span>
          <span>Apr</span>
          <span>May</span>
          <span>Jun</span>
        </div>
      </motion.div>

      {/* Top Selling Games */}
      <PlatformChart />

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6"
      >
        <h3 className="text-lg font-bold text-blue-900 mb-4">💡 {t('seller.quickTips') || 'Quick Tips'}</h3>
        <ul className="space-y-2 text-sm text-blue-800">
          <li>✓ {t('seller.tip1') || 'Add more game variants to increase sales'}</li>
          <li>✓ {t('seller.tip2') || 'Keep your key pool stocked to prevent lost sales'}</li>
          <li>✓ {t('seller.tip3') || 'Update product descriptions to improve visibility'}</li>
          <li>✓ {t('seller.tip4') || 'Respond quickly to customer support tickets'}</li>
        </ul>
      </motion.div>
    </motion.div>
  )
}

export default SellerAnalytics
