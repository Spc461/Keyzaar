import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useAdmin } from '../../context/AdminContext'

const SellerVerification = () => {
  const { t } = useTranslation()
  const { pendingSellers, approveSeller, rejectSeller } = useAdmin()

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">{t('admin.sellerVerification') || 'Seller Verification'}</h2>
        <p className="text-gray-600 text-sm mt-1">
          {t('admin.pendingSellers') || 'Pending Sellers'}: <span className="font-bold">{pendingSellers.length}</span>
        </p>
      </div>

      {pendingSellers.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 bg-white rounded-lg shadow"
        >
          <p className="text-gray-500 text-lg">✓ {t('admin.noPendingSellers') || 'No pending sellers'}</p>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {pendingSellers.map((seller, index) => (
            <motion.div
              key={seller.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-lg shadow p-6"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <p className="text-xs text-gray-500">{t('admin.storeName') || 'Store Name'}</p>
                  <p className="text-xl font-bold text-gray-800 mb-2">{seller.storeName}</p>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>Email: {seller.email}</p>
                    <p>{t('admin.applied') || 'Applied'}: {seller.appliedAt}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => approveSeller(seller.id)}
                    className="bg-green-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-600 transition"
                  >
                    ✓ {t('admin.approve') || 'Approve'}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => rejectSeller(seller.id)}
                    className="bg-red-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-red-600 transition"
                  >
                    ✕ {t('admin.reject') || 'Reject'}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  )
}

export default SellerVerification
