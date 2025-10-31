import React from 'react'
import { motion } from 'framer-motion'
import ProductCard from './ProductCard'
import { useTranslation } from 'react-i18next'

const ProductGrid = ({ products, isLoading }) => {
  const { t } = useTranslation()

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="bg-gray-200 rounded-xl h-96 animate-pulse"
          ></div>
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-16 text-center"
      >
        <div className="text-6xl mb-4">🎮</div>
        <h3 className="text-2xl font-bold text-secondary mb-2">
          {t('products.search')}
        </h3>
        <p className="text-gray-600">
          No products match your filters. Try adjusting your search criteria.
        </p>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6"
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </motion.div>
  )
}

export default ProductGrid
