import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../context/AuthContext'
import { signIn, signInWithGoogle, signInWithFacebook } from '../services/auth'
import { motion } from 'framer-motion'

const Login = () => {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const { setError } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [localError, setLocalError] = useState('')
  const isRTL = i18n.language === 'ar'

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setLocalError('')

    try {
      await signIn(email, password)
      navigate('/dashboard')
    } catch (error) {
      setLocalError(error.message)
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    setLoading(true)
    setLocalError('')

    try {
      await signInWithGoogle()
      navigate('/dashboard')
    } catch (error) {
      setLocalError(error.message)
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleFacebookLogin = async () => {
    setLoading(true)
    setLocalError('')

    try {
      await signInWithFacebook()
      navigate('/dashboard')
    } catch (error) {
      setLocalError(error.message)
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-secondary via-neutral-800 to-secondary" dir={isRTL ? 'rtl' : 'ltr'}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md mx-auto px-4"
      >
        <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-accent border-opacity-20">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold gradient-text mb-2">⚡ Keyzaar</h1>
            <p className="text-highlight text-sm">{t('auth.login')}</p>
          </div>

          {/* Error Message */}
          {localError && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-error bg-opacity-20 border border-error rounded-lg p-4 mb-6 text-error text-sm"
            >
              {localError}
            </motion.div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4 mb-6">
            <div>
              <label className="block text-highlight text-sm font-medium mb-2">
                {t('auth.email')}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white bg-opacity-10 border border-accent border-opacity-30 rounded-lg px-4 py-3 text-highlight placeholder-gray-400 focus:border-accent focus:outline-none transition"
                placeholder="user@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-highlight text-sm font-medium mb-2">
                {t('auth.password')}
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white bg-opacity-10 border border-accent border-opacity-30 rounded-lg px-4 py-3 text-highlight placeholder-gray-400 focus:border-accent focus:outline-none transition"
                placeholder="••••••••"
                required
              />
            </div>

            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-accent text-sm hover:text-highlight transition">
                {t('auth.forgotPassword')}
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient text-white font-bold py-3 rounded-lg hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? t('common.loading') : t('auth.login')}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-accent bg-opacity-30"></div>
            <span className="text-highlight text-sm">OR</span>
            <div className="flex-1 h-px bg-accent bg-opacity-30"></div>
          </div>

          {/* OAuth Buttons */}
          <div className="space-y-3 mb-6">
            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full bg-white bg-opacity-10 border border-accent border-opacity-30 hover:bg-opacity-20 text-highlight font-semibold py-3 rounded-lg transition disabled:opacity-50"
            >
              🔴 Google
            </button>
            <button
              onClick={handleFacebookLogin}
              disabled={loading}
              className="w-full bg-white bg-opacity-10 border border-accent border-opacity-30 hover:bg-opacity-20 text-highlight font-semibold py-3 rounded-lg transition disabled:opacity-50"
            >
              🔵 Facebook
            </button>
          </div>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="text-highlight text-sm">
              {t('auth.dontHaveAccount')}{' '}
              <Link to="/signup" className="text-accent font-bold hover:text-highlight transition">
                {t('auth.signup')}
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Login
