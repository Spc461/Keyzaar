import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useSeller } from '../../context/SellerContext'
import AddEditProduct from './AddEditProduct'

const ProductManager = () => {
  const { t } = useTranslation()
  const { products, addProduct, updateProduct, deleteProduct } = useSeller()
  const [showForm, setShowForm] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterPlatform, setFilterPlatform] = useState('all')

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesPlatform = filterPlatform === 'all' || p.platform === filterPlatform
    return matchesSearch && matchesPlatform
  })

  const handleAddProduct = (productData) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, productData)
      setEditingProduct(null)
    } else {
      addProduct(productData)
    }
    setShowForm(false)
  }

  const handleEditProduct = (product) => {
    setEditingProduct(product)
    setShowForm(true)
  }

  const handleDeleteProduct = (productId) => {
    if (window.confirm(t('seller.confirmDelete') || 'Are you sure?')) {
      deleteProduct(productId)
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            {t('seller.myProducts') || 'My Products'}
          </h2>
          <p className="text-gray-600 text-sm mt-1">
            {t('seller.totalProducts') || 'Total'}: <span className="font-bold">{products.length}</span>
          </p>
        </div>
        {!showForm && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setEditingProduct(null)
              setShowForm(true)
            }}
            className="bg-primary text-highlight px-6 py-2 rounded-lg font-bold hover:bg-opacity-90 transition"
          >
            + {t('seller.addNewProduct') || 'Add Product'}
          </motion.button>
        )}
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <AddEditProduct
          product={editingProduct}
          onSave={handleAddProduct}
          onCancel={() => {
            setShowForm(false)
            setEditingProduct(null)
          }}
        />
      )}

      {/* Filters and Search */}
      {!showForm && (
        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            placeholder={t('seller.searchProducts') || 'Search products...'}
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
          />
          <select
            value={filterPlatform}
            onChange={e => setFilterPlatform(e.target.value)}
            className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
          >
            <option value="all">{t('seller.allPlatforms') || 'All Platforms'}</option>
            <option value="PC">PC</option>
            <option value="PlayStation">PlayStation</option>
            <option value="Xbox">Xbox</option>
            <option value="Nintendo">Nintendo</option>
          </select>
        </div>
      )}

      {/* Products List */}
      {!showForm && (
        <>
          {filteredProducts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12 bg-white rounded-lg shadow"
            >
              <p className="text-gray-500 text-lg">🎮 {t('seller.noProducts') || 'No products yet'}</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowForm(true)}
                className="mt-4 bg-primary text-highlight px-6 py-2 rounded-lg font-bold hover:bg-opacity-90 transition"
              >
                {t('seller.createFirst') || 'Create your first product'}
              </motion.button>
            </motion.div>
          ) : (
            <div className="space-y-4">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-lg shadow p-4 sm:p-6 hover:shadow-md transition"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Product Info */}
                    <div>
                      <div className="flex items-start gap-2">
                        <div className="w-12 h-12 bg-gray-200 rounded flex-shrink-0 flex items-center justify-center text-lg">
                          🎮
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-gray-800 line-clamp-1">{product.title}</p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {product.platform} • {product.genre}
                          </p>
                          <p className="text-sm font-semibold text-gray-700 mt-1">
                            {product.basePrice} DZD
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-2 md:gap-4">
                      <div className="text-center p-2 bg-blue-50 rounded">
                        <p className="text-xs text-gray-500">{t('seller.variants') || 'Variants'}</p>
                        <p className="text-xl font-bold text-primary">{product.variants.length}</p>
                      </div>
                      <div className="text-center p-2 bg-green-50 rounded">
                        <p className="text-xs text-gray-500">{t('seller.keys') || 'Keys'}</p>
                        <p className="text-xl font-bold text-green-600">
                          {product.variants.reduce((sum, v) => sum + (v.keyPool?.length || 0), 0)}
                        </p>
                      </div>
                      <div className="text-center p-2 bg-purple-50 rounded">
                        <p className="text-xs text-gray-500">{t('seller.sales') || 'Sales'}</p>
                        <p className="text-xl font-bold text-purple-600">
                          {Math.floor(Math.random() * 100)}
                        </p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 md:justify-end">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleEditProduct(product)}
                        className="flex-1 md:flex-none bg-gray-100 text-gray-700 px-4 py-2 rounded font-bold hover:bg-gray-200 transition"
                      >
                        ✎ {t('seller.edit') || 'Edit'}
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleDeleteProduct(product.id)}
                        className="flex-1 md:flex-none bg-red-100 text-red-700 px-4 py-2 rounded font-bold hover:bg-red-200 transition"
                      >
                        🗑️ {t('seller.delete') || 'Delete'}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </>
      )}
    </motion.div>
  )
}

export default ProductManager
