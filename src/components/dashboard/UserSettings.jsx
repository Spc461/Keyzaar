import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useAuth } from '../../context/AuthContext'

const UserSettings = () => {
  const { t, i18n } = useTranslation()
  const { currentUser } = useAuth()
  const [language, setLanguage] = useState(i18n.language)
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [emailUpdates, setEmailUpdates] = useState(true)
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false)
  const [savedMessage, setSavedMessage] = useState('')

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage)
    i18n.changeLanguage(newLanguage)
    localStorage.setItem('language', newLanguage)
    document.documentElement.lang = newLanguage
    document.documentElement.dir = newLanguage === 'ar' ? 'rtl' : 'ltr'

    setSavedMessage(t('dashboard.settingsSaved') || 'Settings saved!')
    setTimeout(() => setSavedMessage(''), 3000)
  }

  const handleSavePreferences = () => {
    localStorage.setItem(
      'keyzaar_preferences',
      JSON.stringify({
        notificationsEnabled,
        emailUpdates,
        twoFactorEnabled,
      })
    )
    setSavedMessage(t('dashboard.settingsSaved') || 'Settings saved!')
    setTimeout(() => setSavedMessage(''), 3000)
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800">{t('dashboard.settings') || 'Settings'}</h2>
        <p className="text-gray-600 text-sm mt-1">
          {t('dashboard.manageYourAccount') || 'Manage your account and preferences'}
        </p>
      </div>

      {/* Saved Message */}
      {savedMessage && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="bg-green-50 border-2 border-green-200 text-green-700 px-4 py-3 rounded-lg font-semibold"
        >
          ✓ {savedMessage}
        </motion.div>
      )}

      {/* Account Information Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-lg shadow p-6 space-y-4"
      >
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          👤 {t('dashboard.accountInformation') || 'Account Information'}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4 border-b">
          <div>
            <p className="text-sm text-gray-500">{t('dashboard.displayName') || 'Display Name'}</p>
            <p className="font-bold text-gray-800">{currentUser?.displayName || 'Not set'}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">{t('dashboard.email') || 'Email'}</p>
            <p className="font-bold text-gray-800 break-all">{currentUser?.email}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">{t('dashboard.emailVerified') || 'Email Verified'}</p>
            <p className="font-bold text-gray-800">
              {currentUser?.emailVerified ? (
                <span className="text-green-600">✓ {t('dashboard.verified') || 'Verified'}</span>
              ) : (
                <span className="text-yellow-600">⚠️ {t('dashboard.unverified') || 'Unverified'}</span>
              )}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500">{t('dashboard.accountCreated') || 'Account Created'}</p>
            <p className="font-bold text-gray-800">
              {currentUser?.metadata?.creationTime
                ? new Date(currentUser.metadata.creationTime).toLocaleDateString()
                : 'Unknown'}
            </p>
          </div>
        </div>

        {/* Edit Account Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-primary text-highlight px-4 py-2 rounded-lg font-bold hover:bg-opacity-90 transition"
        >
          ✎ {t('dashboard.editProfile') || 'Edit Profile'}
        </motion.button>
      </motion.div>

      {/* Language Preferences Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-white rounded-lg shadow p-6 space-y-4"
      >
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          🌐 {t('dashboard.language') || 'Language'}
        </h3>

        <p className="text-gray-600 text-sm">
          {t('dashboard.chooseYourPreferredLanguage') || 'Choose your preferred language for the platform'}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { code: 'ar', name: 'العربية', flag: '🇸🇦' },
            { code: 'fr', name: 'Français', flag: '🇫🇷' },
            { code: 'en', name: 'English', flag: '🇬🇧' },
          ].map(lang => (
            <motion.button
              key={lang.code}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleLanguageChange(lang.code)}
              className={`p-4 rounded-lg border-2 transition font-bold text-center ${
                language === lang.code
                  ? 'bg-primary text-highlight border-primary'
                  : 'bg-gray-50 text-gray-700 border-gray-300 hover:border-primary'
              }`}
            >
              <span className="text-2xl block mb-2">{lang.flag}</span>
              {lang.name}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Notification Preferences Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-lg shadow p-6 space-y-4"
      >
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          🔔 {t('dashboard.notificationPreferences') || 'Notification Preferences'}
        </h3>

        <p className="text-gray-600 text-sm">
          {t('dashboard.controlNotifications') || 'Control how you receive notifications and updates'}
        </p>

        {/* Push Notifications */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div>
            <p className="font-bold text-gray-800">{t('dashboard.pushNotifications') || 'Push Notifications'}</p>
            <p className="text-sm text-gray-600">
              {t('dashboard.receivePushNotifications') || 'Get notified about orders and updates'}
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={notificationsEnabled}
              onChange={e => setNotificationsEnabled(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
          </label>
        </div>

        {/* Email Updates */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div>
            <p className="font-bold text-gray-800">{t('dashboard.emailUpdates') || 'Email Updates'}</p>
            <p className="text-sm text-gray-600">
              {t('dashboard.receiveEmailUpdates') || 'Get emails about promotions and new games'}
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={emailUpdates}
              onChange={e => setEmailUpdates(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
          </label>
        </div>
      </motion.div>

      {/* Security Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="bg-white rounded-lg shadow p-6 space-y-4"
      >
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          🔒 {t('dashboard.security') || 'Security'}
        </h3>

        {/* Two-Factor Authentication */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div>
            <p className="font-bold text-gray-800">
              {t('dashboard.twoFactorAuth') || 'Two-Factor Authentication'}
            </p>
            <p className="text-sm text-gray-600">
              {t('dashboard.addExtraSecurityLayer') || 'Add an extra security layer to your account'}
            </p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={twoFactorEnabled}
              onChange={e => setTwoFactorEnabled(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
          </label>
        </div>

        {/* Change Password */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-bold hover:bg-gray-200 transition"
        >
          🔑 {t('dashboard.changePassword') || 'Change Password'}
        </motion.button>
      </motion.div>

      {/* Save Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleSavePreferences}
        className="w-full bg-primary text-highlight px-6 py-3 rounded-lg font-bold text-lg hover:bg-opacity-90 transition"
      >
        💾 {t('dashboard.saveSettings') || 'Save All Settings'}
      </motion.button>
    </motion.div>
  )
}

export default UserSettings
