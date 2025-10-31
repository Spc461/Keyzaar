import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useSeller } from '../../context/SellerContext'

const InventoryManager = () => {
  const { t } = useTranslation()
  const { products, getProductStats, addKeysToVariant } = useSeller()
  const [showUploadModal, setShowUploadModal] = useState(null)
  const [newKeys, setNewKeys] = useState('')
  const stats = getProductStats()

  const lowStockVariants = []
  const outOfStockVariants = []

  products.forEach(product => {
    product.variants.forEach(variant => {
      const keyCount = variant.keyPool?.length || 0
      if (keyCount === 0) {
        outOfStockVariants.push({ product, variant })
      } else if (keyCount < 5) {
        lowStockVariants.push({ product, variant })
      }
    })
  })

  const handleAddKeys = () => {
    if (!newKeys.trim()) return

    const keys = newKeys
      .split('\n')
      .map(k => k.trim())
      .filter(k => k.length > 0)

    if (showUploadModal && keys.length > 0) {
      const [productId, variantId] = showUploadModal.split('|')
      addKeysToVariant(productId, variantId, keys)
      setNewKeys('')
      setShowUploadModal(null)
    }
  }

  const InventoryAlert = ({ type, items }) => {
    const isLowStock = type === 'low'
    const title = isLowStock
      ? t('seller.lowStockItems') || 'Low Stock Items'
      : t('seller.outOfStock') || 'Out of Stock'
    const icon = isLowStock ? '⚠️' : '🚨'
    const bgColor = isLowStock ? 'bg-yellow-50 border-yellow-200' : 'bg-red-50 border-red-200'
    const textColor = isLowStock ? 'text-yellow-900' : 'text-red-900'

    return (
      <div className={`border-2 ${bgColor} rounded-lg p-6`}>
        <h3 className={`text-lg font-bold ${textColor} mb-4`}>
          {icon} {title}
        </h3>
        {items.length === 0 ? (
          <p className={`text-sm ${textColor} opacity-75`}>
            {isLowStock
              ? t('seller.allStocked') || 'All items well stocked'
              : t('seller.noOutOfStock') || 'No out of stock items'}
          </p>
        ) : (
          <div className="space-y-3">
            {items.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white p-3 rounded flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold text-gray-800">{item.product.title}</p>
                  <p className="text-xs text-gray-600">
                    {item.variant.edition} • {item.variant.region}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded font-bold text-sm ${
                    isLowStock ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {item.variant.keyPool?.length || 0} {t('seller.keys') || 'keys'}
                  </span>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      setShowUploadModal(`${item.product.id}|${item.variant.id}`)
                    }
                    className="bg-primary text-highlight px-3 py-1 rounded text-sm font-bold hover:bg-opacity-90 transition"
                  >
                    {t('seller.restock') || 'Restock'}
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800">{t('seller.inventory') || 'Inventory'}</h2>
        <p className="text-gray-600 text-sm mt-1">
          {t('seller.manageInventory') || 'Manage your key inventory and stock levels'}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow p-4 border-l-4 border-green-500"
        >
          <p className="text-gray-500 text-sm">{t('seller.totalKeys') || 'Total Keys'}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{stats.totalKeys}</p>
          <p className="text-xs text-green-600 mt-1">✓ {t('seller.available') || 'Available'}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg shadow p-4 border-l-4 border-yellow-500"
        >
          <p className="text-gray-500 text-sm">{t('seller.lowStock') || 'Low Stock'}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{stats.lowStockCount}</p>
          <p className="text-xs text-yellow-600 mt-1">⚠️ {t('seller.needsRestock') || 'Needs restock'}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow p-4 border-l-4 border-red-500"
        >
          <p className="text-gray-500 text-sm">{t('seller.outOfStock') || 'Out of Stock'}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{stats.outOfStockCount}</p>
          <p className="text-xs text-red-600 mt-1">🚨 {t('seller.urgent') || 'Urgent'}</p>
        </motion.div>
      </div>

      {/* Alerts */}
      <div className="space-y-4">
        <InventoryAlert type="low" items={lowStockVariants} />
        <InventoryAlert type="out" items={outOfStockVariants} />
      </div>

      {/* Restock Modal */}
      {showUploadModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setShowUploadModal(null)}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            onClick={e => e.stopPropagation()}
            className="bg-white rounded-lg max-w-md w-full p-6 space-y-4"
          >
            <h3 className="text-xl font-bold text-gray-800">{t('seller.restockKeys') || 'Restock Keys'}</h3>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">
                {t('seller.pasteKeysBelow') || 'Paste keys below (one per line)'}
              </label>
              <textarea
                value={newKeys}
                onChange={e => setNewKeys(e.target.value)}
                placeholder="XXXXX-XXXXX&#10;XXXXX-XXXXX&#10;XXXXX-XXXXX"
                rows="6"
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary resize-none font-mono text-sm"
              />
              <p className="text-xs text-gray-500 mt-2">
                {newKeys.split('\n').filter(k => k.trim().length > 0).length} keys ready to add
              </p>
            </div>

            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddKeys}
                className="flex-1 bg-primary text-highlight py-2 rounded-lg font-bold hover:bg-opacity-90 transition"
              >
                {t('seller.addKeys') || 'Add Keys'}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowUploadModal(null)}
                className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg font-bold hover:bg-gray-200 transition"
              >
                {t('seller.cancel') || 'Cancel'}
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Inventory Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6"
      >
        <h3 className="text-lg font-bold text-blue-900 mb-3">💡 {t('seller.tips') || 'Tips'}</h3>
        <ul className="space-y-2 text-sm text-blue-800">
          <li>✓ {t('seller.checkStock') || 'Check stock levels daily'}</li>
          <li>✓ {t('seller.restock') || 'Restock immediately when reaching 5 keys'}</li>
          <li>✓ {t('seller.autoDelete') || 'Use bulk upload for faster restocking'}</li>
        </ul>
      </motion.div>
    </motion.div>
  )
}

export default InventoryManager
