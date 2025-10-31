import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useAuth } from '../context/AuthContext'
import RecommendationPanel from '../components/ai/RecommendationPanel'

const Home = () => {
  const { t, i18n } = useTranslation()
  const { currentUser } = useAuth()
  const isRTL = i18n.language === 'ar'
  const [mockProducts] = useState([
    { id: '1', title: 'Elden Ring', platform: 'PC', genre: 'RPG', price: 4999, rating: 4.8, totalSales: 850, featured: true, developer: 'FromSoftware', publisher: 'Bandai Namco', createdAt: new Date().toISOString() },
    { id: '2', title: 'Baldur\'s Gate 3', platform: 'PC', genre: 'RPG', price: 5999, rating: 4.9, totalSales: 920, featured: true, developer: 'Larian Studios', publisher: 'Larian', createdAt: new Date().toISOString() },
    { id: '3', title: 'Starfield', platform: 'Xbox', genre: 'Action-RPG', price: 6999, rating: 4.5, totalSales: 720, featured: true, developer: 'Bethesda', publisher: 'Microsoft', createdAt: new Date().toISOString() },
    { id: '4', title: 'Final Fantasy XVI', platform: 'PlayStation', genre: 'RPG', price: 6999, rating: 4.7, totalSales: 680, featured: true, developer: 'Square Enix', publisher: 'Square Enix', createdAt: new Date().toISOString() },
    { id: '5', title: 'Zelda: Tears of the Kingdom', platform: 'Nintendo', genre: 'Adventure', price: 4799, rating: 4.9, totalSales: 1150, featured: true, developer: 'Nintendo', publisher: 'Nintendo', createdAt: new Date().toISOString() },
    { id: '6', title: 'Cyberpunk 2077', platform: 'PC', genre: 'Action-RPG', price: 3999, rating: 4.6, totalSales: 1200, featured: false, developer: 'CD Projekt Red', publisher: 'CD Projekt', createdAt: new Date().toISOString() },
    { id: '7', title: 'Alan Wake 2', platform: 'PlayStation', genre: 'Thriller', price: 4499, rating: 4.4, totalSales: 450, featured: false, developer: 'Remedy', publisher: 'Epic Games', createdAt: new Date().toISOString() },
    { id: '8', title: 'Fortnite Chapter 5', platform: 'PC', genre: 'Battle Royale', price: 0, rating: 4.3, totalSales: 2500, featured: false, developer: 'Epic Games', publisher: 'Epic Games', createdAt: new Date().toISOString() },
  ])

  const platforms = [
    { name: 'PC', emoji: '🖥️', games: 5000 },
    { name: 'PlayStation', emoji: '🎮', games: 1200 },
    { name: 'Xbox', emoji: '📦', games: 900 },
    { name: 'Nintendo', emoji: '🕹️', games: 450 },
  ]

  const features = [
    { title: 'Fast Delivery', description: 'Get your keys instantly', emoji: '⚡' },
    { title: 'Secure Payment', description: 'Multiple payment methods', emoji: '🔒' },
    { title: '24/7 Support', description: 'AI chatbot assistance', emoji: '💬' },
    { title: 'Best Prices', description: 'Competitive pricing in DZD', emoji: '💰' },
  ]

  return (
    <div className="min-h-screen" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-secondary via-neutral-800 to-secondary text-highlight py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="gradient-text">⚡ Welcome to Keyzaar</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              {t('common.loading') === 'جاري التحميل...'
                ? 'مفتاحك إلى عالم الألعاب'
                : t('common.loading') === 'Chargement...'
                ? 'Votre clé pour le monde du jeu'
                : 'Your Key to the Gaming World'}
            </p>
            <p className="text-lg md:text-xl mb-8 text-gray-400 max-w-2xl mx-auto">
              {t('common.language') === 'اللغة'
                ? 'اشتري مفاتيح تفعيل الألعاب بأسعار محلية وتوصيل فوري'
                : t('common.language') === 'Langue'
                ? 'Achetez des clés d\'activation de jeux à des prix locaux avec livraison instantanée'
                : 'Buy game activation keys at local prices with instant delivery'}
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link
                to={currentUser ? '/products' : '/signup'}
                className="px-8 py-4 bg-gradient text-white font-bold rounded-lg hover:shadow-lg transition transform hover:scale-105"
              >
                {currentUser ? 'Start Shopping' : 'Get Started'}
              </Link>
              <Link
                to="/products"
                className="px-8 py-4 border-2 border-accent text-accent font-bold rounded-lg hover:bg-accent hover:text-secondary transition"
              >
                Browse Games
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="py-16 md:py-24 bg-highlight">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl font-bold text-center mb-12 gradient-text"
          >
            Available Platforms
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {platforms.map((platform, index) => (
              <motion.div
                key={platform.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-secondary text-highlight p-8 rounded-xl text-center hover:shadow-lg hover:scale-105 transition cursor-pointer"
              >
                <div className="text-6xl mb-4">{platform.emoji}</div>
                <h3 className="text-2xl font-bold mb-2">{platform.name}</h3>
                <p className="text-accent text-sm">{platform.games.toLocaleString()} games</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recommendations Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <RecommendationPanel
            products={mockProducts}
            type={currentUser ? 'personalized' : 'trending'}
            limit={6}
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-4xl font-bold text-center mb-12 gradient-text"
          >
            Why Choose Keyzaar?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white bg-opacity-10 border border-accent border-opacity-30 rounded-xl p-8 text-center text-highlight hover:border-accent hover:shadow-lg transition"
              >
                <div className="text-5xl mb-4">{feature.emoji}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-300">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
          >
            <h2 className="text-4xl font-bold mb-6">Ready to Game?</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
              Join thousands of Algerian gamers enjoying instant access to your favorite games at competitive prices.
            </p>
            <Link
              to={currentUser ? '/products' : '/signup'}
              className="inline-block px-8 py-4 bg-secondary text-accent font-bold rounded-lg hover:shadow-lg transition transform hover:scale-105"
            >
              {currentUser ? 'Browse Now' : 'Sign Up Free'}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home
