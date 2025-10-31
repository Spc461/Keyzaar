import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { getUserOrders } from '../../services/order'
import { useAuth } from '../../context/AuthContext'

const ActiveKeys = () => {
  const { t } = useTranslation()
  const { currentUser } = useAuth()
  const [keys, setKeys] = useState([])
  const [loading, setLoading] = useState(true)
  const [revealedKeys, setRevealedKeys] = useState({})
  const [copiedKey, setCopiedKey] = useState(null)

  useEffect(() => {
    const loadKeys = async () => {
      try {
        const userOrders = await getUserOrders(currentUser.uid)
        // Collect all keys from delivered orders
        const allKeys = []
        userOrders.forEach(order => {
          if (order.keys && order.keys.length > 0 && order.keysDelivered) {
            order.keys.forEach(key => {
              allKeys.push({
                ...key,
                orderId: order.id,
                orderDate: order.createdAt,
              })
            })
          }
        })
        setKeys(allKeys)
      } catch (error) {
        console.error('Error loading keys:', error)
      } finally {
        setLoading(false)
      }
    }

    if (currentUser) {
      loadKeys()
    }
  }, [currentUser])

  const toggleReveal = (keyId) => {
    setRevealedKeys(prev => ({
      ...prev,
      [keyId]: !prev[keyId],
    }))
  }

  const copyToClipboard = (key, keyId) => {
    navigator.clipboard.writeText(key)
    setCopiedKey(keyId)
    setTimeout(() => setCopiedKey(null), 2000)
  }

  const maskKey = (key) => {
    const parts = key.split('-')
    return `${parts[0]}-••••-${parts[parts.length - 1]}`
  }

  const exportKeysAsCSV = () => {
    const csv = [
      ['Game Title', 'Edition', 'Region', 'Delivered Date', 'Key'].join(','),
      ...keys.map(key =>
        [
          `"${key.title}"`,
          `"${key.edition}"`,
          `"${key.region}"`,
          new Date(key.deliveredAt).toLocaleDateString(),
          key.key,
        ].join(',')
      ),
    ].join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `keyzaar-keys-${new Date().toISOString().split('T')[0]}.csv`
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{t('dashboard.activeKeys') || 'Active Keys'}</h2>
          <p className="text-sm text-gray-600 mt-1">
            {t('dashboard.totalKeys') || 'Total Keys'}: <span className="font-bold">{keys.length}</span>
          </p>
        </div>
        {keys.length > 0 && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={exportKeysAsCSV}
            className="bg-accent text-secondary px-4 py-2 rounded-lg font-bold hover:bg-opacity-90 transition"
          >
            📥 {t('dashboard.exportCSV') || 'Export CSV'}
          </motion.button>
        )}
      </div>

      {/* Empty State */}
      {keys.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 bg-white rounded-lg shadow"
        >
          <p className="text-gray-500 text-lg">🔐 {t('dashboard.noKeys') || 'No active keys yet'}</p>
          <p className="text-gray-400 text-sm mt-2">
            {t('dashboard.keysWillAppear') || 'Your game keys will appear here after purchase and delivery'}
          </p>
        </motion.div>
      ) : (
        <>
          {/* Desktop View - Table */}
          <div className="hidden md:block bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">
                    {t('dashboard.gameTitle') || 'Game Title'}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">
                    {t('dashboard.edition') || 'Edition'}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">
                    {t('dashboard.region') || 'Region'}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">
                    {t('dashboard.key') || 'Key'}
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">
                    {t('dashboard.actions') || 'Actions'}
                  </th>
                </tr>
              </thead>
              <tbody>
                {keys.map((key, index) => (
                  <motion.tr
                    key={`${key.orderId}-${index}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-gray-200 hover:bg-gray-50 transition"
                  >
                    <td className="px-6 py-4 text-gray-800 font-semibold">{key.title}</td>
                    <td className="px-6 py-4 text-gray-700">{key.edition}</td>
                    <td className="px-6 py-4 text-gray-700">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-bold">
                        {key.region}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <code className="bg-gray-100 px-3 py-1 rounded text-sm font-mono">
                        {revealedKeys[`${key.orderId}-${index}`] ? key.key : maskKey(key.key)}
                      </code>
                    </td>
                    <td className="px-6 py-4 space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggleReveal(`${key.orderId}-${index}`)}
                        className="text-primary hover:underline font-bold text-sm"
                        title={t('dashboard.reveal') || 'Reveal'}
                      >
                        👁️
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => copyToClipboard(key.key, `${key.orderId}-${index}`)}
                        className={`font-bold text-sm ${
                          copiedKey === `${key.orderId}-${index}`
                            ? 'text-green-600'
                            : 'text-primary hover:underline'
                        }`}
                        title={t('dashboard.copy') || 'Copy'}
                      >
                        {copiedKey === `${key.orderId}-${index}` ? '✓' : '📋'}
                      </motion.button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile View - Cards */}
          <div className="md:hidden space-y-4">
            {keys.map((key, index) => (
              <motion.div
                key={`${key.orderId}-${index}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-lg shadow p-4 space-y-3"
              >
                <div>
                  <p className="text-xs text-gray-500">{t('dashboard.gameTitle') || 'Game Title'}</p>
                  <p className="font-bold text-gray-800">{key.title}</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className="text-xs text-gray-500">{t('dashboard.edition') || 'Edition'}</p>
                    <p className="text-sm text-gray-700">{key.edition}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">{t('dashboard.region') || 'Region'}</p>
                    <p className="text-sm">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs font-bold">
                        {key.region}
                      </span>
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">{t('dashboard.key') || 'Key'}</p>
                  <code className="bg-gray-100 block px-3 py-2 rounded text-sm font-mono break-all">
                    {revealedKeys[`${key.orderId}-${index}`] ? key.key : maskKey(key.key)}
                  </code>
                </div>
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleReveal(`${key.orderId}-${index}`)}
                    className="flex-1 bg-gray-100 text-gray-700 py-2 rounded font-bold text-sm hover:bg-gray-200 transition"
                  >
                    {revealedKeys[`${key.orderId}-${index}`] ? '👁️ Hide' : '👁️ Reveal'}
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => copyToClipboard(key.key, `${key.orderId}-${index}`)}
                    className={`flex-1 py-2 rounded font-bold text-sm transition ${
                      copiedKey === `${key.orderId}-${index}`
                        ? 'bg-green-100 text-green-700'
                        : 'bg-primary text-highlight hover:bg-opacity-90'
                    }`}
                  >
                    {copiedKey === `${key.orderId}-${index}` ? '✓ Copied' : '📋 Copy'}
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </>
      )}

      {/* Info Box */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4 text-sm text-blue-700 space-y-2"
      >
        <p className="font-bold">💡 {t('dashboard.keysInfo') || 'How to use your keys'}:</p>
        <ol className="list-decimal list-inside space-y-1 text-xs">
          <li>{t('dashboard.step1') || 'Copy your key from above'}</li>
          <li>{t('dashboard.step2') || 'Go to your gaming platform store'}</li>
          <li>{t('dashboard.step3') || "Look for 'Activate Product' or 'Redeem Code'"}</li>
          <li>{t('dashboard.step4') || 'Paste your key and complete the activation'}</li>
          <li>{t('dashboard.step5') || 'Start playing!'}</li>
        </ol>
      </motion.div>
    </motion.div>
  )
}

export default ActiveKeys
