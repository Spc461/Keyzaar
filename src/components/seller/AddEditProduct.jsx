import React, { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

const AddEditProduct = ({ product, onSave, onCancel }) => {
  const { t } = useTranslation()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    platform: 'PC',
    genre: 'RPG',
    developer: '',
    publisher: '',
    basePrice: 0,
    systemRequirements: '',
    activationGuide: '',
    coverImage: 'https://via.placeholder.com/300x400',
  })

  useEffect(() => {
    if (product) {
      setFormData(product)
    }
  }, [product])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'basePrice' ? parseFloat(value) || 0 : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.title.trim() || !formData.description.trim()) {
      alert(t('seller.fillRequired') || 'Please fill all required fields')
      return
    }
    onSave(formData)
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      onSubmit={handleSubmit}
      className="bg-white rounded-lg shadow p-6 space-y-4"
    >
      <h3 className="text-xl font-bold text-gray-800">
        {product ? t('seller.editProduct') : t('seller.addNewProduct')} || 'Add New Product'
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Title */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">
            {t('seller.productTitle') || 'Product Title'} *
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Game title"
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
          />
        </div>

        {/* Platform */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">
            {t('seller.platform') || 'Platform'} *
          </label>
          <select
            name="platform"
            value={formData.platform}
            onChange={handleChange}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
          >
            <option value="PC">PC</option>
            <option value="PlayStation">PlayStation</option>
            <option value="Xbox">Xbox</option>
            <option value="Nintendo">Nintendo</option>
          </select>
        </div>

        {/* Genre */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">
            {t('seller.genre') || 'Genre'} *
          </label>
          <select
            name="genre"
            value={formData.genre}
            onChange={handleChange}
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
          >
            <option value="RPG">RPG</option>
            <option value="Action">Action</option>
            <option value="Adventure">Adventure</option>
            <option value="Sports">Sports</option>
            <option value="Puzzle">Puzzle</option>
            <option value="Simulation">Simulation</option>
            <option value="Strategy">Strategy</option>
          </select>
        </div>

        {/* Base Price */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">
            {t('seller.basePrice') || 'Base Price'} (DZD) *
          </label>
          <input
            type="number"
            name="basePrice"
            value={formData.basePrice}
            onChange={handleChange}
            min="0"
            step="100"
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
          />
        </div>

        {/* Developer */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">
            {t('seller.developer') || 'Developer'}
          </label>
          <input
            type="text"
            name="developer"
            value={formData.developer}
            onChange={handleChange}
            placeholder="Game developer"
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
          />
        </div>

        {/* Publisher */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">
            {t('seller.publisher') || 'Publisher'}
          </label>
          <input
            type="text"
            name="publisher"
            value={formData.publisher}
            onChange={handleChange}
            placeholder="Game publisher"
            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
          />
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">
          {t('seller.description') || 'Description'} *
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Detailed product description"
          rows="3"
          className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary resize-none"
        />
      </div>

      {/* System Requirements */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">
          {t('seller.systemRequirements') || 'System Requirements'}
        </label>
        <textarea
          name="systemRequirements"
          value={formData.systemRequirements}
          onChange={handleChange}
          placeholder="Minimum system requirements"
          rows="2"
          className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary resize-none"
        />
      </div>

      {/* Activation Guide */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">
          {t('seller.activationGuide') || 'Activation Guide'}
        </label>
        <textarea
          name="activationGuide"
          value={formData.activationGuide}
          onChange={handleChange}
          placeholder="How to activate the key"
          rows="2"
          className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary resize-none"
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-2 pt-4 border-t">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="flex-1 bg-primary text-highlight py-2 rounded-lg font-bold hover:bg-opacity-90 transition"
        >
          {product ? t('seller.updateProduct') || 'Update' : t('seller.addProduct') || 'Add Product'}
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          onClick={onCancel}
          className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg font-bold hover:bg-gray-200 transition"
        >
          {t('seller.cancel') || 'Cancel'}
        </motion.button>
      </div>
    </motion.form>
  )
}

export default AddEditProduct
