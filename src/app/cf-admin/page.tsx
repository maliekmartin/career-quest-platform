"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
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
  Download,
  Calendar,
  MapPin,
  DollarSign,
  Briefcase,
} from "lucide-react";

interface WaitlistEntry {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  region: string;
  referralCode: string;
  referredBy: string | null;
  status: string;
  createdAt: string;
}

interface WaitlistData {
  entries: WaitlistEntry[];
  stats: {
    total: number;
    today: number;
    last7Days: number;
    referrals: number;
    byStatus: Record<string, number>;
  };
}

interface PlatformStats {
  users: {
    total: number;
    today: number;
    thisWeek: number;
    thisMonth: number;
    byRole: Record<string, number>;
  };
  jobApplications: {
    total: number;
    thisWeek: number;
    byStatus: Record<string, number>;
  };
  contacts: {
    total: number;
    unresponded: number;
    thisWeek: number;
  };
  pricingLeads: {
    total: number;
    thisWeek: number;
  };
  successStories: {
    total: number;
  };
  waitlist: {
    total: number;
  };
}

export default function CFAdminDashboard() {
  const [waitlistData, setWaitlistData] = useState<WaitlistData | null>(null);
  const [platformStats, setPlatformStats] = useState<PlatformStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const [waitlistRes, statsRes] = await Promise.all([
        fetch("/api/cf-admin/waitlist"),
        fetch("/api/cf-admin/stats"),
      ]);

      const [waitlistResult, statsResult] = await Promise.all([
        waitlistRes.json(),
        statsRes.json(),
      ]);

      if (waitlistResult.success) {
        setWaitlistData(waitlistResult.data);
      }

      if (statsResult.success) {
        setPlatformStats(statsResult.data);
      }

      if (!waitlistResult.success && !statsResult.success) {
        setError("Failed to load dashboard data");
      }
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
      setError("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  const exportToCSV = () => {
    if (!waitlistData) return;

    const headers = ["First Name", "Last Name", "Email", "Region", "Referral Code", "Referred By", "Status", "Created At"];
    const rows = waitlistData.entries.map((entry) => [
      entry.firstName,
      entry.lastName,
      entry.email,
      entry.region,
      entry.referralCode,
      entry.referredBy || "Direct",
      entry.status,
      new Date(entry.createdAt).toLocaleString(),
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `waitlist-export-${new Date().toISOString().split("T")[0]}.csv`;
    link.click();
  };

  const formatRegion = (region: string) => {
    if (region === "international") {
      return "🌍 International";
    }
    const regionMap: Record<string, string> = {
      northeast: "Northeast",
      southeast: "Southeast",
      midwest: "Midwest",
      southwest: "Southwest",
      northwest: "Northwest",
      south: "South",
      mountain: "Mountain",
      pacific: "Pacific",
    };
    return regionMap[region] || region;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "PENDING":
        return "bg-amber-100 text-amber-700";
      case "APPROVED":
        return "bg-green-100 text-green-700";
      case "CONTACTED":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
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
        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-gray-600">Loading waitlist data...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
            <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-red-900 mb-2">Error Loading Data</h3>
            <p className="text-red-700">{error}</p>
            <button
              onClick={fetchWaitlistData}
              className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {/* Dashboard Content */}
        {!loading && !error && waitlistData && (
          <>
            {/* Stats Overview */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Waitlist Dashboard</h2>
                  <p className="text-gray-600">Real-time registrant information</p>
                </div>
                <button
                  onClick={exportToCSV}
                  className="flex items-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors font-semibold shadow-lg"
                >
                  <Download className="w-5 h-5" />
                  Export CSV
                </button>
              </div>
            </div>

            {/* Platform Stats Grid */}
            {platformStats && (
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Platform Overview</h3>
                <div className="grid md:grid-cols-4 gap-6 mb-8">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-br from-blue-600 to-blue-400 rounded-2xl p-6 shadow-xl text-white"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <p className="text-sm text-white/80 mb-1">Registered Users</p>
                    <p className="text-3xl font-bold">{platformStats.users.total.toLocaleString()}</p>
                    <p className="text-xs text-white/70 mt-2">+{platformStats.users.thisWeek} this week</p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-gradient-to-br from-emerald-600 to-emerald-400 rounded-2xl p-6 shadow-xl text-white"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                        <Briefcase className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <p className="text-sm text-white/80 mb-1">Job Applications</p>
                    <p className="text-3xl font-bold">{platformStats.jobApplications.total.toLocaleString()}</p>
                    <p className="text-xs text-white/70 mt-2">+{platformStats.jobApplications.thisWeek} this week</p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-gradient-to-br from-amber-600 to-amber-400 rounded-2xl p-6 shadow-xl text-white"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                        <Mail className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <p className="text-sm text-white/80 mb-1">Contact Messages</p>
                    <p className="text-3xl font-bold">{platformStats.contacts.total.toLocaleString()}</p>
                    <p className="text-xs text-white/70 mt-2">{platformStats.contacts.unresponded} pending</p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-gradient-to-br from-rose-600 to-rose-400 rounded-2xl p-6 shadow-xl text-white"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                        <DollarSign className="w-6 h-6 text-white" />
                      </div>
                    </div>
                    <p className="text-sm text-white/80 mb-1">Pricing Leads</p>
                    <p className="text-3xl font-bold">{platformStats.pricingLeads.total.toLocaleString()}</p>
                    <p className="text-xs text-white/70 mt-2">+{platformStats.pricingLeads.thisWeek} this week</p>
                  </motion.div>
                </div>
              </div>
            )}

            {/* Waitlist Stats Grid */}
            <h3 className="text-xl font-bold text-gray-900 mb-4">Waitlist Details</h3>
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-500" />
                </div>
                <p className="text-sm text-gray-600 mb-1">Total Registrations</p>
                <p className="text-3xl font-bold text-gray-900">{waitlistData.stats.total.toLocaleString()}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-green-600" />
                  </div>
                  <Clock className="w-5 h-5 text-amber-500" />
                </div>
                <p className="text-sm text-gray-600 mb-1">New Today</p>
                <p className="text-3xl font-bold text-gray-900">{waitlistData.stats.today}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                    <Activity className="w-6 h-6 text-purple-600" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-500" />
                </div>
                <p className="text-sm text-gray-600 mb-1">Last 7 Days</p>
                <p className="text-3xl font-bold text-gray-900">{waitlistData.stats.last7Days}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center">
                    <UserCheck className="w-6 h-6 text-rose-600" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-500" />
                </div>
                <p className="text-sm text-gray-600 mb-1">Via Referral</p>
                <p className="text-3xl font-bold text-gray-900">{waitlistData.stats.referrals}</p>
              </motion.div>
            </div>

            {/* Waitlist Table */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900">All Registrations</h3>
                <p className="text-gray-600 mt-1">{waitlistData.entries.length} total entries</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Email
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Region
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Referral Code
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Referred By
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Registered
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {waitlistData.entries.map((entry, index) => (
                      <tr key={entry.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="font-medium text-gray-900">
                            {entry.firstName} {entry.lastName}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <a
                            href={`mailto:${entry.email}`}
                            className="text-blue-600 hover:text-blue-800 hover:underline"
                          >
                            {entry.email}
                          </a>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2 text-gray-700">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            {formatRegion(entry.region)}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <code className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-sm font-mono">
                            {entry.referralCode}
                          </code>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {entry.referredBy ? (
                            <code className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-mono">
                              {entry.referredBy}
                            </code>
                          ) : (
                            <span className="text-gray-400">Direct</span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(entry.status)}`}>
                            {entry.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {new Date(entry.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
