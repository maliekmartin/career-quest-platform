"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Users,
  UserCheck,
  FileText,
  Settings,
  BarChart3,
  Mail,
  Shield,
  Database,
  Activity,
  TrendingUp,
  Clock,
  AlertCircle,
} from "lucide-react";

export default function CFAdminDashboard() {
  // Mock stats - replace with actual data from your backend
  const stats = {
    totalUsers: 1247,
    waitlistUsers: 423,
    activeCoaches: 15,
    totalJobs: 8932,
    newSignupsToday: 34,
    activeApplications: 567,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-purple-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-400 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">CF Admin</h1>
                <p className="text-sm text-gray-500">Career Forward Dashboard</p>
              </div>
            </div>
            <Link
              href="/"
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Back to Site
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h2>
          <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-sm text-gray-600 mb-1">Total Users</p>
            <p className="text-3xl font-bold text-gray-900">{stats.totalUsers.toLocaleString()}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-purple-600" />
              </div>
              <Clock className="w-5 h-5 text-amber-500" />
            </div>
            <p className="text-sm text-gray-600 mb-1">Waitlist Users</p>
            <p className="text-3xl font-bold text-gray-900">{stats.waitlistUsers.toLocaleString()}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <UserCheck className="w-6 h-6 text-emerald-600" />
              </div>
              <Activity className="w-5 h-5 text-emerald-500" />
            </div>
            <p className="text-sm text-gray-600 mb-1">Active Coaches</p>
            <p className="text-3xl font-bold text-gray-900">{stats.activeCoaches}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-rose-600" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-sm text-gray-600 mb-1">New Signups Today</p>
            <p className="text-3xl font-bold text-gray-900">{stats.newSignupsToday}</p>
          </motion.div>
        </div>

        {/* Admin Sections */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Waitlist Management */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-purple-600 to-purple-400 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all cursor-pointer group"
          >
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Mail className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Waitlist Management</h3>
            <p className="text-white/90 mb-6">
              View, export, and manage {stats.waitlistUsers} waitlist signups
            </p>
            <div className="flex items-center gap-2 text-white font-semibold">
              <span>Manage Waitlist</span>
              <TrendingUp className="w-5 h-5" />
            </div>
          </motion.div>

          {/* User Management */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all cursor-pointer group"
          >
            <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Users className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">User Management</h3>
            <p className="text-gray-600 mb-6">
              Manage job seekers, coaches, and admin accounts
            </p>
            <div className="flex items-center gap-2 text-blue-600 font-semibold">
              <span>View Users</span>
              <TrendingUp className="w-5 h-5" />
            </div>
          </motion.div>

          {/* Content Management */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all cursor-pointer group"
          >
            <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <FileText className="w-7 h-7 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Content Management</h3>
            <p className="text-gray-600 mb-6">
              Edit FAQs, blog posts, and platform content
            </p>
            <div className="flex items-center gap-2 text-emerald-600 font-semibold">
              <span>Manage Content</span>
              <TrendingUp className="w-5 h-5" />
            </div>
          </motion.div>

          {/* Analytics */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all cursor-pointer group"
          >
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <BarChart3 className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Analytics & Reports</h3>
            <p className="text-white/90 mb-6">
              View platform metrics, user engagement, and growth
            </p>
            <div className="flex items-center gap-2 text-white font-semibold">
              <span>View Analytics</span>
              <TrendingUp className="w-5 h-5" />
            </div>
          </motion.div>

          {/* Database */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all cursor-pointer group"
          >
            <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Database className="w-7 h-7 text-amber-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Database Management</h3>
            <p className="text-gray-600 mb-6">
              View and manage platform data and backups
            </p>
            <div className="flex items-center gap-2 text-amber-600 font-semibold">
              <span>Manage Data</span>
              <TrendingUp className="w-5 h-5" />
            </div>
          </motion.div>

          {/* Settings */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all cursor-pointer group"
          >
            <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Settings className="w-7 h-7 text-gray-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">System Settings</h3>
            <p className="text-gray-600 mb-6">
              Configure platform settings and integrations
            </p>
            <div className="flex items-center gap-2 text-gray-600 font-semibold">
              <span>View Settings</span>
              <TrendingUp className="w-5 h-5" />
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h3>
          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-medium">
              Export Waitlist
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Add New User
            </button>
            <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-medium">
              Send Announcement
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium">
              View Logs
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
