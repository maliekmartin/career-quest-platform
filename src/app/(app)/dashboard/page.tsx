'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Briefcase, TrendingUp, Calendar, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface JobStats {
  totalJobs: number
  jobsByStatus: {
    green: number
    yellow: number
    red: number
  }
  thisWeekJobs: number
  responseRate: number
  appliedJobs: number
  interviewsScheduled: number
}

export default function DashboardPage() {
  const [stats, setStats] = useState<JobStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const res = await fetch('/api/jobs/stats')
      if (res.ok) {
        const data = await res.json()
        setStats(data)
      }
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="p-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Track your job search progress</p>
        </div>
        <Link href="/job-tracker?action=add">
          <Button className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Job
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Total Jobs */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Briefcase className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-sm font-medium text-gray-600">Total Jobs</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats?.totalJobs || 0}</p>
          <p className="text-xs text-gray-500 mt-1">Tracked applications</p>
        </div>

        {/* This Week */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-100 rounded-lg">
              <Calendar className="w-5 h-5 text-green-600" />
            </div>
            <h3 className="text-sm font-medium text-gray-600">This Week</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats?.thisWeekJobs || 0}</p>
          <p className="text-xs text-gray-500 mt-1">Applications sent</p>
        </div>

        {/* Response Rate */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-100 rounded-lg">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <h3 className="text-sm font-medium text-gray-600">Response Rate</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats?.responseRate || 0}%</p>
          <p className="text-xs text-gray-500 mt-1">
            {stats?.interviewsScheduled || 0} interviews / {stats?.appliedJobs || 0} applied
          </p>
        </div>

        {/* Active Jobs */}
        <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Briefcase className="w-5 h-5 text-yellow-600" />
            </div>
            <h3 className="text-sm font-medium text-gray-600">Active</h3>
          </div>
          <p className="text-3xl font-bold text-gray-900">{stats?.jobsByStatus.green || 0}</p>
          <p className="text-xs text-gray-500 mt-1">
            {stats?.jobsByStatus.yellow || 0} need attention
          </p>
        </div>
      </div>

      {/* Pipeline Breakdown */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Pipeline</h3>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-sm font-medium text-gray-700">Active</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats?.jobsByStatus.green || 0}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <span className="text-sm font-medium text-gray-700">Needs Attention</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats?.jobsByStatus.yellow || 0}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-sm font-medium text-gray-700">Closed</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">{stats?.jobsByStatus.red || 0}</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          <Link href="/job-tracker">
            <Button variant="outline" className="flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              View All Jobs
            </Button>
          </Link>
          <Link href="/ai-coach">
            <Button variant="outline" className="flex items-center gap-2">
              <span className="w-4 h-4">💬</span>
              AI Coach
            </Button>
          </Link>
          <Link href="/settings">
            <Button variant="outline" className="flex items-center gap-2">
              <span className="w-4 h-4">⚙️</span>
              Settings
            </Button>
          </Link>
        </div>
      </div>

      {/* Welcome Message */}
      {stats?.totalJobs === 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Welcome to Career Forward!</h3>
          <p className="text-blue-800 mb-4">
            Start tracking your job applications to stay organized and increase your success rate.
          </p>
          <Link href="/job-tracker?action=add">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Add Your First Job
            </Button>
          </Link>
        </div>
      )}
    </div>
  )
}
