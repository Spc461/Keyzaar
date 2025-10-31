import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useAdmin } from '../../context/AdminContext'

const UserManagement = () => {
  const { t } = useTranslation()
  const { users, banUser, unbanUser, changeUserRole } = useAdmin()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState('all')
  const [selectedUser, setSelectedUser] = useState(null)

  const filteredUsers = users.filter(u => {
    const matchesSearch = u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         u.displayName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = filterRole === 'all' || u.role === filterRole
    return matchesSearch && matchesRole
  })

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800">{t('admin.userManagement') || 'User Management'}</h2>
        <p className="text-gray-600 text-sm mt-1">
          {t('admin.manageUsers') || 'Manage users'}: <span className="font-bold">{users.length}</span>
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder={t('admin.searchUsers') || 'Search users...'}
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
        />
        <select
          value={filterRole}
          onChange={e => setFilterRole(e.target.value)}
          className="px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
        >
          <option value="all">{t('admin.allRoles') || 'All Roles'}</option>
          <option value="user">{t('admin.roleUser') || 'User'}</option>
          <option value="seller">{t('admin.roleSeller') || 'Seller'}</option>
          <option value="admin">{t('admin.roleAdmin') || 'Admin'}</option>
        </select>
      </div>

      {/* Users List */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">{t('admin.email') || 'Email'}</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">{t('admin.name') || 'Name'}</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">{t('admin.role') || 'Role'}</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">{t('admin.joined') || 'Joined'}</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-gray-700">{t('admin.actions') || 'Actions'}</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user, index) => (
              <motion.tr
                key={user.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="px-6 py-4 text-sm text-gray-700">{user.email}</td>
                <td className="px-6 py-4 font-semibold text-gray-800">{user.displayName}</td>
                <td className="px-6 py-4">
                  <select
                    value={user.role}
                    onChange={e => changeUserRole(user.id, e.target.value)}
                    className={`px-3 py-1 rounded text-xs font-bold text-white ${
                      user.role === 'admin' ? 'bg-red-500' :
                      user.role === 'seller' ? 'bg-blue-500' :
                      'bg-gray-500'
                    }`}
                  >
                    <option value="user">User</option>
                    <option value="seller">Seller</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{user.createdAt}</td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedUser(user)}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded text-xs font-bold hover:bg-gray-200 transition"
                    >
                      {t('admin.view') || 'View'}
                    </motion.button>
                    {user.banned ? (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => unbanUser(user.id)}
                        className="bg-green-100 text-green-700 px-3 py-1 rounded text-xs font-bold hover:bg-green-200 transition"
                      >
                        {t('admin.unban') || 'Unban'}
                      </motion.button>
                    ) : (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => banUser(user.id)}
                        className="bg-red-100 text-red-700 px-3 py-1 rounded text-xs font-bold hover:bg-red-200 transition"
                      >
                        {t('admin.ban') || 'Ban'}
                      </motion.button>
                    )}
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* User Detail Modal */}
      {selectedUser && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedUser(null)}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            onClick={e => e.stopPropagation()}
            className="bg-white rounded-lg max-w-md w-full p-6 space-y-4"
          >
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-bold text-gray-800">{selectedUser.displayName}</h3>
              <button
                onClick={() => setSelectedUser(null)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 bg-gray-50 p-4 rounded">
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="font-semibold text-gray-800">{selectedUser.email}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Role</p>
                <p className="font-semibold text-gray-800">{selectedUser.role}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Joined</p>
                <p className="font-semibold text-gray-800">{selectedUser.createdAt}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Last Activity</p>
                <p className="font-semibold text-gray-800">{selectedUser.lastActivity}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Orders</p>
                <p className="font-semibold text-gray-800">{selectedUser.ordersCount}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Total Spent</p>
                <p className="font-semibold text-gray-800">{selectedUser.totalSpent} DZD</p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedUser(null)}
              className="w-full bg-primary text-highlight py-2 rounded-lg font-bold hover:bg-opacity-90 transition"
            >
              {t('admin.close') || 'Close'}
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}

export default UserManagement
