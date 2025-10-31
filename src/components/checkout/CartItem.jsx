import React from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useCart } from '../../context/CartContext'

const CartItem = ({ item }) => {
  const { t, i18n } = useTranslation()
  const { removeFromCart, updateQuantity } = useCart()
  const isRTL = i18n.language === 'ar'

  const subtotal = item.unitPrice * item.quantity

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: isRTL ? 20 : -20 }}
      className="flex gap-4 bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition border-l-4 border-primary"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Product Image */}
      <div className="w-20 h-28 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
        <img
          src={item.coverImage}
          alt={item.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-secondary line-clamp-2">{item.title}</h3>
        <p className="text-sm text-gray-600">
          {item.edition} • {item.region}
        </p>
        <p className="text-sm text-gray-500 mt-1">{item.platform}</p>

        {/* Price */}
        <p className="font-bold text-primary mt-2">
          {item.unitPrice.toLocaleString()} DZD
        </p>
      </div>

      {/* Quantity Controls */}
      <div className="flex flex-col items-end gap-2">
        <div className="flex items-center gap-2 border-2 border-gray-200 rounded-lg">
          <motion.button
            onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="px-2 py-1 hover:bg-gray-100 text-gray-600"
          >
            −
          </motion.button>
          <span className="px-3 font-bold text-sm">{item.quantity}</span>
          <motion.button
            onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="px-2 py-1 hover:bg-gray-100 text-gray-600"
          >
            +
          </motion.button>
        </div>

        {/* Subtotal */}
        <div className="text-right">
          <p className="text-xs text-gray-500">Subtotal</p>
          <p className="font-bold text-secondary">
            {subtotal.toLocaleString()} DZD
          </p>
        </div>

        {/* Remove Button */}
        <motion.button
          onClick={() => removeFromCart(item.cartItemId)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="text-error hover:bg-red-50 px-2 py-1 rounded text-sm font-bold transition"
        >
          ✕ Remove
        </motion.button>
      </div>
    </motion.div>
  )
}

export default CartItem
