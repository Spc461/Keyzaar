import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

const SearchBar = ({ onSearch, placeholder = "Search games..." }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const { t, i18n } = useTranslation()
  const isRTL = i18n.language === 'ar'

  const handleChange = (e) => {
    const value = e.target.value
    setSearchTerm(value)
    onSearch(value)
  }

  const handleClear = () => {
    setSearchTerm('')
    onSearch('')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative w-full"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="relative">
        <span className={`absolute top-3 ${isRTL ? 'right-3' : 'left-3'} text-gray-400`}>
          🔍
        </span>
        <input
          type="text"
          value={searchTerm}
          onChange={handleChange}
          placeholder={placeholder}
          className={`w-full bg-white border-2 border-gray-200 rounded-lg py-3 px-10 focus:border-primary focus:outline-none transition text-secondary placeholder-gray-400 ${
            isRTL ? 'pr-10' : 'pl-10'
          }`}
        />
        {searchTerm && (
          <button
            onClick={handleClear}
            className={`absolute top-3 ${isRTL ? 'left-3' : 'right-3'} text-gray-400 hover:text-gray-600`}
          >
            ✕
          </button>
        )}
      </div>
    </motion.div>
  )
}

export default SearchBar
