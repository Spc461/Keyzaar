import React, { useEffect } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

const OrderConfirmation = () => {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const isRTL = i18n.language === 'ar'

  const order = location.state?.order

  // Redirect if no order
  useEffect(() => {
    if (!order) {
      navigate('/products')
    }
  }, [order, navigate])

  if (!order) {
    return null
  }

  const totalItems = order.items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="min-h-screen bg-highlight" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Success Animation Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 200, opacity: 0 }}
            transition={{
              duration: 2 + i * 0.2,
              repeat: Infinity,
              ease: 'easeIn',
            }}
            className="absolute text-4xl"
            style={{
              left: `${20 + i * 15}%`,
              bottom: '-50px',
            }}
          >
            🎉
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 py-12 relative z-10">
        {/* Success Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center"
        >
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
            className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <span className="text-5xl">✓</span>
          </motion.div>

          {/* Success Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-2">
              Order Confirmed!
            </h1>
            <p className="text-gray-600 text-lg mb-8">
              Thank you for your purchase. Your order has been placed successfully.
            </p>
          </motion.div>

          {/* Order Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-lg shadow-lg p-8 mb-8 text-left"
          >
            <div className="grid grid-cols-2 gap-6 mb-8 pb-8 border-b-2 border-gray-200">
              {/* Order ID */}
              <div>
                <p className="text-gray-600 text-sm font-bold mb-2">Order ID</p>
                <p className="text-secondary font-bold text-lg">{order.id}</p>
              </div>

              {/* Status */}
              <div>
                <p className="text-gray-600 text-sm font-bold mb-2">Status</p>
                <p className="text-yellow-600 font-bold bg-yellow-50 px-3 py-1 rounded inline-block">
                  Pending Payment
                </p>
              </div>

              {/* Total Items */}
              <div>
                <p className="text-gray-600 text-sm font-bold mb-2">Items</p>
                <p className="text-secondary font-bold text-lg">
                  {totalItems} Item{totalItems !== 1 ? 's' : ''}
                </p>
              </div>

              {/* Payment Method */}
              <div>
                <p className="text-gray-600 text-sm font-bold mb-2">Payment Method</p>
                <p className="text-secondary font-bold">
                  {order.paymentMethod.toUpperCase()}
                </p>
              </div>
            </div>

            {/* Order Items */}
            <div className="mb-8">
              <h3 className="font-bold text-secondary text-lg mb-4">Order Items</h3>
              <div className="space-y-3">
                {order.items.map(item => (
                  <div key={item.cartItemId} className="flex justify-between p-3 bg-gray-50 rounded">
                    <div>
                      <p className="font-bold text-gray-700">{item.title}</p>
                      <p className="text-xs text-gray-500">
                        {item.edition} • {item.region} • × {item.quantity}
                      </p>
                    </div>
                    <p className="font-bold text-gray-700">
                      {(item.unitPrice * item.quantity).toLocaleString()} DZD
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Totals */}
            <div className="space-y-2 pt-4 border-t-2 border-gray-200">
              <div className="flex justify-between text-gray-700">
                <span>Subtotal:</span>
                <span className="font-bold">{order.subtotal.toLocaleString()} DZD</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-secondary">
                <span>Total:</span>
                <span className="gradient-text">{order.total.toLocaleString()} DZD</span>
              </div>
            </div>
          </motion.div>

          {/* Next Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-blue-50 border-2 border-primary rounded-lg p-6 mb-8"
          >
            <h3 className="font-bold text-secondary text-lg mb-4">Next Steps:</h3>
            <ol className="text-left space-y-2 text-gray-700">
              <li>✓ <span className="font-bold">Order Created</span> - Your order has been received</li>
              <li>⏳ <span className="font-bold">Awaiting Payment</span> - Proceed to payment processing</li>
              <li>🔑 <span className="font-bold">Keys Delivered</span> - You'll receive your keys via email instantly after payment</li>
              <li>📧 <span className="font-bold">Confirmation Email</span> - A receipt will be sent to your email</li>
            </ol>
          </motion.div>

          {/* Delivery Notice */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-green-50 border-l-4 border-green-600 rounded p-4 mb-8 text-left"
          >
            <p className="text-green-800 font-bold mb-2">🚀 Instant Delivery</p>
            <p className="text-green-700 text-sm">
              Your game keys will be delivered instantly to your email ({t('common.loading')})
              after successful payment processing.
            </p>
          </motion.div>

          {/* Action Buttons */}
          <div className="flex gap-4 flex-col md:flex-row justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/dashboard')}
              className="flex-1 bg-primary text-white font-bold py-3 px-6 rounded-lg hover:shadow-lg transition"
            >
              View Dashboard
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/products')}
              className="flex-1 border-2 border-primary text-primary font-bold py-3 px-6 rounded-lg hover:bg-primary hover:text-white transition"
            >
              Continue Shopping
            </motion.button>
          </div>

          {/* Support Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-12 p-6 bg-gray-100 rounded-lg text-gray-700 text-sm"
          >
            <p className="mb-4">
              <span className="font-bold">Need help?</span> If you don't receive your keys within a few minutes:
            </p>
            <ul className="space-y-2 text-gray-600">
              <li>✓ Check your spam/promotions folder for the email</li>
              <li>✓ Use the chat support widget for immediate help</li>
              <li>✓ Check your dashboard under "Active Keys"</li>
              <li>✓ Contact support@keyzaar.com for assistance</li>
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default OrderConfirmation
