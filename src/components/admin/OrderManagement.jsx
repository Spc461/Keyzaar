import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useAdmin } from '../../context/AdminContext'

const OrderManagement = () => {
  const { t } = useTranslation()
  const { orders, updateOrderStatus } = useAdmin()
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredOrders = filterStatus === 'all'
    ? orders
    : orders.filter(o => o.status === filterStatus)

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'payment_confirmed': return 'bg-blue-100 text-blue-800'
      case 'keys_delivered': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">{t('admin.orderManagement') || 'Order Management'}</h2>
        <p className="text-gray-600 text-sm mt-1">
          {t('admin.totalOrders') || 'Total Orders'}: <span className="font-bold">{orders.length}</span>
        </p>
      </div>

      {/* Filter */}
      <select
        value={filterStatus}
        onChange={e => setFilterStatus(e.target.value)}
        className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
      >
        <option value="all">{t('admin.allStatuses') || 'All Statuses'}</option>
        <option value="pending">Pending</option>
        <option value="payment_confirmed">Payment Confirmed</option>
        <option value="keys_delivered">Keys Delivered</option>
      </select>

      {/* Orders Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">Order ID</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">User ID</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">Total</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">Payment</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">Status</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">Date</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order, index) => (
              <motion.tr
                key={order.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-mono text-sm text-gray-700">{order.id}</td>
                <td className="px-6 py-4 font-mono text-sm text-gray-700">{order.userId}</td>
                <td className="px-6 py-4 font-bold text-gray-800">{order.total} DZD</td>
                <td className="px-6 py-4 text-sm text-gray-700 uppercase">{order.paymentMethod}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                    {order.status === 'payment_confirmed' ? 'Confirmed' :
                     order.status === 'keys_delivered' ? 'Delivered' :
                     'Pending'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{order.createdAt}</td>
                <td className="px-6 py-4">
                  <select
                    value={order.status}
                    onChange={e => updateOrderStatus(order.id, e.target.value)}
                    className="px-3 py-1 border border-gray-300 rounded text-xs font-bold focus:outline-none focus:border-primary"
                  >
                    <option value="pending">Pending</option>
                    <option value="payment_confirmed">Confirmed</option>
                    <option value="keys_delivered">Delivered</option>
                  </select>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}

export default OrderManagement
