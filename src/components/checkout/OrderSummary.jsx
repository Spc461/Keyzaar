import React from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useCart } from '../../context/CartContext'

const OrderSummary = () => {
  const { t, i18n } = useTranslation()
  const { subtotal, tax, couponCode, couponDiscount, total } = useCart()
  const isRTL = i18n.language === 'ar'

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg p-6 shadow-md sticky top-20"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <h3 className="text-lg font-bold text-secondary mb-4">Order Summary</h3>

      {/* Summary Lines */}
      <div className="space-y-3 mb-6 pb-6 border-b-2 border-gray-200">
        {/* Subtotal */}
        <div className="flex justify-between text-gray-700">
          <span>Subtotal</span>
          <span className="font-bold">{subtotal.toLocaleString()} DZD</span>
        </div>

        {/* Tax */}
        {tax > 0 && (
          <div className="flex justify-between text-gray-700">
            <span>Tax</span>
            <span className="font-bold">{tax.toLocaleString()} DZD</span>
          </div>
        )}

        {/* Coupon Discount */}
        {couponCode && couponDiscount > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-between text-green-600"
          >
            <span>
              Discount ({couponCode})
            </span>
            <span className="font-bold">−{couponDiscount.toLocaleString()} DZD</span>
          </motion.div>
        )}
      </div>

      {/* Total */}
      <div className="flex justify-between items-center mb-6">
        <span className="text-lg font-bold text-secondary">Total</span>
        <motion.span
          key={total}
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          className="text-3xl font-bold gradient-text"
        >
          {total.toLocaleString()} DZD
        </motion.span>
      </div>

      {/* Info */}
      <div className="bg-blue-50 border-l-4 border-primary rounded p-3 text-xs text-gray-700">
        <p>✓ Instant key delivery after payment</p>
        <p>✓ 24/7 customer support</p>
        <p>✓ Secure payment processing</p>
      </div>
    </motion.div>
  )
}

export default OrderSummary
