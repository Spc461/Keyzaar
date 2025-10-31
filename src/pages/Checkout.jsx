import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import CheckoutForm from '../components/checkout/CheckoutForm'
import OrderSummary from '../components/checkout/OrderSummary'
import { processPayment } from '../services/payment'
import { createOrder, confirmPayment } from '../services/order'
import { analyzeFraud, getMockUserHistory } from '../services/fraudDetection'
import { sendOrderConfirmationEmail, sendKeyDeliveryEmail } from '../services/notification'
import { SAMPLE_PRODUCTS } from '../utils/constants'

const Checkout = () => {
  const { t, i18n } = useTranslation()
  const { currentUser } = useAuth()
  const { cartItems, total, clearCart } = useCart()
  const navigate = useNavigate()
  const isRTL = i18n.language === 'ar'

  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState('')

  // Redirect if cart is empty
  if (cartItems.length === 0) {
    navigate('/cart')
    return null
  }

  // Redirect if not logged in
  if (!currentUser) {
    navigate('/login')
    return null
  }

  const handleCheckoutSubmit = async (formData) => {
    setIsProcessing(true)
    setError('')

    try {
      // Step 1: Create order object
      const subtotal = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)

      const order = await createOrder({
        userId: currentUser.uid,
        items: cartItems.map(item => ({
          cartItemId: item.cartItemId,
          productId: item.productId,
          variantId: item.variantId,
          title: item.title,
          edition: item.edition,
          region: item.region,
          unitPrice: item.unitPrice,
          quantity: item.quantity,
        })),
        paymentMethod: formData.paymentMethod,
        billingAddress: formData.billingAddress,
        couponCode: formData.couponCode,
        couponDiscount: 0,
        subtotal,
        total,
      })

      // Step 2: Fraud detection analysis
      const userHistory = getMockUserHistory(currentUser.uid)
      const fraudAnalysis = analyzeFraud(order, currentUser, userHistory)

      console.log('Fraud Analysis:', fraudAnalysis)

      if (fraudAnalysis.decision === 'HOLD') {
        throw new Error('Order flagged for verification. Please contact support.')
      }

      // Step 3: Send order confirmation email
      await sendOrderConfirmationEmail(currentUser, order)

      // Step 4: Process payment
      const paymentData = {
        orderId: order.id,
        total,
        items: cartItems,
        ...formData.billingAddress,
      }

      let paymentResult
      try {
        paymentResult = await processPayment(formData.paymentMethod, paymentData)

        if (!paymentResult.success) {
          throw new Error(paymentResult.error || 'Payment failed')
        }
      } catch (paymentError) {
        setError(`Payment processing failed: ${paymentError.message}`)
        console.error('Payment error:', paymentError)
        return
      }

      // Step 5: Confirm payment and deliver keys
      const updatedOrder = await confirmPayment(
        order.id,
        paymentResult.transactionId,
        formData.paymentMethod
      )

      // Step 6: Send keys delivery email
      await sendKeyDeliveryEmail(currentUser, updatedOrder, updatedOrder.keys)

      // Step 7: Clear cart and redirect to confirmation
      clearCart()
      navigate('/order-confirmation', { state: { order: updatedOrder } })
    } catch (err) {
      setError('Failed to create order. Please try again.')
      console.error('Checkout error:', err)
    } finally {
      setIsProcessing(false)
    }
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
            {t('checkout.checkout')}
          </h1>
          <p className="text-gray-400 text-lg">Complete your purchase securely</p>
        </div>
      </motion.section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            {error && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-red-50 border-2 border-error rounded-lg p-4 mb-6 text-error text-sm font-bold"
              >
                ✕ {error}
              </motion.div>
            )}

            <CheckoutForm onSubmit={handleCheckoutSubmit} />

            {/* Processing State */}
            {isProcessing && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
              >
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  className="bg-white rounded-lg p-8 text-center"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                    className="w-12 h-12 border-4 border-primary border-t-accent rounded-full mx-auto mb-4"
                  />
                  <p className="text-secondary font-bold">Processing your order...</p>
                </motion.div>
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <OrderSummary />

            {/* Order Items Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 bg-white rounded-lg p-6 shadow-md"
            >
              <h3 className="font-bold text-secondary mb-4">Order Items</h3>
              <div className="space-y-3 mb-4 pb-4 border-b-2 border-gray-200">
                {cartItems.map(item => (
                  <div key={item.cartItemId} className="flex justify-between text-sm">
                    <div>
                      <p className="font-bold text-gray-700 line-clamp-1">
                        {item.title}
                      </p>
                      <p className="text-xs text-gray-500">
                        {item.edition} × {item.quantity}
                      </p>
                    </div>
                    <p className="font-bold text-gray-700">
                      {(item.unitPrice * item.quantity).toLocaleString()} DZD
                    </p>
                  </div>
                ))}
              </div>

              <div className="text-xs text-gray-600 bg-blue-50 p-3 rounded">
                <p className="mb-2">💡 Your keys will be sent to:</p>
                <p className="font-bold text-secondary">{currentUser.email}</p>
              </div>
            </motion.div>

            {/* Security Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 bg-green-50 border-2 border-green-200 rounded-lg p-4 text-xs text-green-700 space-y-2"
            >
              <p>🔒 <span className="font-bold">SSL Secured</span> - Your payment is encrypted</p>
              <p>✓ PCI Compliant payment processing</p>
              <p>✓ Your data is never stored on our servers</p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
