import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useAdmin } from '../../context/AdminContext'

const AnalyticsDashboard = () => {
  const { t } = useTranslation()
  const { getAnalytics } = useAdmin()
  const analytics = getAnalytics()

  const MetricCard = ({ label, value, subtitle, icon, color, trend }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-lg shadow p-6 border-l-4 ${color}`}
    >
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 text-sm">{label}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
          {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
          {trend && (
            <p className={`text-sm font-semibold mt-1 ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
            </p>
          )}
        </div>
        <span className="text-3xl">{icon}</span>
      </div>
    </motion.div>
  )

  const ChartBar = ({ label, value, maxValue, color }) => (
    <div className="mb-3">
      <div className="flex justify-between items-center mb-1">
        <p className="text-sm font-semibold text-gray-700">{label}</p>
        <span className="text-sm text-gray-600">{value}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`${color} h-2 rounded-full transition-all`}
          style={{ width: `${(value / maxValue) * 100}%` }}
        ></div>
      </div>
    </div>
  )

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800">{t('admin.analytics') || 'Analytics'}</h2>
        <p className="text-gray-600 text-sm mt-1">
          {t('admin.platformMetrics') || 'Real-time platform performance metrics'}
        </p>
      </div>

      {/* Key Metrics - Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <MetricCard
          label={t('admin.totalRevenue') || 'Total Revenue'}
          value={`${analytics.totalRevenue.toLocaleString()} DZD`}
          subtitle={`+${(analytics.revenueToday / analytics.totalRevenue * 100).toFixed(1)}% this month`}
          icon="💰"
          color="border-primary"
        />
        <MetricCard
          label={t('admin.totalOrders') || 'Total Orders'}
          value={analytics.totalOrders}
          subtitle={`${analytics.ordersToday} today`}
          trend={12.5}
          icon="📦"
          color="border-green-500"
        />
        <MetricCard
          label={t('admin.activeUsers') || 'Active Users'}
          value={analytics.totalUsers}
          subtitle={`+${analytics.newUsersToday} new today`}
          icon="👥"
          color="border-accent"
        />
      </div>

      {/* Key Metrics - Row 2 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard
          label={t('admin.verifiedSellers') || 'Verified Sellers'}
          value={analytics.verifiedSellers}
          icon="🏪"
          color="border-yellow-500"
        />
        <MetricCard
          label={t('admin.fraudFlags') || 'Fraud Flags'}
          value={analytics.fraudFlags}
          subtitle="Under review"
          icon="🚨"
          color="border-red-500"
        />
        <MetricCard
          label={t('admin.averageOrderValue') || 'Avg Order Value'}
          value={`${analytics.averageOrderValue} DZD`}
          icon="🔢"
          color="border-blue-500"
        />
      </div>

      {/* Charts - Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Orders by Platform */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg shadow p-6"
        >
          <h3 className="text-lg font-bold text-gray-800 mb-4">{t('admin.ordersByPlatform') || 'Orders by Platform'}</h3>
          <ChartBar label="PC" value={analytics.ordersByPlatform.PC} maxValue={50} color="bg-primary" />
          <ChartBar label="PlayStation" value={analytics.ordersByPlatform.PlayStation} maxValue={50} color="bg-blue-500" />
          <ChartBar label="Xbox" value={analytics.ordersByPlatform.Xbox} maxValue={50} color="bg-green-500" />
          <ChartBar label="Nintendo" value={analytics.ordersByPlatform.Nintendo} maxValue={50} color="bg-yellow-500" />
        </motion.div>

        {/* Orders by Payment Method */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-white rounded-lg shadow p-6"
        >
          <h3 className="text-lg font-bold text-gray-800 mb-4">{t('admin.ordersByPayment') || 'Orders by Payment Method'}</h3>
          <ChartBar label="PayPal" value={analytics.ordersByPayment.paypal} maxValue={70} color="bg-primary" />
          <ChartBar label="CCP" value={analytics.ordersByPayment.ccp} maxValue={70} color="bg-accent" />
          <ChartBar label="Edahabia" value={analytics.ordersByPayment.edahabia} maxValue={70} color="bg-purple-500" />
          <ChartBar label="CIB" value={analytics.ordersByPayment.cib} maxValue={70} color="bg-orange-500" />
        </motion.div>
      </div>

      {/* Revenue Trend Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-lg shadow p-6"
      >
        <h3 className="text-lg font-bold text-gray-800 mb-6">{t('admin.revenueTrend') || 'Revenue Trend (Last 6 Months)'}</h3>
        <div className="h-40 flex items-end justify-between gap-2">
          {[
            { month: 'May', revenue: 38000 },
            { month: 'Jun', revenue: 42500 },
            { month: 'Jul', revenue: 35200 },
            { month: 'Aug', revenue: 50000 },
            { month: 'Sep', revenue: 48800 },
            { month: 'Oct', revenue: 55600 },
          ].map((data, index) => (
            <motion.div
              key={data.month}
              initial={{ height: 0 }}
              animate={{ height: `${(data.revenue / 55600) * 100}%` }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="flex-1 bg-gradient-to-t from-primary to-accent rounded-t hover:opacity-80 transition group relative"
            >
              <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-0 right-0 text-center text-xs font-bold text-gray-700 transition">
                {(data.revenue / 1000).toFixed(0)}k
              </div>
            </motion.div>
          ))}
        </div>
        <div className="flex justify-between mt-6 text-xs text-gray-500">
          <span>May</span>
          <span>Jun</span>
          <span>Jul</span>
          <span>Aug</span>
          <span>Sep</span>
          <span>Oct</span>
        </div>
      </motion.div>

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6"
      >
        <h3 className="text-lg font-bold text-blue-900 mb-4">📊 {t('admin.summary') || 'Summary'}</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm text-blue-800">
          <div>
            <p className="font-semibold">Refund Rate</p>
            <p className="text-xl font-bold text-blue-600">{analytics.refundRate}%</p>
          </div>
          <div>
            <p className="font-semibold">Avg Order Value</p>
            <p className="text-xl font-bold text-blue-600">{analytics.averageOrderValue} DZD</p>
          </div>
          <div>
            <p className="font-semibold">Daily Revenue</p>
            <p className="text-xl font-bold text-blue-600">{analytics.revenueToday} DZD</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default AnalyticsDashboard
