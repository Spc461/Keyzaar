import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useWishlist } from '../../context/WishlistContext'
import { useCart } from '../../context/CartContext'

const WishlistView = () => {
  const { t } = useTranslation()
  const { wishlistItems, removeFromWishlist, getPriceDrop } = useWishlist()
  const { addToCart } = useCart()
  const navigate = useNavigate()
  const [sortBy, setSortBy] = useState('dateAdded')
  const [notification, setNotification] = useState('')

  const getSortedItems = () => {
    const sorted = [...wishlistItems]
    switch (sortBy) {
      case 'priceAsc':
        return sorted.sort((a, b) => a.currentPrice - b.currentPrice)
      case 'priceDesc':
        return sorted.sort((a, b) => b.currentPrice - a.currentPrice)
      case 'priceDrop':
        return sorted.sort(
          (a, b) => getPriceDrop(a.priceWhenAdded, b.currentPrice) -
                     getPriceDrop(b.priceWhenAdded, a.currentPrice)
        )
      case 'dateAdded':
      default:
        return sorted.reverse()
    }
  }

  const handleAddToCart = (item) => {
    addToCart(
      {
        id: item.productId,
        title: item.title,
        coverImage: item.coverImage,
        platform: item.platform,
      },
      {
        id: item.variantId,
        edition: item.edition,
        region: item.region,
        price: item.currentPrice,
      }
    )
    setNotification(`"${item.title}" ${t('dashboard.addedToCart') || 'added to cart'}!`)
    setTimeout(() => setNotification(''), 3000)
  }

  const handleRemoveFromWishlist = (id) => {
    removeFromWishlist(id)
    setNotification(t('dashboard.removedFromWishlist') || 'Removed from wishlist')
    setTimeout(() => setNotification(''), 2000)
  }

  const sortedItems = getSortedItems()

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{t('dashboard.wishlist') || 'Wishlist'}</h2>
          <p className="text-sm text-gray-600 mt-1">
            {t('dashboard.itemsInWishlist') || 'Items'}: <span className="font-bold">{wishlistItems.length}</span>
          </p>
        </div>

        {/* Sort Dropdown */}
        {wishlistItems.length > 0 && (
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="px-4 py-2 bg-white border-2 border-gray-300 rounded-lg text-gray-700 font-semibold focus:outline-none focus:border-primary"
          >
            <option value="dateAdded">{t('dashboard.sortByDate') || 'Recently Added'}</option>
            <option value="priceAsc">{t('dashboard.sortByPriceAsc') || 'Price: Low to High'}</option>
            <option value="priceDesc">{t('dashboard.sortByPriceDesc') || 'Price: High to Low'}</option>
            <option value="priceDrop">{t('dashboard.sortByPriceDrop') || 'Biggest Price Drop'}</option>
          </select>
        )}
      </div>

      {/* Notification */}
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="bg-green-50 border-2 border-green-200 text-green-700 px-4 py-3 rounded-lg font-semibold"
        >
          ✓ {notification}
        </motion.div>
      )}

      {/* Empty State */}
      {wishlistItems.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 bg-white rounded-lg shadow"
        >
          <p className="text-4xl mb-4">❤️</p>
          <p className="text-gray-500 text-lg">{t('dashboard.noWishlistItems') || 'Your wishlist is empty'}</p>
          <p className="text-gray-400 text-sm mt-2">
            {t('dashboard.startAddingToWishlist') || 'Start adding games to your wishlist'}
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/products')}
            className="mt-6 bg-primary text-highlight px-6 py-2 rounded-lg font-bold hover:bg-opacity-90 transition"
          >
            {t('dashboard.browseGames') || 'Browse Games'}
          </motion.button>
        </motion.div>
      ) : (
        <>
          {/* Desktop Grid */}
          <div className="hidden md:grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {sortedItems.map((item, index) => {
              const priceDrop = getPriceDrop(item.priceWhenAdded, item.currentPrice)
              const priceDropPercentage = priceDrop.toFixed(1)

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden group"
                >
                  {/* Image Container */}
                  <div className="relative overflow-hidden h-40 bg-gray-100">
                    <img
                      src={item.coverImage}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    />
                    {priceDrop > 0 && (
                      <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                        ↓ {priceDropPercentage}%
                      </div>
                    )}
                    <button
                      onClick={() => handleRemoveFromWishlist(item.id)}
                      className="absolute top-2 left-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition"
                      title={t('dashboard.remove') || 'Remove'}
                    >
                      ✕
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-3">
                    <div>
                      <p className="text-xs text-gray-500">{item.platform}</p>
                      <h3 className="font-bold text-gray-800 line-clamp-1">{item.title}</h3>
                    </div>

                    {/* Edition/Region */}
                    <div className="flex gap-2">
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                        {item.edition}
                      </span>
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                        {item.region}
                      </span>
                    </div>

                    {/* Price */}
                    <div className="space-y-1">
                      {priceDrop > 0 && (
                        <p className="text-xs text-gray-500 line-through">
                          {item.priceWhenAdded} DZD
                        </p>
                      )}
                      <p className="text-lg font-bold text-gray-800">{item.currentPrice} DZD</p>
                    </div>

                    {/* Price Drop Info */}
                    {priceDrop > 0 && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-xs text-green-600 font-semibold"
                      >
                        💚 {t('dashboard.priceDropped') || 'Price dropped'} {priceDropPercentage}%
                      </motion.p>
                    )}

                    {/* Added Date */}
                    <p className="text-xs text-gray-400">
                      {t('dashboard.addedOn') || 'Added on'} {new Date(item.addedAt).toLocaleDateString()}
                    </p>

                    {/* Actions */}
                    <div className="flex gap-2 pt-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleAddToCart(item)}
                        className="flex-1 bg-primary text-highlight py-2 rounded font-bold hover:bg-opacity-90 transition text-sm"
                      >
                        {t('dashboard.addToCart') || 'Add to Cart'}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate(`/products/${item.productId}`)}
                        className="flex-1 border-2 border-gray-300 text-gray-700 py-2 rounded font-bold hover:bg-gray-50 transition text-sm"
                      >
                        {t('dashboard.viewDetails') || 'View'}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Mobile View */}
          <div className="md:hidden space-y-4">
            {sortedItems.map((item, index) => {
              const priceDrop = getPriceDrop(item.priceWhenAdded, item.currentPrice)
              const priceDropPercentage = priceDrop.toFixed(1)

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-lg shadow p-4 space-y-3"
                >
                  <div className="flex gap-4">
                    {/* Image */}
                    <div className="relative w-20 h-20 flex-shrink-0 rounded overflow-hidden bg-gray-100">
                      <img
                        src={item.coverImage}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      {priceDrop > 0 && (
                        <div className="absolute top-1 right-1 bg-red-500 text-white px-1.5 py-0.5 rounded text-xs font-bold">
                          -
                          {priceDropPercentage}%
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-500">{item.platform}</p>
                      <h3 className="font-bold text-gray-800 line-clamp-2">{item.title}</h3>
                      <div className="flex gap-1 mt-1">
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                          {item.edition}
                        </span>
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">
                          {item.region}
                        </span>
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => handleRemoveFromWishlist(item.id)}
                      className="text-gray-400 hover:text-red-500 text-2xl self-start"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Price */}
                  <div>
                    {priceDrop > 0 && (
                      <p className="text-xs text-gray-500 line-through">
                        {item.priceWhenAdded} DZD
                      </p>
                    )}
                    <p className="text-lg font-bold text-gray-800">{item.currentPrice} DZD</p>
                    {priceDrop > 0 && (
                      <p className="text-xs text-green-600 font-semibold">
                        💚 {priceDropPercentage}% {t('dashboard.off') || 'off'}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAddToCart(item)}
                      className="flex-1 bg-primary text-highlight py-2 rounded font-bold text-sm"
                    >
                      {t('dashboard.addToCart') || 'Add to Cart'}
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => navigate(`/products/${item.productId}`)}
                      className="flex-1 border-2 border-gray-300 text-gray-700 py-2 rounded font-bold text-sm"
                    >
                      {t('dashboard.view') || 'View'}
                    </motion.button>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </>
      )}
    </motion.div>
  )
}

export default WishlistView
