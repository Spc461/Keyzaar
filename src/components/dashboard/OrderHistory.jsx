import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { getUserOrders, getOrderById } from '../../services/order'
import { useAuth } from '../../context/AuthContext'

const OrderHistory = () => {
  const { t } = useTranslation()
  const { currentUser } = useAuth()
  const [orders, setOrders] = useState([])
  const [filteredOrders, setFilteredOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const itemsPerPage = 10
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const userOrders = await getUserOrders(currentUser.uid)
        setOrders(userOrders)
        filterOrders(userOrders, 'all')
      } catch (error) {
        console.error('Error loading orders:', error)
      } finally {
        setLoading(false)
      }
    }

    if (currentUser) {
      loadOrders()
    }
  }, [currentUser])

  const filterOrders = (orderList, status) => {
    setStatusFilter(status)
    setCurrentPage(1)
    if (status === 'all') {
      setFilteredOrders(orderList)
    } else {
      setFilteredOrders(orderList.filter(order => order.status === status))
    }
  }

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: t('dashboard.statusPending') || 'Pending' },
      payment_confirmed: { bg: 'bg-blue-100', text: 'text-blue-800', label: t('dashboard.statusConfirmed') || 'Confirmed' },
      keys_delivered: { bg: 'bg-green-100', text: 'text-green-800', label: t('dashboard.statusDelivered') || 'Delivered' },
      completed: { bg: 'bg-green-100', text: 'text-green-800', label: t('dashboard.statusCompleted') || 'Completed' },
      refunded: { bg: 'bg-gray-100', text: 'text-gray-800', label: t('dashboard.statusRefunded') || 'Refunded' },
      disputed: { bg: 'bg-red-100', text: 'text-red-800', label: t('dashboard.statusDisputed') || 'Disputed' },
    }

    const config = statusConfig[status] || statusConfig.pending
    return (
      <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    )
  }

  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage)

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">{t('dashboard.orderHistory') || 'Order History'}</h2>
        <span className="text-sm text-gray-600">
          {t('dashboard.totalOrders') || 'Total Orders'}: <span className="font-bold">{orders.length}</span>
        </span>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {['all', 'pending', 'payment_confirmed', 'keys_delivered', 'refunded'].map(status => (
          <button
            key={status}
            onClick={() => filterOrders(orders, status)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap transition ${
              statusFilter === status
                ? 'bg-primary text-highlight font-bold'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {status === 'all' ? t('dashboard.all') || 'All' : getStatusBadge(status)}
          </button>
        ))}
      </div>

      {/* Orders Table/List */}
      {filteredOrders.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 bg-white rounded-lg shadow"
        >
          <p className="text-gray-500 text-lg">{t('dashboard.noOrders') || 'No orders found'}</p>
        </motion.div>
      ) : (
        <>
          {/* Desktop View */}
          <div className="hidden md:block bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">
                    {t('dashboard.orderId') || 'Order ID'}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">
                    {t('dashboard.date') || 'Date'}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">
                    {t('dashboard.amount') || 'Amount'}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">
                    {t('dashboard.status') || 'Status'}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">
                    {t('dashboard.action') || 'Action'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {paginatedOrders.map((order, index) => (
                  <motion.tr
                    key={order.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-gray-200 hover:bg-gray-50 transition"
                  >
                    <td className="px-6 py-4 font-mono text-sm text-gray-700">{order.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 font-bold text-gray-800">{order.total} DZD</td>
                    <td className="px-6 py-4">{getStatusBadge(order.status)}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => {
                          setSelectedOrder(order)
                          setShowModal(true)
                        }}
                        className="text-primary font-bold hover:underline"
                      >
                        {t('dashboard.viewDetails') || 'View Details'}
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile View */}
          <div className="md:hidden space-y-4">
            {paginatedOrders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-lg shadow p-4 space-y-3"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs text-gray-500">{t('dashboard.orderId') || 'Order ID'}</p>
                    <p className="font-mono font-bold text-gray-700">{order.id}</p>
                  </div>
                  <div>{getStatusBadge(order.status)}</div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className="text-xs text-gray-500">{t('dashboard.date') || 'Date'}</p>
                    <p className="text-sm text-gray-700">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">{t('dashboard.amount') || 'Amount'}</p>
                    <p className="font-bold text-gray-800">{order.total} DZD</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSelectedOrder(order)
                    setShowModal(true)
                  }}
                  className="w-full bg-primary text-highlight py-2 rounded font-bold hover:bg-opacity-90 transition"
                >
                  {t('dashboard.viewDetails') || 'View Details'}
                </button>
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-6">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 bg-gray-200 text-gray-700 rounded disabled:opacity-50"
              >
                ←
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`px-3 py-1 rounded ${
                    currentPage === page
                      ? 'bg-primary text-highlight font-bold'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 bg-gray-200 text-gray-700 rounded disabled:opacity-50"
              >
                →
              </button>
            </div>
          )}
        </>
      )}

      {/* Order Details Modal */}
      {showModal && selectedOrder && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setShowModal(false)}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            onClick={e => e.stopPropagation()}
            className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-4"
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl font-bold text-gray-800">{t('dashboard.orderDetails') || 'Order Details'}</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ✕
              </button>
            </div>

            {/* Order Info */}
            <div className="grid grid-cols-2 gap-4 pb-4 border-b">
              <div>
                <p className="text-xs text-gray-500">{t('dashboard.orderId') || 'Order ID'}</p>
                <p className="font-mono font-bold text-gray-700">{selectedOrder.id}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">{t('dashboard.status') || 'Status'}</p>
                <p>{getStatusBadge(selectedOrder.status)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">{t('dashboard.date') || 'Date'}</p>
                <p className="text-gray-700">{new Date(selectedOrder.createdAt).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">{t('dashboard.paymentMethod') || 'Payment Method'}</p>
                <p className="font-bold text-gray-700 uppercase">{selectedOrder.paymentMethod}</p>
              </div>
            </div>

            {/* Items */}
            <div>
              <h4 className="font-bold text-gray-800 mb-3">{t('dashboard.items') || 'Items'}</h4>
              <div className="space-y-2 bg-gray-50 p-3 rounded">
                {selectedOrder.items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <div>
                      <p className="font-bold text-gray-700">{item.title}</p>
                      <p className="text-xs text-gray-500">
                        {item.edition} • {item.region} × {item.quantity}
                      </p>
                    </div>
                    <p className="font-bold text-gray-700">{item.unitPrice * item.quantity} DZD</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Totals */}
            <div className="bg-gray-50 p-4 rounded space-y-2">
              <div className="flex justify-between text-gray-700">
                <span>{t('dashboard.subtotal') || 'Subtotal'}</span>
                <span>{selectedOrder.subtotal} DZD</span>
              </div>
              {selectedOrder.couponDiscount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>{t('dashboard.discount') || 'Discount'}</span>
                  <span>-{selectedOrder.couponDiscount} DZD</span>
                </div>
              )}
              <div className="border-t pt-2 flex justify-between font-bold text-lg text-gray-800">
                <span>{t('dashboard.total') || 'Total'}</span>
                <span>{selectedOrder.total} DZD</span>
              </div>
            </div>

            {/* Keys (if delivered) */}
            {selectedOrder.keys && selectedOrder.keys.length > 0 && (
              <div>
                <h4 className="font-bold text-gray-800 mb-3">🔑 {t('dashboard.yourKeys') || 'Your Keys'}</h4>
                <div className="space-y-2 bg-green-50 p-3 rounded border border-green-200">
                  {selectedOrder.keys.map((key, index) => (
                    <div key={index} className="bg-white p-2 rounded text-sm">
                      <p className="font-bold text-gray-700">{key.title}</p>
                      <p className="font-mono bg-gray-100 p-2 rounded mt-1 text-xs break-all">{key.key}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={() => setShowModal(false)}
              className="w-full bg-primary text-highlight py-2 rounded font-bold hover:bg-opacity-90 transition"
            >
              {t('dashboard.close') || 'Close'}
            </button>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default OrderHistory
