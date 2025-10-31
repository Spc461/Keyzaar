import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../context/CartContext'
import CartItem from '../components/checkout/CartItem'
import OrderSummary from '../components/checkout/OrderSummary'

const Cart = () => {
  const { t, i18n } = useTranslation()
  const { cartItems, clearCart, total } = useCart()
  const isRTL = i18n.language === 'ar'

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-highlight" dir={isRTL ? 'rtl' : 'ltr'}>
        {/* Hero */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-gradient-to-r from-secondary via-neutral-800 to-secondary text-highlight py-8 md:py-12"
        >
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
              {t('checkout.cart')}
            </h1>
            <p className="text-gray-400 text-lg">Your shopping cart is currently empty</p>
          </div>
        </motion.section>

        {/* Empty State */}
        <div className="container mx-auto px-4 py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12"
          >
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-3xl font-bold text-secondary mb-4">Cart is Empty</h2>
            <p className="text-gray-600 mb-8">
              Start shopping to add items to your cart
            </p>
            <Link
              to="/products"
              className="inline-block bg-gradient text-white font-bold px-8 py-4 rounded-lg hover:shadow-lg transition"
            >
              Continue Shopping
            </Link>
          </motion.div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-highlight" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-to-r from-secondary via-neutral-800 to-secondary text-highlight py-8 md:py-12"
      >
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            {t('checkout.cart')}
          </h1>
          <p className="text-gray-400 text-lg">
            {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart
          </p>
        </div>
      </motion.section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-secondary">Items</h2>
              <motion.button
                onClick={clearCart}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-error font-bold text-sm hover:bg-red-50 px-3 py-1 rounded transition"
              >
                Clear Cart
              </motion.button>
            </div>

            <AnimatePresence>
              <div className="space-y-4">
                {cartItems.map((item, index) => (
                  <motion.div
                    key={item.cartItemId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <CartItem item={item} />
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>

            {/* Continue Shopping */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8"
            >
              <Link
                to="/products"
                className="inline-flex items-center gap-2 text-primary hover:text-accent font-bold transition"
              >
                ← Continue Shopping
              </Link>
            </motion.div>
          </div>

          {/* Order Summary + Checkout */}
          <div className="lg:col-span-1">
            <OrderSummary />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6"
            >
              <Link
                to="/checkout"
                className="block w-full bg-gradient text-white font-bold py-4 px-6 rounded-lg hover:shadow-lg transition text-center text-lg"
              >
                {t('checkout.checkout')}
              </Link>
            </motion.div>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 bg-gray-100 rounded-lg p-4 text-xs text-gray-700 space-y-2"
            >
              <p>✓ Secure payment with SSL encryption</p>
              <p>✓ Instant key delivery after payment</p>
              <p>✓ 24/7 customer support</p>
              <p>✓ Money-back guarantee</p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
