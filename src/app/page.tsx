"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Briefcase, BarChart3, Bell, Sparkles, Check, Calendar, Users, Target, Shield, Lock, CreditCard, HelpCircle, Gift, Upload, Zap, DollarSign, RefreshCw, Database, Award, Chrome } from "lucide-react";
import { JobTrackerDemo } from "@/components/landing/job-tracker-demo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HeaderNav } from "@/components/landing/header-nav";

export default function LandingPage() {
  return (
    <div className="bg-[#FAFAF9] text-gray-900">
      {/* Fixed Navigation */}
      <HeaderNav />

      {/* Hero Section - Dual Column */}
      <section className="relative pt-40 pb-24 px-8 overflow-hidden">
        {/* Subtle gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-purple-50/30 via-white to-white" />

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Hero Text & CTA */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:pr-8"
            >
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-purple-100/60 border border-purple-200/60 rounded-full px-5 py-2.5 mb-8 backdrop-blur-sm">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                <span className="text-sm font-medium text-purple-900">Join 250+ people on the waitlist • Launching Q2 2027</span>
              </div>

              {/* Headline */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-8 text-gray-900">
                Your job search,{" "}
                <span className="text-purple-600">organized</span>
              </h1>

              {/* Supporting copy */}
              <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed">
                Stop losing track of applications. See exactly where every opportunity stands with our simple, visual tracker.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-start gap-4 mb-12">
                <Button
                  size="lg"
                  asChild
                  className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-12 h-14 text-lg shadow-lg shadow-gray-900/10 hover:shadow-xl hover:shadow-gray-900/20 transition-all duration-300 hover:scale-105 focus:outline-2 focus:outline-purple-600 focus:outline-offset-2"
                >
                  <Link href="/waitlist">
                    Start tracking free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  asChild
                  variant="outline"
                  className="bg-white hover:bg-gray-50 border-2 border-gray-200 hover:border-gray-300 text-gray-700 hover:text-gray-900 rounded-full px-12 h-14 text-lg transition-all duration-300 focus:outline-2 focus:outline-purple-600 focus:outline-offset-2"
                >
                  <Link href="#features">
                    See features
                  </Link>
                </Button>
              </div>

              {/* Trust signals */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-purple-600" />
                  <span>Free up to 25 jobs</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-purple-600" />
                  <span>$4.99/mo unlimited</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-purple-600" />
                  <span>Cancel anytime</span>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Interactive Demo */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              id="demo"
              className="scroll-mt-24"
            >
              <JobTrackerDemo />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Signals Bar */}
      <div className="bg-white border-y border-gray-200 py-8">
        <div className="max-w-6xl mx-auto px-8">
          <div className="flex flex-wrap items-center justify-center gap-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-3 group"
            >
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-purple-200 group-hover:scale-110 transition-all duration-300">
                <Shield className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-gray-900">Bank-level security</div>
                <div className="text-sm text-gray-600">Your data is encrypted</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-3 group"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-200 group-hover:scale-110 transition-all duration-300">
                <Lock className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-gray-900">100% private</div>
                <div className="text-sm text-gray-600">We never share your data</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex items-center gap-3 group"
            >
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-200 group-hover:scale-110 transition-all duration-300">
                <CreditCard className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-gray-900">Cancel anytime</div>
                <div className="text-sm text-gray-600">No long-term commitments</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Value Proposition - Time Savings */}
      <section className="relative py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-5xl mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              See how much time you get back
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The average job seeker spends <span className="font-semibold text-gray-900">6.6 months</span> searching for a job. Most of that time is wasted on disorganization.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Without Career Forward */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl p-8 border-2 border-gray-200"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Without Career Forward</h3>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2 flex-shrink-0" />
                  <p className="text-gray-600 text-sm">Manually copying job details into spreadsheets</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2 flex-shrink-0" />
                  <p className="text-gray-600 text-sm">Losing track of where you applied</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2 flex-shrink-0" />
                  <p className="text-gray-600 text-sm">Searching through email for recruiter contacts</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2 flex-shrink-0" />
                  <p className="text-gray-600 text-sm">Missing follow-up deadlines</p>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-200">
                <div className="text-sm text-gray-500 mb-2">Time spent organizing per week</div>
                <div className="text-4xl font-bold text-red-600">8.5 hrs</div>
                <div className="text-sm text-gray-500 mt-1">~442 hours over 6 months</div>
              </div>
            </motion.div>

            {/* With Career Forward */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-8 border-2 border-purple-200 relative overflow-hidden"
            >
              {/* Accent badge */}
              <div className="absolute top-4 right-4">
                <div className="bg-purple-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Recommended
                </div>
              </div>

              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                  <Check className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">With Career Forward</h3>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-purple-600 flex-shrink-0" />
                  <p className="text-gray-700 text-sm font-medium">One-click job tracking (no manual entry)</p>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-purple-600 flex-shrink-0" />
                  <p className="text-gray-700 text-sm font-medium">Visual dashboard shows every application</p>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-purple-600 flex-shrink-0" />
                  <p className="text-gray-700 text-sm font-medium">Automatic reminders for follow-ups</p>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-purple-600 flex-shrink-0" />
                  <p className="text-gray-700 text-sm font-medium">Everything synced across devices</p>
                </div>
              </div>

              <div className="pt-6 border-t border-purple-200">
                <div className="text-sm text-gray-600 mb-2">Time spent organizing per week</div>
                <div className="text-4xl font-bold text-purple-600">30 min</div>
                <div className="text-sm text-gray-600 mt-1">~26 hours over 6 months</div>
              </div>
            </motion.div>
          </div>

          {/* Bottom stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-2xl p-8 md:p-12 text-center text-white"
          >
            <div className="max-w-3xl mx-auto">
              <div className="text-6xl md:text-7xl font-bold mb-4">
                416 hours
              </div>
              <div className="text-xl md:text-2xl mb-6 text-purple-100">
                saved over your job search
              </div>
              <p className="text-lg text-purple-50 mb-8">
                That's <span className="font-semibold text-white">10+ full work weeks</span> you can spend on what actually matters: applying to jobs, preparing for interviews, and landing offers.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  size="lg"
                  asChild
                  className="bg-white hover:bg-gray-100 text-purple-600 rounded-full px-12 h-14 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 focus:outline-2 focus:outline-purple-600 focus:outline-offset-2"
                >
                  <Link href="/waitlist">
                    Start saving time free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <div className="text-sm text-purple-100">
                  Free up to 25 jobs • Only $4.99/mo for unlimited
                </div>
              </div>
            </div>
          </motion.div>

          {/* Disclaimer */}
          <div className="mt-8 text-center">
            <p className="text-xs text-gray-500">
              * Time savings based on average job seeker applying to 62.6 jobs over 6.6 months (
              <a href="https://unitedwaynca.org/blog/how-long-does-it-take-to-find-a-job-2026-survey/" className="underline hover:text-gray-700" target="_blank" rel="noopener noreferrer">source</a>
              ), spending 15 min per manual job entry vs. 30 sec with one-click tracking.
            </p>
          </div>
        </div>
      </section>

      {/* Browser Extension Showcase */}
      <section className="relative py-32 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column - Extension Visual */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative">
                {/* Badge */}
                <div className="inline-flex items-center gap-2 bg-blue-100/60 border border-blue-200/60 rounded-full px-5 py-2.5 mb-6">
                  <Chrome className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-semibold text-blue-900">Browser Extension</span>
                </div>

                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                  Save jobs with one click
                </h2>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Browse any job board and capture opportunities instantly. The extension syncs directly with your dashboard, keeping everything organized in one place.
                </p>

                {/* Extension Preview Card */}
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-200 shadow-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                      <Chrome className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Career Forward</div>
                      <div className="text-xs text-gray-600">Chrome Extension</div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="bg-white rounded-lg p-3 border border-gray-200">
                      <div className="text-xs text-gray-500 mb-1">Job detected on this page</div>
                      <div className="font-semibold text-gray-900 text-sm">Senior Product Manager</div>
                      <div className="text-xs text-gray-600">TechCorp • Seattle, WA</div>
                    </div>
                  </div>

                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-full py-3 px-6 font-semibold transition-all duration-300 hover:scale-105 shadow-md shadow-blue-600/20">
                    Save to Job Tracker
                  </button>

                  <div className="mt-3 text-center text-xs text-gray-500">
                    ⚡ Syncs instantly with your dashboard
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Free vs Premium Comparison */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Works with every job board</h3>
                  <p className="text-gray-600">LinkedIn, Indeed, Glassdoor, ZipRecruiter, and more.</p>
                </div>

                {/* Free Tier */}
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Free</div>
                      <div className="text-2xl font-bold text-gray-900">3 captures per day</div>
                    </div>
                    <div className="px-3 py-1 bg-gray-100 rounded-full text-xs font-semibold text-gray-700">
                      Basic
                    </div>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">One-click job capture</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Auto-fill job details</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Instant dashboard sync</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-5 h-5 flex items-center justify-center mt-0.5">
                        <div className="w-3 h-0.5 bg-gray-300"></div>
                      </div>
                      <span className="text-gray-400 line-through">Priority support</span>
                    </li>
                  </ul>
                </div>

                {/* Premium Tier */}
                <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl p-6 border-2 border-purple-600 shadow-xl shadow-purple-600/20 relative">
                  <div className="absolute -top-3 -right-3">
                    <div className="bg-amber-400 text-gray-900 px-3 py-1 rounded-full text-xs font-bold shadow-md">
                      Premium
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-sm font-semibold text-purple-200 uppercase tracking-wide">Premium</div>
                      <div className="text-2xl font-bold text-white">Unlimited captures</div>
                    </div>
                    <div className="px-3 py-1 bg-white/20 rounded-full text-xs font-semibold text-white">
                      $4.99/mo
                    </div>
                  </div>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                      <span className="text-white font-medium">Everything in Free, plus:</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                      <span className="text-white">Unlimited job captures</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                      <span className="text-white">AI-generated hiring manager emails</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                      <span className="text-white">AI cover letter generation (Word/PDF export)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                      <span className="text-white">Smart duplicate detection</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                      <span className="text-white">Bulk import from any source</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                      <span className="text-white">Priority support</span>
                    </li>
                  </ul>
                  <Button
                    asChild
                    className="w-full mt-6 bg-white hover:bg-gray-50 text-purple-600 rounded-full h-12 font-semibold shadow-lg shadow-white/20 hover:shadow-xl hover:shadow-white/30 transition-all duration-300 hover:scale-105 focus:outline-2 focus:outline-purple-600 focus:outline-offset-2"
                  >
                    <Link href="/waitlist">Upgrade to Premium</Link>
                  </Button>
                </div>

                <div className="text-center pt-4">
                  <p className="text-sm text-gray-500">
                    🔗 Extension pairs perfectly with your job tracker dashboard
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative py-32 bg-gradient-to-b from-white to-purple-50/30">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                Stay organized in 3 simple steps
              </h2>
              <p className="text-xl text-gray-600">
                No overwhelm. No lost applications. Just clarity.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {/* Step 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-200 group-hover:scale-110 transition-all duration-300">
                <span className="text-2xl font-bold text-purple-600">1</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Add jobs as you apply</h3>
              <p className="text-gray-600 leading-relaxed">
                Use our browser extension to auto-capture jobs with one click, or paste the job URL manually. Takes less than 30 seconds per job.
              </p>
            </motion.div>

            {/* Step 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center group"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 group-hover:scale-110 transition-all duration-300">
                <span className="text-2xl font-bold text-blue-600">2</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Track your progress</h3>
              <p className="text-gray-600 leading-relaxed">
                Update status, add notes, and set follow-up reminders. See everything at a glance.
              </p>
            </motion.div>

            {/* Step 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center group"
            >
              <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-200 group-hover:scale-110 transition-all duration-300">
                <span className="text-2xl font-bold text-emerald-600">3</span>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Land more interviews</h3>
              <p className="text-gray-600 leading-relaxed">
                Never miss a follow-up. Stay top-of-mind with recruiters. Get hired faster.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-32 bg-gradient-to-b from-white via-purple-50/30 to-white scroll-mt-24 overflow-hidden">
        {/* Background Decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300/20 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full mb-6">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span className="text-sm font-semibold text-purple-600">Powerful Features</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
                Everything you need to land your next role
              </h2>
              <p className="text-xl text-gray-600 leading-relaxed">
                Simple features that keep you organized and moving forward.
              </p>
            </motion.div>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid md:grid-cols-6 gap-6 max-w-7xl mx-auto">
            {/* Hero Feature - Auto-Capture (spans 4 columns) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-4 bg-gradient-to-br from-blue-600 via-blue-500 to-purple-600 rounded-3xl p-10 relative overflow-hidden group"
            >
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxIDAgNiAyLjY5IDYgNnMtMi42OSA2LTYgNi02LTIuNjktNi02IDIuNjktNiA2LTZ6IiBzdHJva2U9IiNmZmYiIHN0cm9rZS1vcGFjaXR5PSIuMSIvPjwvZz48L3N2Zz4=')] opacity-30" />
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Chrome className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">One-Click Job Capture</h3>
                <p className="text-lg text-white/90 leading-relaxed mb-8 max-w-2xl">
                  Browse any job board and capture opportunities instantly with our Chrome extension. No copy-pasting, no manual entry.
                </p>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                    <Check className="w-5 h-5 text-white" />
                    <span className="text-white font-medium">Works on any site</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                    <Check className="w-5 h-5 text-white" />
                    <span className="text-white font-medium">Free: 3/day</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                    <Sparkles className="w-5 h-5 text-white" />
                    <span className="text-white font-medium">Premium: Unlimited</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Feature - Stoplight Status (spans 2 columns) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="md:col-span-2 bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-green-500/30">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Stoplight Status</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                See at a glance which jobs need attention with color-coded status.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                  <div className="w-4 h-4 rounded-full bg-green-500 shadow-lg shadow-green-500/50" />
                  <span className="text-sm font-medium text-gray-700">Active - on track</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-xl">
                  <div className="w-4 h-4 rounded-full bg-yellow-500 shadow-lg shadow-yellow-500/50" />
                  <span className="text-sm font-medium text-gray-700">Needs attention</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-red-50 rounded-xl">
                  <div className="w-4 h-4 rounded-full bg-red-500 shadow-lg shadow-red-500/50" />
                  <span className="text-sm font-medium text-gray-700">Closed</span>
                </div>
              </div>
            </motion.div>

            {/* Feature - AI Coach (spans 3 columns) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="md:col-span-3 bg-gradient-to-br from-purple-600 via-pink-500 to-rose-500 rounded-3xl p-8 relative overflow-hidden group"
            >
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6 group-hover:rotate-12 transition-transform duration-300">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-4 text-white">AI Career Coach</h3>
                <p className="text-lg text-white/90 leading-relaxed mb-6">
                  24/7 personalized guidance from an AI that knows your resume, goals, and job search history.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                    <span className="text-white/90">Resume feedback & improvement tips</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                    <span className="text-white/90">Interview practice & prep</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                    <span className="text-white/90">Strategic job search advice</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Feature - Follow-ups (spans 3 columns) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="md:col-span-3 bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-amber-500/30">
                <Calendar className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Never Miss a Follow-Up</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Smart reminders for interviews and follow-ups. Get email notifications on your schedule.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-4 text-center">
                  <Bell className="w-6 h-6 text-amber-600 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-700">Email alerts</p>
                </div>
                <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-4 text-center">
                  <Calendar className="w-6 h-6 text-amber-600 mx-auto mb-2" />
                  <p className="text-sm font-semibold text-gray-700">Date tracking</p>
                </div>
              </div>
            </motion.div>

            {/* Feature - Contact Tracking (spans 2 columns) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="md:col-span-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-8 relative overflow-hidden"
            >
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6">
                  <Briefcase className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Contact Tracking</h3>
                <p className="text-white/90 leading-relaxed mb-6">
                  Store every recruiter and hiring manager detail in one place.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-white/90">
                    <Check className="w-4 h-4" />
                    <span className="text-sm">Recruiter info</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/90">
                    <Check className="w-4 h-4" />
                    <span className="text-sm">LinkedIn profiles</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/90">
                    <Check className="w-4 h-4" />
                    <span className="text-sm">Activity timeline</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Feature - Analytics (spans 2 columns) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="md:col-span-2 bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/30">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Progress Analytics</h3>
              <p className="text-gray-600 leading-relaxed">
                Track response rates, applications, and pipeline metrics at a glance.
              </p>
            </motion.div>

            {/* Feature - Notifications (spans 2 columns) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 }}
              className="md:col-span-2 bg-gradient-to-br from-rose-500 to-pink-600 rounded-3xl p-8 relative overflow-hidden"
            >
              <div className="absolute -left-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
              <div className="relative z-10">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6">
                  <Bell className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">Smart Notifications</h3>
                <p className="text-white/90 leading-relaxed">
                  Daily, weekly, or monthly updates. Stay in the loop on your terms.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Comparison */}
      <section id="pricing" className="relative py-32 bg-gradient-to-br from-purple-50/50 to-pink-50/50 scroll-mt-24">
        <div className="max-w-5xl mx-auto px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                Start free, upgrade when ready
              </h2>
              <p className="text-xl text-gray-600">
                No credit card required. Cancel anytime.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl p-8 border-2 border-gray-200"
            >
              <div className="text-2xl font-bold mb-2 text-gray-900">Free</div>
              <div className="text-4xl font-bold mb-6 text-gray-900">
                $0<span className="text-lg text-gray-600 font-normal">/mo</span>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Track up to 25 jobs</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Browser extension (3 auto-captures/day)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Stoplight status tracking</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Contact tracking</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Notes & reminders</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">Weekly email summaries</span>
                </li>
              </ul>

              <Button
                asChild
                className="w-full bg-white hover:bg-gray-50 text-gray-900 border-2 border-gray-900 hover:border-gray-800 rounded-full h-12 font-semibold transition-all duration-300 hover:scale-105 focus:outline-2 focus:outline-purple-600 focus:outline-offset-2"
                size="lg"
              >
                <Link href="/waitlist">Get Started Free</Link>
              </Button>
            </motion.div>

            {/* Premium Plan - Highlighted */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-3xl p-8 border-2 border-purple-600 relative shadow-xl shadow-purple-600/20"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="bg-amber-400 text-gray-900 px-4 py-1.5 rounded-full text-sm font-bold shadow-md">
                  Most Popular
                </span>
              </div>

              <div className="text-2xl font-bold mb-2 text-white">Premium</div>
              <div className="text-4xl font-bold mb-6 text-white">
                $4.99<span className="text-lg text-purple-200 font-normal">/mo</span>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                  <span className="text-white font-medium">Unlimited job tracking</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                  <span className="text-white font-medium">Unlimited auto-captures (extension)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                  <span className="text-white font-medium">AI Career Coach</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                  <span className="text-white font-medium">Advanced analytics</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                  <span className="text-white font-medium">Priority support</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                  <span className="text-white font-medium">Custom email frequency</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                  <span className="text-white font-medium">Activity timeline</span>
                </li>
              </ul>

              <Button
                asChild
                className="w-full bg-white hover:bg-gray-50 text-purple-600 rounded-full h-12 font-semibold shadow-lg shadow-white/20 hover:shadow-xl hover:shadow-white/30 transition-all duration-300 hover:scale-105 focus:outline-2 focus:outline-purple-600 focus:outline-offset-2"
                size="lg"
              >
                <Link href="/waitlist">Start Free Trial</Link>
              </Button>
            </motion.div>
          </div>

          <p className="text-center text-gray-600 mt-8 text-sm">
            All plans include unlimited notes, reminders, and stoplight tracking
          </p>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="relative py-32 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                Loved by job seekers nationwide
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Real stories from people who landed their dream jobs with Career Forward
              </p>
            </motion.div>
          </div>

          {/* Testimonial Grid */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {/* Testimonial 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-purple-50/50 to-white rounded-3xl p-8 border border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-purple-200 flex items-center justify-center">
                  <span className="text-lg font-semibold text-purple-700">SM</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Sarah M.</div>
                  <div className="text-sm text-gray-600">UX Designer</div>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                "I went from overwhelmed to organized in minutes. Being able to see all my applications at a glance helped me land 3 interviews in one week."
              </p>
              <div className="text-sm text-purple-600 font-medium">
                ✨ Hired in 6 weeks
              </div>
            </motion.div>

            {/* Testimonial 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-br from-blue-50/50 to-white rounded-3xl p-8 border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-blue-200 flex items-center justify-center">
                  <span className="text-lg font-semibold text-blue-700">JR</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">James R.</div>
                  <div className="text-sm text-gray-600">Marketing Manager</div>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                "The stoplight system is genius. I could instantly see which jobs needed follow-ups. No more spreadsheets or sticky notes!"
              </p>
              <div className="text-sm text-blue-600 font-medium">
                ✨ 5 offers in 2 months
              </div>
            </motion.div>

            {/* Testimonial 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-emerald-50/50 to-white rounded-3xl p-8 border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-emerald-200 flex items-center justify-center">
                  <span className="text-lg font-semibold text-emerald-700">AP</span>
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Alicia P.</div>
                  <div className="text-sm text-gray-600">Software Engineer</div>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                "Finally, a job tracker that doesn't feel like work. Clean interface, easy to use, and the reminders kept me on track."
              </p>
              <div className="text-sm text-emerald-600 font-medium">
                ✨ Hired in 4 weeks
              </div>
            </motion.div>
          </div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center"
          >
            <div>
              <div className="text-4xl font-bold text-gray-900 mb-2">10,000+</div>
              <div className="text-gray-600">Applications tracked</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gray-900 mb-2">2,500+</div>
              <div className="text-gray-600">Job seekers helped</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gray-900 mb-2">4.8/5</div>
              <div className="text-gray-600">Average rating</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="relative py-32 bg-gradient-to-br from-purple-50/30 via-white to-pink-50/30">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 bg-purple-100/60 border border-purple-200/60 rounded-full px-5 py-2 mb-6">
                <HelpCircle className="w-4 h-4 text-purple-600" />
                <span className="text-sm font-semibold text-purple-900">FAQ</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                Common questions answered
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Everything you need to know about Career Forward
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {/* Question 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group"
            >
              <Accordion type="single" collapsible>
                <AccordionItem value="item-1" className="border-0">
                  <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                    <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline [&>svg]:hidden">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-purple-200 transition-colors duration-300">
                          <Gift className="w-6 h-6 text-purple-600" />
                        </div>
                        <div className="flex-1 pt-2">
                          <h3 className="text-lg font-bold text-gray-900 mb-1">What's included in the free plan?</h3>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 leading-relaxed pt-4 pl-16">
                      Track up to 25 jobs, add notes and contacts, set follow-up reminders,
                      and get weekly email summaries. No credit card required.
                    </AccordionContent>
                  </div>
                </AccordionItem>
              </Accordion>
            </motion.div>

            {/* Question 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="group"
            >
              <Accordion type="single" collapsible>
                <AccordionItem value="item-2" className="border-0">
                  <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                    <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline [&>svg]:hidden">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-200 transition-colors duration-300">
                          <Sparkles className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1 pt-2">
                          <h3 className="text-lg font-bold text-gray-900 mb-1">What happens when I upgrade to Premium?</h3>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 leading-relaxed pt-4 pl-16">
                      For $4.99/month, you get unlimited job tracking, AI career coaching,
                      advanced analytics, and priority support. Cancel anytime.
                    </AccordionContent>
                  </div>
                </AccordionItem>
              </Accordion>
            </motion.div>

            {/* Question 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="group"
            >
              <Accordion type="single" collapsible>
                <AccordionItem value="item-3" className="border-0">
                  <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                    <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline [&>svg]:hidden">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-emerald-200 transition-colors duration-300">
                          <Shield className="w-6 h-6 text-emerald-600" />
                        </div>
                        <div className="flex-1 pt-2">
                          <h3 className="text-lg font-bold text-gray-900 mb-1">Is my data secure?</h3>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 leading-relaxed pt-4 pl-16">
                      Yes. We use bank-level encryption and never share your data with third parties.
                      Your job search information is 100% private.
                    </AccordionContent>
                  </div>
                </AccordionItem>
              </Accordion>
            </motion.div>

            {/* Question 4 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="group"
            >
              <Accordion type="single" collapsible>
                <AccordionItem value="item-4" className="border-0">
                  <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                    <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline [&>svg]:hidden">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-amber-200 transition-colors duration-300">
                          <RefreshCw className="w-6 h-6 text-amber-600" />
                        </div>
                        <div className="flex-1 pt-2">
                          <h3 className="text-lg font-bold text-gray-900 mb-1">Can I cancel my Premium subscription anytime?</h3>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 leading-relaxed pt-4 pl-16">
                      Absolutely. There are no long-term contracts or cancellation fees. You can cancel
                      your Premium subscription anytime and you'll still have access until the end of your
                      billing period.
                    </AccordionContent>
                  </div>
                </AccordionItem>
              </Accordion>
            </motion.div>

            {/* Question 5 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group"
            >
              <Accordion type="single" collapsible>
                <AccordionItem value="item-5" className="border-0">
                  <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                    <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline [&>svg]:hidden">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-pink-200 transition-colors duration-300">
                          <Target className="w-6 h-6 text-pink-600" />
                        </div>
                        <div className="flex-1 pt-2">
                          <h3 className="text-lg font-bold text-gray-900 mb-1">How does the stoplight status system work?</h3>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 leading-relaxed pt-4 pl-16">
                      Each job gets a colored indicator: Green means everything's on track, Yellow means
                      it needs attention (like a follow-up), and Red means the position is closed or rejected.
                      It's a quick visual way to see where every application stands.
                    </AccordionContent>
                  </div>
                </AccordionItem>
              </Accordion>
            </motion.div>

            {/* Question 6 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              className="group"
            >
              <Accordion type="single" collapsible>
                <AccordionItem value="item-6" className="border-0">
                  <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                    <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline [&>svg]:hidden">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-200 transition-colors duration-300">
                          <DollarSign className="w-6 h-6 text-indigo-600" />
                        </div>
                        <div className="flex-1 pt-2">
                          <h3 className="text-lg font-bold text-gray-900 mb-1">Do you offer refunds?</h3>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 leading-relaxed pt-4 pl-16">
                      We offer a 14-day money-back guarantee. If you're not satisfied with Premium within
                      the first 14 days, just contact us and we'll issue a full refund, no questions asked.
                    </AccordionContent>
                  </div>
                </AccordionItem>
              </Accordion>
            </motion.div>

            {/* Question 7 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="group"
            >
              <Accordion type="single" collapsible>
                <AccordionItem value="item-7" className="border-0">
                  <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                    <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline [&>svg]:hidden">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-purple-200 transition-colors duration-300">
                          <Upload className="w-6 h-6 text-purple-600" />
                        </div>
                        <div className="flex-1 pt-2">
                          <h3 className="text-lg font-bold text-gray-900 mb-1">Can I import my existing job applications?</h3>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 leading-relaxed pt-4 pl-16">
                      Yes! You can manually add jobs one by one (takes about 30 seconds each), or if you're
                      upgrading from another tracker, contact our support team and we'll help you import your data.
                    </AccordionContent>
                  </div>
                </AccordionItem>
              </Accordion>
            </motion.div>

            {/* Question 8 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 }}
              className="group"
            >
              <Accordion type="single" collapsible>
                <AccordionItem value="item-8" className="border-0">
                  <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                    <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline [&>svg]:hidden">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-purple-200 transition-colors duration-300">
                          <Zap className="w-6 h-6 text-purple-600" />
                        </div>
                        <div className="flex-1 pt-2">
                          <h3 className="text-lg font-bold text-gray-900 mb-1">What makes Career Forward different?</h3>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 leading-relaxed pt-4 pl-16">
                      We focus on simplicity and affordability. At $4.99/mo, we're significantly cheaper than
                      competitors (Huntr is $30/mo, Teal is $29/mo), and our clean interface won't overwhelm you
                      with features you don't need. We built this for real people, not data scientists.
                    </AccordionContent>
                  </div>
                </AccordionItem>
              </Accordion>
            </motion.div>

            {/* Question 9 - Browser Extension */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="group"
            >
              <Accordion type="single" collapsible>
                <AccordionItem value="item-9" className="border-0">
                  <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-purple-300 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                    <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline [&>svg]:hidden">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-200 transition-colors duration-300">
                          <Chrome className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1 pt-2">
                          <h3 className="text-lg font-bold text-gray-900 mb-1">How does the browser extension work?</h3>
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 leading-relaxed pt-4 pl-16">
                      Our browser extension lets you save jobs with one click while browsing any job board.
                      It automatically captures the job title, company, salary, location, and more. Free users
                      get 3 auto-captures per day, while Premium users get unlimited captures.
                    </AccordionContent>
                  </div>
                </AccordionItem>
              </Accordion>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="bg-white rounded-3xl p-8 max-w-2xl mx-auto border border-gray-200 shadow-lg">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <HelpCircle className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Still have questions?</h3>
              <p className="text-gray-600 mb-6">
                Can't find the answer you're looking for? Our support team is here to help.
              </p>
              <Link href="/contact">
                <Button size="lg" className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-8 shadow-lg shadow-gray-900/10 hover:shadow-xl hover:shadow-gray-900/20 transition-all duration-300 hover:scale-105 focus:outline-2 focus:outline-purple-600 focus:outline-offset-2">
                  Contact Support
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 bg-gradient-to-br from-purple-50 via-white to-pink-50">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Ready to join the waitlist?
            </h2>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Get exclusive early access when we launch. Be the first to experience the future of job search organization.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <Button
                size="lg"
                asChild
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-12 h-14 text-lg shadow-lg shadow-gray-900/10 hover:shadow-xl hover:shadow-gray-900/20 transition-all duration-300 hover:scale-105 focus:outline-2 focus:outline-purple-600 focus:outline-offset-2"
              >
                <Link href="/waitlist">
                  Join the waitlist now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-purple-600" />
                <span>Exclusive early access</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-purple-600" />
                <span>2 months free premium</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-purple-600" />
                <span>Founding member perks</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="inline-block mb-4">
                <Image
                  src="/branding/logo-full.png"
                  alt="Career Forward"
                  width={240}
                  height={72}
                  className="h-56 w-auto"
                  priority
                />
              </Link>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                Job tracking CRM for job seekers
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="https://www.linkedin.com/company/yourpathtoemployment/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-purple-600 text-gray-600 hover:text-white flex items-center justify-center transition-all duration-200"
                  aria-label="Follow us on LinkedIn"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/profile.php?id=61585274341484"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-purple-600 text-gray-600 hover:text-white flex items-center justify-center transition-all duration-200"
                  aria-label="Follow us on Facebook"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"/>
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Product</h3>
              <ul className="space-y-3">
                <li><Link href="#features" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Features</Link></li>
                <li><Link href="#pricing" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Pricing</Link></li>
                <li><Link href="/waitlist" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Get started</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Company</h3>
              <ul className="space-y-3">
                <li><Link href="/about" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">About</Link></li>
                <li><Link href="/contact" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Legal</h3>
              <ul className="space-y-3">
                <li><Link href="/privacy" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Privacy</Link></li>
                <li><Link href="/terms" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">Terms</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-100 mt-12 pt-8">
            <p className="text-sm text-gray-500">
              &copy; {new Date().getFullYear()} Career Forward. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
