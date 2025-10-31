import React from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const Footer = () => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.language === 'ar'

  return (
    <footer className="bg-secondary text-highlight mt-auto" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-4">⚡ Keyzaar</h3>
            <p className="text-sm text-gray-300">{t('common.language')}: Your Key to the Gaming World</p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="hover:text-accent transition">f</a>
              <a href="#" className="hover:text-accent transition">𝕏</a>
              <a href="#" className="hover:text-accent transition">📷</a>
              <a href="#" className="hover:text-accent transition">▶️</a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold mb-4">Products</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-accent transition">PC Games</a></li>
              <li><a href="#" className="hover:text-accent transition">PlayStation</a></li>
              <li><a href="#" className="hover:text-accent transition">Xbox</a></li>
              <li><a href="#" className="hover:text-accent transition">Nintendo</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-accent transition">Help Center</a></li>
              <li><a href="#" className="hover:text-accent transition">Contact Us</a></li>
              <li><a href="#" className="hover:text-accent transition">FAQ</a></li>
              <li><a href="#" className="hover:text-accent transition">Refund Policy</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-accent transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-accent transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-accent transition">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-accent transition">Seller Terms</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-neutral-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; 2024 Keyzaar. All rights reserved.</p>
            <p>Made with ❤️ for Algerian Gamers</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
