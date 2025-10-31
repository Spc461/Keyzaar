import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { logOut } from '../../services/auth'
import LanguageSwitcher from './LanguageSwitcher'
import { motion } from 'framer-motion'

const Navbar = () => {
  const { t, i18n } = useTranslation()
  const { currentUser, loading } = useAuth()
  const { cartItemCount } = useCart()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const handleLogout = async () => {
    try {
      await logOut()
      setUserMenuOpen(false)
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const isRTL = i18n.language === 'ar'

  return (
    <nav className="bg-secondary text-highlight shadow-lg sticky top-0 z-50" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold gradient-text hover:scale-110 transition-transform"
          >
            ⚡ Keyzaar
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="hover:text-accent transition-colors">
              {t('nav.home')}
            </Link>
            <Link to="/products" className="hover:text-accent transition-colors">
              {t('nav.products')}
            </Link>

            <LanguageSwitcher />

            {/* Cart Icon */}
            <Link to="/cart" className="relative">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className="text-2xl hover:text-accent transition-colors"
              >
                🛒
              </motion.div>
              {cartItemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-3 bg-accent text-secondary font-bold text-xs w-5 h-5 rounded-full flex items-center justify-center"
                >
                  {cartItemCount}
                </motion.span>
              )}
            </Link>

            {loading ? (
              <div className="animate-pulse w-10 h-10 bg-primary rounded-full"></div>
            ) : currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 bg-gradient text-highlight px-4 py-2 rounded-lg hover:shadow-lg transition"
                >
                  <span>{currentUser.displayName || currentUser.email}</span>
                  <span>▼</span>
                </button>

                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-12 right-0 bg-secondary border border-accent rounded-lg shadow-lg min-w-max"
                  >
                    <Link
                      to="/dashboard"
                      className="block px-4 py-2 hover:bg-accent hover:text-secondary transition"
                    >
                      {t('nav.dashboard')}
                    </Link>
                    {currentUser.role === 'admin' && (
                      <Link
                        to="/admin"
                        className="block px-4 py-2 hover:bg-accent hover:text-secondary transition"
                      >
                        {t('nav.admin')}
                      </Link>
                    )}
                    {currentUser.role === 'seller' && (
                      <Link
                        to="/seller"
                        className="block px-4 py-2 hover:bg-accent hover:text-secondary transition"
                      >
                        {t('nav.seller')}
                      </Link>
                    )}
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 hover:bg-error hover:text-highlight transition"
                    >
                      {t('nav.logout')}
                    </button>
                  </motion.div>
                )}
              </div>
            ) : (
              <div className="flex gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg border border-accent hover:bg-accent hover:text-secondary transition"
                >
                  {t('nav.login')}
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 rounded-lg bg-gradient text-highlight hover:shadow-lg transition"
                >
                  {t('nav.signup')}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-accent"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 pb-4 border-t border-accent flex flex-col gap-3"
          >
            <Link to="/" className="hover:text-accent transition-colors">
              {t('nav.home')}
            </Link>
            <Link to="/products" className="hover:text-accent transition-colors">
              {t('nav.products')}
            </Link>
            <LanguageSwitcher />

            {/* Mobile Cart Icon */}
            <Link to="/cart" className="flex items-center gap-2 hover:text-accent transition-colors">
              🛒 {t('checkout.cart')}
              {cartItemCount > 0 && (
                <span className="bg-accent text-secondary font-bold text-xs px-2 py-1 rounded-full">
                  {cartItemCount}
                </span>
              )}
            </Link>

            {!loading && (
              <>
                {currentUser ? (
                  <>
                    <Link to="/dashboard" className="hover:text-accent transition-colors">
                      {t('nav.dashboard')}
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="text-left hover:text-error transition-colors"
                    >
                      {t('nav.logout')}
                    </button>
                  </>
                ) : (
                  <div className="flex gap-2 flex-col">
                    <Link
                      to="/login"
                      className="px-4 py-2 rounded-lg border border-accent hover:bg-accent hover:text-secondary transition text-center"
                    >
                      {t('nav.login')}
                    </Link>
                    <Link
                      to="/signup"
                      className="px-4 py-2 rounded-lg bg-gradient text-highlight hover:shadow-lg transition text-center"
                    >
                      {t('nav.signup')}
                    </Link>
                  </div>
                )}
              </>
            )}
          </motion.div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
