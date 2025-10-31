import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import { SellerProvider } from './context/SellerContext'
import { AdminProvider } from './context/AdminContext'
import './i18n/i18n'
import './styles/globals.css'
import './styles/animations.css'
import './styles/theme.css'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <SellerProvider>
            <AdminProvider>
              <App />
            </AdminProvider>
          </SellerProvider>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  </React.StrictMode>,
)
