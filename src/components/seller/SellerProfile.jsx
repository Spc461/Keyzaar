import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useSeller } from '../../context/SellerContext'

const SellerProfile = () => {
  const { t } = useTranslation()
  const { sellerProfile, updateProfile } = useSeller()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState(sellerProfile)
  const [savedMessage, setSavedMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSave = () => {
    updateProfile(formData)
    setIsEditing(false)
    setSavedMessage(t('seller.profileUpdated') || 'Profile updated successfully!')
    setTimeout(() => setSavedMessage(''), 3000)
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{t('seller.sellerProfile') || 'Seller Profile'}</h2>
          <p className="text-gray-600 text-sm mt-1">{t('seller.manageStore') || 'Manage your store information'}</p>
        </div>
        {!isEditing && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsEditing(true)}
            className="bg-primary text-highlight px-4 py-2 rounded-lg font-bold hover:bg-opacity-90 transition"
          >
            ✎ {t('seller.edit') || 'Edit'}
          </motion.button>
        )}
      </div>

      {/* Success Message */}
      {savedMessage && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="bg-green-50 border-2 border-green-200 text-green-700 px-4 py-3 rounded-lg font-semibold"
        >
          ✓ {savedMessage}
        </motion.div>
      )}

      {/* Profile Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow p-6 space-y-6"
      >
        {/* Store Logo & Name */}
        <div className="flex flex-col sm:flex-row gap-6">
          {/* Logo */}
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center text-5xl overflow-hidden">
              {formData.logo ? (
                <img src={formData.logo} alt="Store logo" className="w-full h-full object-cover" />
              ) : (
                '🏪'
              )}
            </div>
            {isEditing && (
              <input
                type="text"
                placeholder="Logo URL"
                value={formData.logo}
                onChange={e => setFormData(prev => ({ ...prev, logo: e.target.value }))}
                className="mt-2 w-24 text-xs px-2 py-1 border border-gray-300 rounded text-center"
              />
            )}
          </div>

          {/* Store Name & Status */}
          <div className="flex-1">
            {isEditing ? (
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">
                    {t('seller.storeName') || 'Store Name'}
                  </label>
                  <input
                    type="text"
                    name="storeName"
                    value={formData.storeName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                  />
                </div>
              </div>
            ) : (
              <div>
                <h3 className="text-2xl font-bold text-gray-800">{formData.storeName}</h3>
                <div className="flex items-center gap-2 mt-2">
                  {formData.verified ? (
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold">
                      ✓ {t('seller.verified') || 'Verified'}
                    </span>
                  ) : (
                    <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-xs font-bold">
                      ⏳ {t('seller.pendingVerification') || 'Pending Verification'}
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Store Description */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">
            {t('seller.storeDescription') || 'Store Description'}
          </label>
          {isEditing ? (
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary resize-none"
            />
          ) : (
            <p className="text-gray-700">{formData.description}</p>
          )}
        </div>

        {/* Statistics */}
        {!isEditing && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t">
            <div className="text-center">
              <p className="text-gray-500 text-sm">{t('seller.rating') || 'Rating'}</p>
              <p className="text-2xl font-bold text-yellow-500 mt-1">★ {formData.rating}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-500 text-sm">{t('seller.reviews') || 'Reviews'}</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">{formData.reviewCount}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-500 text-sm">{t('seller.verified') || 'Status'}</p>
              <p className={`text-2xl font-bold mt-1 ${formData.verified ? 'text-green-600' : 'text-yellow-600'}`}>
                {formData.verified ? '✓' : '⏳'}
              </p>
            </div>
            <div className="text-center">
              <p className="text-gray-500 text-sm">{t('seller.sellerSince') || 'Member'}</p>
              <p className="text-2xl font-bold text-gray-800 mt-1">2024</p>
            </div>
          </div>
        )}
      </motion.div>

      {/* Bank Details Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-lg shadow p-6 space-y-4"
      >
        <h3 className="text-lg font-bold text-gray-800">🏦 {t('seller.bankDetails') || 'Bank Details'}</h3>
        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            💡 {t('seller.bankDetailsSecure') || 'Your bank details are encrypted and secure'}
          </p>
        </div>
        {isEditing && (
          <p className="text-sm text-gray-600">
            {t('seller.contactSupport') || 'Contact support to update bank details'}
          </p>
        )}
      </motion.div>

      {/* Documents Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-lg shadow p-6 space-y-4"
      >
        <h3 className="text-lg font-bold text-gray-800">📄 {t('seller.documents') || 'Documents'}</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="font-semibold text-gray-700">📋 ID Verification</span>
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold">
              ✓ Verified
            </span>
          </div>
          <div className="flex justify-between items-center p-3 bg-gray-50 rounded">
            <span className="font-semibold text-gray-700">🏪 Business License</span>
            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-bold">
              ✓ Verified
            </span>
          </div>
        </div>
      </motion.div>

      {/* Edit Buttons */}
      {isEditing && (
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSave}
            className="flex-1 bg-primary text-highlight py-3 rounded-lg font-bold hover:bg-opacity-90 transition"
          >
            💾 {t('seller.saveProfile') || 'Save Profile'}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setFormData(sellerProfile)
              setIsEditing(false)
            }}
            className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-200 transition"
          >
            {t('seller.cancel') || 'Cancel'}
          </motion.button>
        </div>
      )}
    </motion.div>
  )
}

export default SellerProfile
