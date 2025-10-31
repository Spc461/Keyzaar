import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

const ProductManagement = () => {
  const { t } = useTranslation()
  const [products] = useState([
    { id: 1, title: 'The Witcher 3', platform: 'PC', seller: 'Store A', price: 2500, featured: true, sales: 150 },
    { id: 2, title: 'Cyberpunk 2077', platform: 'PlayStation', seller: 'Store B', price: 3500, featured: false, sales: 98 },
    { id: 3, title: 'Elden Ring', platform: 'Xbox', seller: 'Store C', price: 4000, featured: true, sales: 200 },
  ])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">{t('admin.productManagement') || 'Product Management'}</h2>
        <p className="text-gray-600 text-sm mt-1">
          {t('admin.totalProducts') || 'Total Products'}: <span className="font-bold">{products.length}</span>
        </p>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">Product</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">Platform</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">Price</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">Sales</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">Featured</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <motion.tr
                key={product.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 font-semibold text-gray-800">{product.title}</td>
                <td className="px-6 py-4 text-sm text-gray-700">{product.platform}</td>
                <td className="px-6 py-4 font-bold text-gray-800">{product.price} DZD</td>
                <td className="px-6 py-4 text-sm text-gray-700">{product.sales}</td>
                <td className="px-6 py-4">
                  <span className={`px-3 py-1 rounded text-xs font-bold ${
                    product.featured ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {product.featured ? '⭐ Featured' : 'Standard'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="text-primary hover:underline font-bold text-sm">Edit</button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  )
}

export default ProductManagement
