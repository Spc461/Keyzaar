import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { generateRecommendations, getTrendingProducts, getBestRatedProducts } from '../../services/recommendationEngine'
import { useAuth } from '../../context/AuthContext'
import ProductCard from '../products/ProductCard'

const RecommendationPanel = ({ products, type = 'personalized', title, limit = 6 }) => {
  const { t } = useTranslation()
  const { currentUser } = useAuth()
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)

    // Simulate async loading
    setTimeout(() => {
      let recs = []

      if (type === 'personalized' && currentUser) {
        // Personalized recommendations for logged-in users
        recs = generateRecommendations(currentUser.uid, products, limit)
      } else if (type === 'trending') {
        // Trending products for all users
        recs = getTrendingProducts(products, limit)
      } else if (type === 'best-rated') {
        // Best rated products
        recs = getBestRatedProducts(products, limit)
      } else {
        // Fallback to trending
        recs = getTrendingProducts(products, limit)
      }

      setRecommendations(recs)
      setLoading(false)
    }, 500)
  }, [type, currentUser, products, limit])

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-8 bg-gray-200 rounded w-48 animate-pulse"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-64 bg-gray-200 rounded animate-pulse"></div>
          ))}
        </div>
      </div>
    )
  }

  if (recommendations.length === 0) {
    return null
  }

  const displayTitle = title || (
    type === 'personalized'
      ? t('recommendations.forYou') || 'Recommended for You'
      : type === 'trending'
        ? t('recommendations.trending') || 'Trending Now'
        : t('recommendations.bestRated') || 'Highest Rated'
  )

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">{displayTitle}</h2>
        {type === 'personalized' && currentUser && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, repeatType: 'loop' }}
            className="text-2xl"
          >
            ✨
          </motion.div>
        )}
      </div>

      {/* Recommendation Cards Carousel/Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {recommendations.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <ProductCard product={product} showScore={type === 'personalized'} />

            {/* Recommendation score badge for personalized */}
            {type === 'personalized' && product.recommendationScore > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="mt-2 text-center"
              >
                <span className="inline-block bg-accent text-secondary text-xs font-bold px-3 py-1 rounded-full">
                  {Math.round(product.recommendationScore)}% {t('recommendations.match') || 'Match'}
                </span>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>

      {/* CTA Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center pt-4"
      >
        <button className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-opacity-90 transition">
          {t('recommendations.viewMore') || 'View More'}
        </button>
      </motion.div>
    </motion.section>
  )
}

export default RecommendationPanel
