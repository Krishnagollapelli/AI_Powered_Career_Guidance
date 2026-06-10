'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Users, GraduationCap, Briefcase, RefreshCw, ArrowLeft, Shield, Calendar, Mail, User } from 'lucide-react'

export default function AdminDashboard() {
  const router = useRouter()
  const [users, setUsers] = useState([])
  const [metrics, setMetrics] = useState({
    total: 0,
    students: 0,
    working: 0,
    careerChange: 0
  })

  useEffect(() => {
    loadUsers()
  }, [])

  const loadUsers = () => {
    if (typeof window !== 'undefined') {
      const storedUsers = JSON.parse(localStorage.getItem('users') || '[]')
      setUsers(storedUsers)
      
      // Calculate metrics
      const total = storedUsers.length
      const students = storedUsers.filter(u => u.currentStatus === 'student').length
      const working = storedUsers.filter(u => u.currentStatus === 'working').length
      const careerChange = storedUsers.filter(u => u.currentStatus === 'career_change' || u.currentStatus === 'unemployed').length

      setMetrics({ total, students, working, careerChange })
    }
  }

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 'student':
        return 'bg-blue-100 text-blue-800'
      case 'working':
        return 'bg-green-100 text-green-800'
      case 'career_change':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const formatStatus = (status) => {
    if (!status) return 'N/A'
    return status.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => router.push('/')}
          className="group mb-8 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </button>

        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-purple-50 border border-purple-200 text-purple-800 px-4 py-1.5 rounded-full text-sm font-semibold mb-3">
              <Shield size={16} className="text-purple-600" />
              Administrative Portal
            </div>
            <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              Admin Dashboard
            </h1>
            <p className="text-gray-600 mt-1">
              Monitor user signups, onboarding metrics, and general system activities.
            </p>
          </div>

          <button
            onClick={loadUsers}
            className="self-start sm:self-center inline-flex items-center gap-2 bg-white hover:bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-lg shadow-sm font-semibold text-gray-700 transition-colors active:scale-95"
          >
            <RefreshCw size={16} />
            Refresh Data
          </button>
        </div>

        {/* Metrics Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Registrations', value: metrics.total, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Students', value: metrics.students, icon: GraduationCap, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Working Professionals', value: metrics.working, icon: Briefcase, color: 'text-amber-600', bg: 'bg-amber-50' },
            { label: 'Job Seekers & Changers', value: metrics.careerChange, icon: RefreshCw, color: 'text-purple-600', bg: 'bg-purple-50' }
          ].map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex items-center justify-between"
            >
              <div>
                <span className="text-sm font-medium text-gray-500 block mb-1">{card.label}</span>
                <span className="text-3xl font-bold text-gray-900">{card.value}</span>
              </div>
              <div className={`w-12 h-12 rounded-lg ${card.bg} flex items-center justify-center`}>
                <card.icon className={`w-6 h-6 ${card.color}`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Users Table Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden"
        >
          <div className="px-6 py-5 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <Users className="text-blue-600" size={20} />
              Registered Users ({users.length})
            </h2>
          </div>

          <div className="overflow-x-auto">
            {users.length === 0 ? (
              <div className="p-12 text-center text-gray-500">
                <Users className="mx-auto w-12 h-12 text-gray-300 mb-4" />
                <p className="font-medium text-lg">No registered users found</p>
                <p className="text-sm mt-1">Users will appear here once they create accounts through the portal.</p>
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase bg-gray-50/50">
                    <th className="px-6 py-4">User Details</th>
                    <th className="px-6 py-4">Contact</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Onboarding Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                            {(u.fullName || 'U').charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="font-bold text-gray-900 flex items-center gap-1.5">
                              {u.fullName || 'Anonymous User'}
                            </div>
                            <span className="text-xs text-gray-400">ID: {u.id}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="flex items-center gap-1 text-gray-900 font-medium">
                            <Mail size={13} className="text-gray-400" />
                            {u.email}
                          </span>
                          {u.phone && (
                            <span className="text-xs text-gray-500 mt-0.5">
                              📞 {u.phone}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusBadgeColor(u.currentStatus)}`}>
                          {formatStatus(u.currentStatus)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500">
                        <span className="flex items-center gap-1">
                          <Calendar size={13} className="text-gray-400" />
                          {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'N/A'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
