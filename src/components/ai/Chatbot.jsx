import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ChatWindow from './ChatWindow'

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [hasUnreadMessages, setHasUnreadMessages] = useState(false)

  useEffect(() => {
    // Show notification dot for first-time visitors
    const hasVisited = localStorage.getItem('chatbot_visited')
    if (!hasVisited) {
      setHasUnreadMessages(true)
      localStorage.setItem('chatbot_visited', 'true')
    }
  }, [])

  const handleOpen = () => {
    setIsOpen(true)
    setHasUnreadMessages(false)
  }

  const handleClose = () => {
    setIsOpen(false)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3 }}
            className="mb-4"
          >
            <ChatWindow onClose={handleClose} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Button */}
      <motion.button
        onClick={handleOpen}
        disabled={isOpen}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className={`
          relative w-14 h-14 rounded-full shadow-lg flex items-center justify-center
          font-bold text-2xl transition transform
          ${isOpen
            ? 'bg-gray-300 cursor-not-allowed'
            : 'bg-gradient-to-r from-primary to-accent hover:shadow-xl cursor-pointer'
          }
        `}
      >
        {isOpen ? '✕' : '💬'}

        {/* Unread notification dot */}
        {hasUnreadMessages && !isOpen && (
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full"
          />
        )}
      </motion.button>
    </div>
  )
}

export default Chatbot
