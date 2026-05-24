"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Clock, MapPin, DollarSign } from "lucide-react";

type JobStatus = "active" | "interview" | "offer";

interface DemoJob {
  id: number;
  company: string;
  role: string;
  status: JobStatus;
  appliedDate: string;
  nextAction: string;
  salary: string;
  location: string;
  stoplight: "green" | "yellow" | "red";
  daysAgo: number;
}

const demoJobs: DemoJob[] = [
  {
    id: 1,
    company: "TechCorp",
    role: "Senior Product Manager",
    status: "interview",
    appliedDate: "May 15, 2026",
    nextAction: "2nd interview Friday",
    salary: "$120K-$150K",
    location: "Seattle, WA",
    stoplight: "green",
    daysAgo: 8,
  },
  {
    id: 2,
    company: "Innovate Labs",
    role: "UX Designer",
    status: "offer",
    appliedDate: "May 10, 2026",
    nextAction: "Offer received",
    salary: "$95K-$115K",
    location: "Remote",
    stoplight: "green",
    daysAgo: 13,
  },
  {
    id: 3,
    company: "StartUp Inc",
    role: "Marketing Manager",
    status: "active",
    appliedDate: "May 18, 2026",
    nextAction: "Follow up in 3 days",
    salary: "$85K-$105K",
    location: "Portland, OR",
    stoplight: "yellow",
    daysAgo: 5,
  },
];

export function JobTrackerDemo() {
  const [selectedJob, setSelectedJob] = useState<number | null>(1);
  const [filter, setFilter] = useState<JobStatus | "all">("all");

  const filteredJobs = filter === "all"
    ? demoJobs
    : demoJobs.filter(job => job.status === filter);

  const stats = {
    total: demoJobs.length,
    active: demoJobs.filter(j => j.status === "active").length,
    interview: demoJobs.filter(j => j.status === "interview").length,
    offer: demoJobs.filter(j => j.status === "offer").length,
  };

  const statusColors = {
    active: "text-blue-600 bg-blue-50 border-blue-200",
    interview: "text-amber-600 bg-amber-50 border-amber-200",
    offer: "text-emerald-600 bg-emerald-50 border-emerald-200",
  };

  const stoplightColors = {
    green: "bg-emerald-500",
    yellow: "bg-amber-500",
    red: "bg-red-500",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative w-full"
    >
      {/* Clean container */}
      <div className="relative bg-white rounded-2xl border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Active Applications</h3>
              <p className="text-sm text-gray-500 mt-0.5">{stats.total} jobs tracked</p>
            </div>

            {/* Filter tabs */}
            <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
              {[
                { id: "all", label: "All" },
                { id: "active", label: "Applied" },
                { id: "interview", label: "Interview" },
                { id: "offer", label: "Offer" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id as JobStatus | "all")}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                    filter === tab.id
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Job list */}
        <div className="divide-y divide-gray-100 min-h-[540px]">
          <AnimatePresence mode="popLayout">
            {filteredJobs.map((job) => (
              <motion.div
                key={job.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedJob(selectedJob === job.id ? null : job.id)}
                className={`p-6 cursor-pointer transition-colors ${
                  selectedJob === job.id ? 'bg-gray-50' : 'hover:bg-gray-50/50'
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Stoplight indicator */}
                  <div className="pt-1">
                    <div className={`w-2 h-2 rounded-full ${stoplightColors[job.stoplight]}`} />
                  </div>

                  {/* Job info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 text-base mb-1">{job.role}</h4>
                        <p className="text-sm text-gray-600">{job.company}</p>
                      </div>

                      <span className={`px-2.5 py-1 text-xs font-medium rounded-md border ${statusColors[job.status]}`}>
                        {job.status === "offer" ? "Offer" : job.status === "interview" ? "Interview" : "Applied"}
                      </span>
                    </div>

                    {/* Meta info */}
                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{job.daysAgo}d ago</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <DollarSign className="w-3.5 h-3.5" />
                        <span>{job.salary}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{job.location}</span>
                      </div>
                    </div>

                    {/* Next action */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                        <span className="text-gray-700 font-medium">{job.nextAction}</span>
                      </div>

                      {job.stoplight === "green" && (
                        <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-medium">
                          <TrendingUp className="w-3.5 h-3.5" />
                          <span>Strong match</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Footer CTA */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Track up to <span className="font-semibold text-gray-900">25 jobs free</span>
            </p>
            <Link href="/waitlist" className="px-4 py-2 bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium rounded-lg transition-colors inline-block">
              Start tracking
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
