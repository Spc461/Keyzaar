import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'

const SupportTickets = () => {
  const { t } = useTranslation()
  const [activeView, setActiveView] = useState('list')
  const [tickets, setTickets] = useState([])
  const [formData, setFormData] = useState({
    subject: '',
    priority: 'medium',
    message: '',
  })
  const [showForm, setShowForm] = useState(false)
  const [selectedTicket, setSelectedTicket] = useState(null)

  const priorityColors = {
    low: 'bg-blue-100 text-blue-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-orange-100 text-orange-800',
    urgent: 'bg-red-100 text-red-800',
  }

  const statusColors = {
    open: 'bg-blue-100 text-blue-800',
    in_progress: 'bg-yellow-100 text-yellow-800',
    resolved: 'bg-green-100 text-green-800',
    closed: 'bg-gray-100 text-gray-800',
  }

  const handleSubmitTicket = (e) => {
    e.preventDefault()
    if (!formData.subject.trim() || !formData.message.trim()) {
      alert(t('dashboard.fillAllFields') || 'Please fill all fields')
      return
    }

    const newTicket = {
      id: `TKT-${Date.now()}`,
      subject: formData.subject,
      priority: formData.priority,
      message: formData.message,
      status: 'open',
      createdAt: new Date().toISOString(),
      responses: [],
    }

    setTickets([newTicket, ...tickets])
    setFormData({ subject: '', priority: 'medium', message: '' })
    setShowForm(false)
  }

  const handleAddResponse = (ticketId, response) => {
    if (!response.trim()) return

    setTickets(
      tickets.map(ticket =>
        ticket.id === ticketId
          ? {
              ...ticket,
              responses: [
                ...ticket.responses,
                {
                  id: Date.now(),
                  message: response,
                  sender: 'user',
                  timestamp: new Date().toISOString(),
                },
              ],
            }
          : ticket
      )
    )
  }

  const getPriorityBadge = (priority) => (
    <span className={`px-3 py-1 rounded-full text-xs font-bold ${priorityColors[priority] || priorityColors.medium}`}>
      {priority.charAt(0).toUpperCase() + priority.slice(1)}
    </span>
  )

  const getStatusBadge = (status) => (
    <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusColors[status] || statusColors.open}`}>
      {status === 'in_progress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            💬 {t('dashboard.supportTickets') || 'Support Tickets'}
          </h2>
          <p className="text-gray-600 text-sm mt-1">
            {t('dashboard.ticketsCount') || 'Total Tickets'}: <span className="font-bold">{tickets.length}</span>
          </p>
        </div>
        {!showForm && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowForm(true)}
            className="bg-primary text-highlight px-6 py-2 rounded-lg font-bold hover:bg-opacity-90 transition"
          >
            + {t('dashboard.newTicket') || 'New Ticket'}
          </motion.button>
        )}
      </div>

      {/* New Ticket Form */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow p-6 space-y-4"
        >
          <h3 className="text-xl font-bold text-gray-800">{t('dashboard.createNewTicket') || 'Create New Support Ticket'}</h3>

          <form onSubmit={handleSubmitTicket} className="space-y-4">
            {/* Subject */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                {t('dashboard.subject') || 'Subject'} *
              </label>
              <input
                type="text"
                value={formData.subject}
                onChange={e => setFormData({ ...formData, subject: e.target.value })}
                placeholder={t('dashboard.subjectPlaceholder') || 'Brief description of your issue'}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
              />
            </div>

            {/* Priority */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                {t('dashboard.priority') || 'Priority'} *
              </label>
              <select
                value={formData.priority}
                onChange={e => setFormData({ ...formData, priority: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary"
              >
                <option value="low">{t('dashboard.low') || 'Low'}</option>
                <option value="medium">{t('dashboard.medium') || 'Medium'}</option>
                <option value="high">{t('dashboard.high') || 'High'}</option>
                <option value="urgent">{t('dashboard.urgent') || 'Urgent'}</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">
                {t('dashboard.message') || 'Message'} *
              </label>
              <textarea
                value={formData.message}
                onChange={e => setFormData({ ...formData, message: e.target.value })}
                placeholder={t('dashboard.messagePlaceholder') || 'Describe your issue in detail'}
                rows="4"
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary resize-none"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-2 pt-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="flex-1 bg-primary text-highlight py-2 rounded-lg font-bold hover:bg-opacity-90 transition"
              >
                {t('dashboard.submit') || 'Submit Ticket'}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                onClick={() => {
                  setShowForm(false)
                  setFormData({ subject: '', priority: 'medium', message: '' })
                }}
                className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg font-bold hover:bg-gray-200 transition"
              >
                {t('dashboard.cancel') || 'Cancel'}
              </motion.button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Tickets List */}
      {tickets.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 bg-white rounded-lg shadow"
        >
          <p className="text-gray-500 text-lg">💭 {t('dashboard.noTickets') || 'No support tickets yet'}</p>
          <p className="text-gray-400 text-sm mt-2">
            {t('dashboard.createFirstTicket') || 'Create your first support ticket to get help'}
          </p>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {tickets.map((ticket, index) => (
            <motion.div
              key={ticket.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedTicket(ticket.id === selectedTicket ? null : ticket.id)}
              className="bg-white rounded-lg shadow p-4 cursor-pointer hover:shadow-md transition"
            >
              {/* Ticket Header */}
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <p className="text-xs font-mono text-gray-500">{ticket.id}</p>
                    {getStatusBadge(ticket.status)}
                  </div>
                  <h3 className="font-bold text-gray-800 line-clamp-1">{ticket.subject}</h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {new Date(ticket.createdAt).toLocaleDateString()} {new Date(ticket.createdAt).toLocaleTimeString()}
                  </p>
                </div>
                <div className="flex flex-col gap-2 items-end flex-shrink-0">
                  {getPriorityBadge(ticket.priority)}
                  <span className="text-2xl">{selectedTicket === ticket.id ? '▼' : '▶'}</span>
                </div>
              </div>

              {/* Expanded Details */}
              {selectedTicket === ticket.id && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 pt-4 border-t border-gray-200 space-y-4"
                >
                  {/* Original Message */}
                  <div className="bg-gray-50 p-3 rounded">
                    <p className="text-sm text-gray-700">{ticket.message}</p>
                  </div>

                  {/* Responses */}
                  {ticket.responses.length > 0 && (
                    <div className="space-y-3">
                      <p className="text-sm font-bold text-gray-700">
                        {ticket.responses.length} {t('dashboard.response') || 'Response'}
                        {ticket.responses.length !== 1 ? 's' : ''}
                      </p>
                      {ticket.responses.map(response => (
                        <div
                          key={response.id}
                          className={`p-3 rounded ${
                            response.sender === 'user'
                              ? 'bg-blue-50 border-l-4 border-primary'
                              : 'bg-green-50 border-l-4 border-accent'
                          }`}
                        >
                          <p className="text-xs text-gray-500 mb-1">
                            {response.sender === 'user' ? 'You' : 'Support Team'} •{' '}
                            {new Date(response.timestamp).toLocaleDateString()}
                          </p>
                          <p className="text-sm text-gray-700">{response.message}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add Response */}
                  {ticket.status !== 'closed' && (
                    <div>
                      <AddResponseForm
                        onSubmit={(message) => handleAddResponse(ticket.id, message)}
                      />
                    </div>
                  )}
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  )
}

const AddResponseForm = ({ onSubmit }) => {
  const { t } = useTranslation()
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (message.trim()) {
      onSubmit(message)
      setMessage('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <textarea
        value={message}
        onChange={e => setMessage(e.target.value)}
        placeholder={t('dashboard.addResponse') || 'Add your response...'}
        rows="3"
        className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-primary resize-none text-sm"
      />
      <button
        type="submit"
        className="bg-primary text-highlight px-4 py-1.5 rounded font-bold text-sm hover:bg-opacity-90 transition"
      >
        {t('dashboard.sendResponse') || 'Send Response'}
      </button>
    </form>
  )
}

export default SupportTickets
