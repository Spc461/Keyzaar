import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useAdmin } from '../../context/AdminContext'

const FraudMonitor = () => {
  const { t } = useTranslation()
  const { fraudFlags, updateFraudFlag } = useAdmin()

  const getRiskColor = (level) => {
    switch(level) {
      case 'HIGH': return 'bg-red-100 text-red-800 border-red-300'
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      default: return 'bg-blue-100 text-blue-800 border-blue-300'
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">{t('admin.fraudMonitor') || 'Fraud Monitor'}</h2>
        <p className="text-gray-600 text-sm mt-1">
          {t('admin.flaggedTransactions') || 'Flagged Transactions'}: <span className="font-bold">{fraudFlags.length}</span>
        </p>
      </div>

      <div className="space-y-4">
        {fraudFlags.map((flag, index) => (
          <motion.div
            key={flag.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`border-2 rounded-lg p-6 ${getRiskColor(flag.riskLevel)}`}
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl font-bold">{flag.fraudScore}/100</span>
                  <span className="px-3 py-1 rounded-full text-sm font-bold bg-white">
                    {flag.riskLevel}
                  </span>
                </div>
                <p className="font-semibold mb-2">{flag.reason}</p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="text-xs opacity-75">Order ID</p>
                    <p className="font-mono font-bold">{flag.orderId}</p>
                  </div>
                  <div>
                    <p className="text-xs opacity-75">User ID</p>
                    <p className="font-mono font-bold">{flag.userId}</p>
                  </div>
                  <div>
                    <p className="text-xs opacity-75">Status</p>
                    <p className="font-bold capitalize">{flag.status}</p>
                  </div>
                  <div>
                    <p className="text-xs opacity-75">Flagged</p>
                    <p className="text-sm">{flag.flaggedAt}</p>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                {flag.status === 'review' && (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => updateFraudFlag(flag.id, 'approved')}
                      className="bg-green-500 text-white px-4 py-2 rounded font-bold hover:bg-green-600 transition text-sm"
                    >
                      Approve
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => updateFraudFlag(flag.id, 'blocked')}
                      className="bg-red-500 text-white px-4 py-2 rounded font-bold hover:bg-red-600 transition text-sm"
                    >
                      Block
                    </motion.button>
                  </>
                )}
                {flag.status === 'approved' && (
                  <span className="px-4 py-2 bg-green-500 text-white rounded font-bold">✓ Approved</span>
                )}
                {flag.status === 'blocked' && (
                  <span className="px-4 py-2 bg-red-500 text-white rounded font-bold">✕ Blocked</span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default FraudMonitor
