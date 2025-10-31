import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useAdmin } from '../../context/AdminContext'

const CouponManager = () => {
  const { t } = useTranslation()
  const { coupons, addCoupon, updateCoupon, deleteCoupon } = useAdmin()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    code: '',
    discountType: 'percentage',
    discountValue: 0,
    maxUses: 100,
    validUntil: '2024-12-31',
  })

  const handleAddCoupon = () => {
    if (formData.code && formData.discountValue > 0) {
      addCoupon(formData)
      setFormData({ code: '', discountType: 'percentage', discountValue: 0, maxUses: 100, validUntil: '2024-12-31' })
      setShowForm(false)
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{t('admin.couponManagement') || 'Coupon Management'}</h2>
          <p className="text-gray-600 text-sm mt-1">
            {t('admin.totalCoupons') || 'Total Coupons'}: <span className="font-bold">{coupons.length}</span>
          </p>
        </div>
        {!showForm && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowForm(true)}
            className="bg-primary text-highlight px-6 py-2 rounded-lg font-bold hover:bg-opacity-90 transition"
          >
            + {t('admin.newCoupon') || 'New Coupon'}
          </motion.button>
        )}
      </div>

      {/* Add Form */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow p-6 space-y-4"
        >
          <h3 className="text-lg font-bold text-gray-800">{t('admin.createCoupon') || 'Create New Coupon'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Coupon Code"
              value={formData.code}
              onChange={e => setFormData({...formData, code: e.target.value.toUpperCase()})}
              className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
            />
            <select
              value={formData.discountType}
              onChange={e => setFormData({...formData, discountType: e.target.value})}
              className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
            >
              <option value="percentage">Percentage (%)</option>
              <option value="fixed">Fixed Amount (DZD)</option>
            </select>
            <input
              type="number"
              placeholder="Value"
              value={formData.discountValue}
              onChange={e => setFormData({...formData, discountValue: parseFloat(e.target.value)})}
              className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
            />
            <input
              type="number"
              placeholder="Max Uses"
              value={formData.maxUses}
              onChange={e => setFormData({...formData, maxUses: parseInt(e.target.value)})}
              className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
            />
          </div>
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddCoupon}
              className="flex-1 bg-primary text-highlight py-2 rounded-lg font-bold hover:bg-opacity-90 transition"
            >
              {t('admin.create') || 'Create'}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowForm(false)}
              className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg font-bold hover:bg-gray-200 transition"
            >
              {t('admin.cancel') || 'Cancel'}
            </motion.button>
          </div>
        </motion.div>
      )}

      {/* Coupons List */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">Code</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">Discount</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">Uses</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">Valid Until</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">Status</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {coupons.map((coupon, index) => (
              <motion.tr
                key={coupon.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-bold text-gray-800 uppercase">{coupon.code}</td>
                <td className="px-6 py-4 font-bold text-gray-800">
                  {coupon.discountValue}{coupon.discountType === 'percentage' ? '%' : ' DZD'}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">
                  {coupon.uses}/{coupon.maxUses}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">{coupon.validUntil}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded text-xs font-bold ${
                    coupon.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {coupon.active ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => deleteCoupon(coupon.id)}
                    className="text-red-600 hover:underline font-bold text-sm"
                  >
                    Delete
                  </motion.button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}

export default CouponManager
