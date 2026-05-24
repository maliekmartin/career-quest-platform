"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Calendar, ExternalLink, Mail } from "lucide-react";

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
}

const demoJobs: DemoJob[] = [
  {
    id: 1,
    company: "TechCorp",
    role: "Senior Product Manager",
    status: "interview",
    appliedDate: "May 15, 2026",
    nextAction: "2nd interview on Friday",
    salary: "$120K-$150K",
    location: "Seattle, WA",
    stoplight: "green",
  },
  {
    id: 2,
    company: "Innovate Labs",
    role: "UX Designer",
    status: "offer",
    appliedDate: "May 10, 2026",
    nextAction: "Offer received - respond by Mon",
    salary: "$95K-$115K",
    location: "Remote",
    stoplight: "green",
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
  },
  {
    id: 4,
    company: "Digital Agency",
    role: "Content Strategist",
    status: "active",
    appliedDate: "May 12, 2026",
    nextAction: "Waiting for response",
    salary: "$75K-$90K",
    location: "Spokane, WA",
    stoplight: "yellow",
  },
  {
    id: 5,
    company: "Creative Co",
    role: "Brand Designer",
    status: "interview",
    appliedDate: "May 8, 2026",
    nextAction: "Phone screen scheduled",
    salary: "$80K-$100K",
    location: "Tacoma, WA",
    stoplight: "green",
  },
];

export function JobTrackerDemo() {
  const [selectedJob, setSelectedJob] = useState<number | null>(null);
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative w-full max-w-6xl mx-auto"
    >
      {/* Soft shadow container */}
      <div className="relative bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden">
        {/* Mock browser chrome */}
        <div className="flex items-center gap-2 px-5 py-3 bg-gray-50 border-b border-gray-200">
          <div className="w-3 h-3 rounded-full bg-gray-300" />
          <div className="w-3 h-3 rounded-full bg-gray-300" />
          <div className="w-3 h-3 rounded-full bg-gray-300" />
          <div className="ml-4 text-xs text-gray-500 font-medium">app.careerforward.io/job-tracker</div>
        </div>

        <div className="p-8 space-y-8">
          {/* Header with stats */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">Job Tracker</h3>
              <p className="text-sm text-gray-600">Manage your applications with stoplight status</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2.5 bg-gray-900 hover:bg-gray-800 text-white text-sm font-semibold rounded-full transition-all duration-300 shadow-md shadow-gray-900/10 hover:shadow-lg hover:shadow-gray-900/20 hover:scale-105">
              <Plus className="w-4 h-4" />
              Add Job
            </button>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "Total Jobs", value: stats.total, color: "purple" },
              { label: "Active", value: stats.active, color: "blue" },
              { label: "Interviews", value: stats.interview, color: "amber" },
              { label: "Offers", value: stats.offer, color: "emerald" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                className="bg-gray-50 rounded-2xl p-5 border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-300"
              >
                <div className={`text-3xl font-bold mb-1 ${
                  stat.color === "purple" ? "text-purple-600" :
                  stat.color === "blue" ? "text-blue-600" :
                  stat.color === "amber" ? "text-amber-600" :
                  "text-emerald-600"
                }`}>
                  {stat.value}
                </div>
                <div className="text-xs text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2">
            {[
              { id: "all", label: "All Jobs" },
              { id: "active", label: "Active" },
              { id: "interview", label: "Interviews" },
              { id: "offer", label: "Offers" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as JobStatus | "all")}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                  filter === tab.id
                    ? "bg-gray-900 text-white shadow-md shadow-gray-900/10"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Job Cards */}
          <div className="space-y-3 max-h-[480px] overflow-y-auto pr-2">
            <AnimatePresence mode="popLayout">
              {filteredJobs.map((job, i) => (
                <motion.div
                  key={job.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setSelectedJob(selectedJob === job.id ? null : job.id)}
                  className="bg-gray-50 hover:bg-white rounded-2xl p-5 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    {/* Stoplight indicator */}
                    <div className="flex flex-col gap-1.5 mt-1">
                      <div className={`w-3 h-3 rounded-full ${
                        job.stoplight === "green" ? "bg-green-500" :
                        job.stoplight === "yellow" ? "bg-yellow-500" :
                        "bg-red-500"
                      }`} />
                    </div>

                    {/* Job Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="text-base font-semibold text-gray-900 mb-1">{job.role}</h4>
                          <p className="text-sm text-gray-600">{job.company}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                            job.status === "offer" ? "bg-emerald-100 text-emerald-700 border border-emerald-200" :
                            job.status === "interview" ? "bg-amber-100 text-amber-700 border border-amber-200" :
                            "bg-blue-100 text-blue-700 border border-blue-200"
                          }`}>
                            {job.status === "offer" ? "Offer" : job.status === "interview" ? "Interview" : "Applied"}
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-3 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5" />
                          <span className="text-xs">{job.appliedDate}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-semibold text-emerald-600">{job.salary}</span>
                        </div>
                        <div className="text-xs">{job.location}</div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-xs text-gray-700 font-medium bg-white px-3 py-1.5 rounded-lg border border-gray-200">
                          ⏱️ {job.nextAction}
                        </div>
                        <button className="text-xs text-purple-600 font-medium hover:text-purple-700 transition-opacity">
                          {selectedJob === job.id ? "Hide details" : "View details →"}
                        </button>
                      </div>

                      {/* Expanded Details */}
                      <AnimatePresence>
                        {selectedJob === job.id && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-4 pt-4 border-t border-gray-200 space-y-3"
                          >
                            <div className="grid grid-cols-2 gap-3">
                              <div className="bg-white rounded-xl p-3 border border-gray-200">
                                <div className="text-xs text-gray-600 mb-1">Recruiter</div>
                                <div className="text-sm text-gray-900 font-medium">Sarah Johnson</div>
                                <div className="flex items-center gap-2 mt-2">
                                  <Mail className="w-3 h-3 text-gray-400" />
                                  <span className="text-xs text-gray-600">s.johnson@{job.company.toLowerCase().replace(/\s+/g, '')}.com</span>
                                </div>
                              </div>
                              <div className="bg-white rounded-xl p-3 border border-gray-200">
                                <div className="text-xs text-gray-600 mb-1">Application Link</div>
                                <button className="flex items-center gap-2 text-sm text-purple-600 font-medium hover:text-purple-700 transition">
                                  <ExternalLink className="w-3 h-3" />
                                  View on LinkedIn
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Bottom CTA */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-5 border border-purple-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-900 mb-1">Try it for free</p>
                <p className="text-xs text-gray-600">Track up to 25 jobs • No credit card required</p>
              </div>
              <button className="px-6 py-2 bg-gray-900 hover:bg-gray-800 text-white text-sm font-semibold rounded-full transition-all duration-300 shadow-md shadow-gray-900/10 hover:shadow-lg hover:shadow-gray-900/20 hover:scale-105">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
