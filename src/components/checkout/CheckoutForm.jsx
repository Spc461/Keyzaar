import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { PAYMENT_METHODS, SAMPLE_COUPONS } from '../../utils/constants'
import { useCart } from '../../context/CartContext'

const CheckoutForm = ({ onSubmit }) => {
  const { t, i18n } = useTranslation()
  const { subtotal, applyCoupon, removeCoupon, couponCode } = useCart()
  const isRTL = i18n.language === 'ar'

  const [formData, setFormData] = useState({
    paymentMethod: 'paypal',
    couponCode: '',
    billingAddress: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      postalCode: '',
    },
  })

  const [couponError, setCouponError] = useState('')
  const [couponSuccess, setCouponSuccess] = useState('')

  const handlePaymentMethodChange = (method) => {
    setFormData({ ...formData, paymentMethod: method })
  }

  const handleBillingChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      billingAddress: {
        ...formData.billingAddress,
        [name]: value,
      },
    })
  }

  const handleApplyCoupon = () => {
    setCouponError('')
    setCouponSuccess('')

    const coupon = SAMPLE_COUPONS.find(
      c => c.code.toUpperCase() === formData.couponCode.toUpperCase()
    )

    if (!coupon) {
      setCouponError('Coupon code not found')
      return
    }

    if (subtotal < coupon.minPurchaseAmount) {
      setCouponError(
        `Minimum purchase of ${coupon.minPurchaseAmount.toLocaleString()} DZD required`
      )
      return
    }

    const discount =
      coupon.discountType === 'percentage'
        ? Math.round((subtotal * coupon.discountValue) / 100)
        : coupon.discountValue

    applyCoupon(coupon.code, discount)
    setCouponSuccess(`Coupon applied! You saved ${discount.toLocaleString()} DZD`)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="space-y-6"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Coupon Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-accent bg-opacity-10 border-2 border-accent rounded-lg p-6"
      >
        <h3 className="font-bold text-secondary mb-4">Have a coupon code?</h3>
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            placeholder="Enter coupon code"
            value={formData.couponCode}
            onChange={(e) => setFormData({ ...formData, couponCode: e.target.value })}
            className="flex-1 border-2 border-gray-200 rounded-lg px-4 py-2 focus:border-primary focus:outline-none"
          />
          <motion.button
            onClick={handleApplyCoupon}
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-accent text-secondary font-bold px-6 py-2 rounded-lg hover:shadow-lg transition"
          >
            Apply
          </motion.button>
        </div>

        {couponError && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-error text-sm"
          >
            ✕ {couponError}
          </motion.p>
        )}
        {couponSuccess && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-green-600 text-sm font-bold"
          >
            ✓ {couponSuccess}
          </motion.p>
        )}

        {couponCode && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-3 p-2 bg-green-50 border border-green-200 rounded flex justify-between items-center"
          >
            <span className="text-sm font-bold text-green-700">{couponCode} applied</span>
            <button
              type="button"
              onClick={removeCoupon}
              className="text-error hover:bg-red-50 px-2 py-1 rounded text-xs font-bold"
            >
              Remove
            </button>
          </motion.div>
        )}
      </motion.div>

      {/* Payment Method Section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="space-y-3"
      >
        <h3 className="font-bold text-lg text-secondary">{t('checkout.paymentMethod')}</h3>

        <div className="space-y-2">
          {PAYMENT_METHODS.map(method => (
            <motion.label
              key={method.id}
              whileHover={{ scale: 1.02 }}
              className={`flex items-start gap-3 p-4 border-2 rounded-lg cursor-pointer transition ${
                formData.paymentMethod === method.id
                  ? 'border-primary bg-blue-50'
                  : 'border-gray-200 hover:border-primary'
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                value={method.id}
                checked={formData.paymentMethod === method.id}
                onChange={(e) => handlePaymentMethodChange(e.target.value)}
                className="mt-1 accent-primary"
              />
              <div>
                <div className="font-bold text-secondary">
                  {method.icon} {method.label}
                </div>
                <p className="text-xs text-gray-600">{method.description}</p>
              </div>
            </motion.label>
          ))}
        </div>
      </motion.div>

      {/* Billing Address Section */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        <h3 className="font-bold text-lg text-secondary">Billing Information</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.billingAddress.fullName}
            onChange={handleBillingChange}
            required
            className="border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.billingAddress.email}
            onChange={handleBillingChange}
            required
            className="border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.billingAddress.phone}
            onChange={handleBillingChange}
            required
            className="border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.billingAddress.city}
            onChange={handleBillingChange}
            required
            className="border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
          />
          <input
            type="text"
            name="address"
            placeholder="Street Address"
            value={formData.billingAddress.address}
            onChange={handleBillingChange}
            required
            className="col-span-1 md:col-span-2 border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
          />
          <input
            type="text"
            name="postalCode"
            placeholder="Postal Code"
            value={formData.billingAddress.postalCode}
            onChange={handleBillingChange}
            required
            className="border-2 border-gray-200 rounded-lg px-4 py-3 focus:border-primary focus:outline-none"
          />
        </div>
      </motion.div>

      {/* Submit Button */}
      <motion.button
        type="submit"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full bg-gradient text-white font-bold py-4 px-6 rounded-lg hover:shadow-lg transition text-lg"
      >
        Place Order
      </motion.button>
    </motion.form>
  )
}

export default CheckoutForm
