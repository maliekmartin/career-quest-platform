"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.8]);

  return (
    <div ref={containerRef} className="bg-white text-gray-900 overflow-hidden">
      {/* Fixed Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-2xl border-b border-[#7C5FF5]/10">
        <div className="max-w-[1600px] mx-auto flex h-20 items-center justify-between px-8">
          <Link href="/" className="flex items-center">
            <Image
              src="/branding/3.png"
              alt="Career Forward"
              width={50}
              height={50}
              priority
            />
          </Link>
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="text-gray-600 hover:text-[#7C5FF5] hover:bg-[#A78BFA]/10"
            >
              <Link href="/signin">Sign In</Link>
            </Button>
            <Button
              size="sm"
              asChild
              className="bg-[#7C5FF5] hover:bg-[#6B4FE4] text-white rounded-full px-8 h-11 shadow-lg shadow-[#7C5FF5]/30"
            >
              <Link href="/waitlist">Join Waitlist</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero - Massive Asymmetric Text */}
      <section className="relative h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#F3E8FF] via-white to-[#E9D5FF]">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(124,95,245,0.08),transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(167,139,250,0.12),transparent_60%)]" />

        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="relative z-10 max-w-[1600px] mx-auto px-8 w-full"
        >
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Left: Massive text */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div className="inline-flex items-center gap-3 bg-[#7C5FF5]/10 border border-[#7C5FF5]/20 rounded-full px-4 py-2 mb-8 backdrop-blur-xl">
                  <div className="w-2 h-2 bg-[#7C5FF5] rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-[#7C5FF5]">Launching Q2 2027</span>
                </div>
                <h1 className="text-[clamp(3rem,8vw,7rem)] font-bold leading-[0.9] mb-8 text-gray-900">
                  Land your
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C5FF5] to-[#A78BFA]">
                    dream job
                  </span>
                  <br />
                  faster
                </h1>
                <p className="text-xl text-gray-600 mb-12 max-w-lg leading-relaxed">
                  Build resumes, track applications, ace interviews. All in one place. Completely free.
                </p>
                <div className="flex items-center gap-4">
                  <Button
                    size="lg"
                    asChild
                    className="bg-[#7C5FF5] hover:bg-[#6B4FE4] text-white rounded-full px-10 h-14 text-base shadow-2xl shadow-[#7C5FF5]/50 hover:shadow-[#7C5FF5]/70 transition-all hover:scale-105"
                  >
                    <Link href="/waitlist">
                      Join Waitlist
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    asChild
                    className="rounded-full px-10 h-14 text-base border-white/20 text-white hover:bg-white/5"
                  >
                    <Link href="/demo">Watch Demo</Link>
                  </Button>
                </div>
              </motion.div>
            </div>

            {/* Right: Platform Preview */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="relative hidden lg:block"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                {/* Full dashboard mockup with sidebar */}
                <div className="bg-white/90 backdrop-blur-2xl border border-[#7C5FF5]/20 rounded-3xl shadow-2xl overflow-hidden">
                  {/* Mock browser chrome */}
                  <div className="flex items-center gap-2 px-4 py-3 bg-gray-50/50 border-b border-gray-200/50">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  </div>

                  <div className="flex h-[480px]">
                    {/* Sidebar */}
                    <div className="w-48 bg-white border-r border-gray-100 flex flex-col">
                      {/* Logo */}
                      <div className="p-3 border-b border-gray-100">
                        <Image
                          src="/branding/3.png"
                          alt="CF"
                          width={28}
                          height={28}
                          className="mb-1"
                        />
                        <div className="text-[8px] font-semibold text-[#7C5FF5] tracking-wide">JOB SEEKER PORTAL</div>
                      </div>

                      {/* Quest Progress */}
                      <div className="px-3 py-2">
                        <div className="bg-gradient-to-br from-[#F3E8FF] to-[#E9D5FF] rounded-lg p-2">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[8px] font-medium text-gray-700 uppercase">Your Quest</span>
                            <span className="text-[9px] font-bold text-[#7C5FF5]">32%</span>
                          </div>
                          <div className="flex gap-0.5">
                            {[100, 60, 0, 0, 0].map((progress, i) => (
                              <div key={i} className="flex-1 h-1 rounded-full bg-white/50 overflow-hidden">
                                <div
                                  className="h-full bg-[#7C5FF5] rounded-full"
                                  style={{ width: `${progress}%` }}
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Navigation */}
                      <div className="flex-1 px-2 py-2 space-y-0.5 overflow-y-auto">
                        <div className="text-[8px] font-semibold text-gray-400 uppercase px-2 py-1">Main</div>
                        <div className="bg-[#7C5FF5]/10 text-[#7C5FF5] rounded-lg px-2 py-1.5 text-[10px] font-medium flex items-center gap-1.5">
                          <div className="w-3 h-3 bg-[#7C5FF5] rounded flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-white rounded-sm" />
                          </div>
                          Dashboard
                        </div>
                        <div className="text-gray-600 rounded-lg px-2 py-1.5 text-[10px] font-medium flex items-center gap-1.5">
                          <div className="w-3 h-3 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                          </div>
                          Messages
                        </div>
                        <div className="text-gray-600 rounded-lg px-2 py-1.5 text-[10px] font-medium flex items-center gap-1.5">
                          <div className="w-3 h-3 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-sm" />
                          </div>
                          Job Board
                        </div>

                        <div className="text-[8px] font-semibold text-gray-400 uppercase px-2 py-1 pt-3">Tools</div>
                        <div className="text-gray-600 rounded-lg px-2 py-1.5 text-[10px] font-medium flex items-center gap-1.5">
                          <div className="w-3 h-3 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-[#A78BFA] rounded-sm rotate-45" />
                          </div>
                          Compass AI
                        </div>
                        <div className="text-gray-600 rounded-lg px-2 py-1.5 text-[10px] font-medium flex items-center gap-1.5">
                          <div className="w-3 h-3 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-gray-400" />
                          </div>
                          Resume Builder
                        </div>
                        <div className="text-gray-600 rounded-lg px-2 py-1.5 text-[10px] font-medium flex items-center gap-1.5">
                          <div className="w-3 h-3 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                          </div>
                          Job Tracker
                        </div>
                        <div className="text-gray-600 rounded-lg px-2 py-1.5 text-[10px] font-medium flex items-center gap-1.5">
                          <div className="w-3 h-3 flex items-center justify-center">
                            <div className="w-1.5 h-1.5 bg-gray-400" />
                          </div>
                          Interview Prep
                        </div>
                      </div>

                      {/* User profile at bottom */}
                      <div className="p-2 border-t border-gray-100">
                        <div className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-50">
                          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#7C5FF5] to-[#A78BFA] flex items-center justify-center">
                            <span className="text-[9px] font-bold text-white">SM</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-[9px] font-medium text-gray-900 truncate">Sarah M.</div>
                            <div className="text-[7px] text-gray-500">Job Seeker</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="flex-1 bg-gradient-to-br from-[#FAFBFC] to-white p-4 overflow-y-auto">
                      {/* Header */}
                      <div className="mb-4">
                        <h2 className="text-sm font-bold text-gray-900 mb-1">Dashboard</h2>
                        <p className="text-[9px] text-gray-500">Welcome back, Sarah!</p>
                      </div>

                      {/* Stats Grid */}
                      <div className="grid grid-cols-3 gap-2 mb-4">
                        <div className="bg-white rounded-lg p-2.5 border border-gray-100 shadow-sm">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="relative w-8 h-8">
                              <svg className="w-8 h-8 -rotate-90">
                                <circle cx="16" cy="16" r="13" fill="none" stroke="#E9D5FF" strokeWidth="2" />
                                <circle cx="16" cy="16" r="13" fill="none" stroke="#7C5FF5" strokeWidth="2"
                                  strokeDasharray="32 100" strokeLinecap="round" />
                              </svg>
                              <div className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-[#7C5FF5]">32%</div>
                            </div>
                            <div>
                              <div className="text-[10px] font-bold text-gray-900">Quest</div>
                              <div className="text-[8px] text-gray-500">Progress</div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-white rounded-lg p-2.5 border border-gray-100 shadow-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                              <div className="w-3 h-3 bg-blue-500 rounded-sm" />
                            </div>
                            <div>
                              <div className="text-base font-bold text-gray-900">12</div>
                              <div className="text-[8px] text-gray-500">Applied</div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-white rounded-lg p-2.5 border border-gray-100 shadow-sm">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-purple-50 flex items-center justify-center">
                              <div className="w-3 h-3 bg-[#7C5FF5] rounded-full" />
                            </div>
                            <div>
                              <div className="text-base font-bold text-gray-900">3</div>
                              <div className="text-[8px] text-gray-500">Interviews</div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Recent Activity */}
                      <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
                        <div className="text-[10px] font-bold text-gray-900 mb-2">Recent Applications</div>
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-50">
                            <div className="w-7 h-7 rounded-lg bg-[#7C5FF5]/10 flex items-center justify-center text-[9px] font-bold text-[#7C5FF5]">TC</div>
                            <div className="flex-1 min-w-0">
                              <div className="text-[10px] font-medium text-gray-900 truncate">Marketing Coordinator</div>
                              <div className="text-[8px] text-gray-500">Tech Corp • 2d ago</div>
                            </div>
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                          </div>

                          <div className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-50">
                            <div className="w-7 h-7 rounded-lg bg-[#A78BFA]/10 flex items-center justify-center text-[9px] font-bold text-[#A78BFA]">II</div>
                            <div className="flex-1 min-w-0">
                              <div className="text-[10px] font-medium text-gray-900 truncate">Junior Designer</div>
                              <div className="text-[8px] text-gray-500">Innovate Inc • 5d ago</div>
                            </div>
                            <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                          </div>

                          <div className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-gray-50">
                            <div className="w-7 h-7 rounded-lg bg-blue-500/10 flex items-center justify-center text-[9px] font-bold text-blue-600">SC</div>
                            <div className="flex-1 min-w-0">
                              <div className="text-[10px] font-medium text-gray-900 truncate">Content Writer</div>
                              <div className="text-[8px] text-gray-500">StartUp Co • 1w ago</div>
                            </div>
                            <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating accent element */}
                <motion.div
                  animate={{ rotate: [0, 5, 0], y: [0, 10, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br from-[#A78BFA]/40 to-[#E9D5FF]/40 rounded-3xl border border-[#7C5FF5]/30 shadow-xl"
                />
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-gray-400 text-sm flex flex-col items-center gap-2"
          >
            <span>Scroll to explore</span>
            <div className="w-px h-12 bg-gradient-to-b from-[#7C5FF5]/40 to-transparent" />
          </motion.div>
        </motion.div>
      </section>

      {/* Feature 1: Resume Builder - Diagonal Split */}
      <section className="relative py-40 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-bl from-[#F3E8FF]/30 to-transparent" />
        <div className="max-w-[1600px] mx-auto px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block bg-[#7C5FF5]/20 border border-[#7C5FF5]/30 rounded-full px-4 py-2 mb-6">
                <span className="text-sm font-medium text-[#7C5FF5]">01 - Resume Builder</span>
              </div>
              <h2 className="text-6xl font-bold mb-6 leading-tight text-gray-900">
                Build resumes that
                <br />
                <span className="text-[#7C5FF5]">get noticed</span>
              </h2>
              <p className="text-xl text-gray-900 mb-8 leading-relaxed">
                AI-powered resume builder with ATS optimization. Our 100-point Career Forward Score analyzes your resume in real-time and tells you exactly what to improve.
              </p>

              {/* Score breakdown cards */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-white rounded-xl p-4 border border-[#7C5FF5]/30 shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-[#7C5FF5] flex items-center justify-center">
                      <span className="text-white text-sm font-bold">30</span>
                    </div>
                    <h3 className="font-bold text-gray-900">Resume Quality</h3>
                  </div>
                  <ul className="space-y-1.5 text-sm text-gray-800">
                    <li className="flex items-start gap-2">
                      <span className="text-[#7C5FF5] mt-0.5">•</span>
                      <span>Formatting & Structure</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7C5FF5] mt-0.5">•</span>
                      <span>Spelling & Grammar</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7C5FF5] mt-0.5">•</span>
                      <span>Length & Brevity</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#7C5FF5] mt-0.5">•</span>
                      <span>Relevance & Clarity</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-xl p-4 border border-[#A78BFA]/30 shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-[#A78BFA] flex items-center justify-center">
                      <span className="text-white text-sm font-bold">70</span>
                    </div>
                    <h3 className="font-bold text-gray-900">Career Profile</h3>
                  </div>
                  <ul className="space-y-1.5 text-sm text-gray-800">
                    <li className="flex items-start gap-2">
                      <span className="text-[#A78BFA] mt-0.5">•</span>
                      <span>Education & Credentials</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#A78BFA] mt-0.5">•</span>
                      <span>Work History & Tenure</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#A78BFA] mt-0.5">•</span>
                      <span>Employment Gaps</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#A78BFA] mt-0.5">•</span>
                      <span>Market Demand Match</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* ATS Features */}
              <div className="bg-white rounded-xl p-4 border border-gray-200 mb-8 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full" />
                  <h3 className="font-bold text-gray-900">ATS-Optimized Templates</h3>
                </div>
                <p className="text-sm text-gray-800 leading-relaxed">
                  Professional designs that pass Applicant Tracking Systems used by 90% of employers. Clean formatting, proper keyword placement, and machine-readable structure ensure your resume gets seen by human recruiters.
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {[
                  { title: "Real-time AI feedback", desc: "Get instant suggestions as you build your resume" },
                  { title: "Multiple tailored versions", desc: "Create up to 3 resumes optimized for different roles" }
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-1.5 h-1.5 bg-[#7C5FF5] rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <div className="text-gray-900 font-medium mb-0.5">{item.title}</div>
                      <div className="text-gray-800 text-sm leading-relaxed">{item.desc}</div>
                    </div>
                  </motion.li>
                ))}
              </ul>

              {/* Cover Letters */}
              <div className="bg-gradient-to-br from-[#F3E8FF] to-white rounded-xl p-4 border border-[#7C5FF5]/20 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#7C5FF5] flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 mb-1">Job-Matched Cover Letters</h3>
                    <p className="text-sm text-gray-800 leading-relaxed">
                      Generate personalized, professional cover letters tailored to each job posting. Our AI analyzes the job description and highlights your most relevant experience to help you stand out.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, rotate: -5, scale: 0.9 }}
              whileInView={{ opacity: 1, rotate: -3, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-white/90 backdrop-blur-xl border border-[#7C5FF5]/20 rounded-3xl p-6 shadow-2xl transform rotate-[-3deg] hover:rotate-0 transition-transform duration-500">
                {/* Professional resume mockup */}
                <div className="aspect-[8.5/11] bg-white rounded-xl p-8 shadow-lg border border-gray-100 relative overflow-hidden">
                  {/* Score badge - top right corner */}
                  <div className="absolute top-4 right-4">
                    <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-2xl px-4 py-2 shadow-lg">
                      <div className="text-center">
                        <div className="text-2xl font-bold">87</div>
                        <div className="text-[10px] font-medium opacity-90">ATS Score</div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-5">
                    {/* Header - Name and contact */}
                    <div className="border-b-2 border-[#7C5FF5] pb-3">
                      <h1 className="text-2xl font-bold text-gray-900 mb-1">SARAH JOHNSON</h1>
                      <p className="text-sm text-gray-600">Senior Marketing Manager</p>
                      <div className="flex gap-3 text-xs text-gray-500 mt-2">
                        <span>Seattle, WA</span>
                        <span>•</span>
                        <span>sarah.j@email.com</span>
                        <span>•</span>
                        <span>(206) 555-0123</span>
                      </div>
                    </div>

                    {/* Summary section */}
                    <div>
                      <h2 className="text-sm font-bold text-[#7C5FF5] mb-2 uppercase tracking-wide">Professional Summary</h2>
                      <div className="space-y-1">
                        <div className="h-2 bg-gray-200 rounded w-full" />
                        <div className="h-2 bg-gray-200 rounded w-[95%]" />
                        <div className="h-2 bg-gray-200 rounded w-[90%]" />
                      </div>
                    </div>

                    {/* Experience section */}
                    <div>
                      <h2 className="text-sm font-bold text-[#7C5FF5] mb-2 uppercase tracking-wide">Experience</h2>
                      <div className="space-y-3">
                        {/* Job 1 */}
                        <div>
                          <div className="flex justify-between items-start mb-1">
                            <div>
                              <div className="h-2.5 bg-gray-800 rounded w-40 mb-1" />
                              <div className="h-2 bg-gray-500 rounded w-32" />
                            </div>
                            <div className="h-2 bg-gray-400 rounded w-20" />
                          </div>
                          <ul className="space-y-1 mt-2">
                            <li className="flex gap-2">
                              <span className="text-[#7C5FF5] mt-0.5">•</span>
                              <div className="flex-1 space-y-0.5">
                                <div className="h-1.5 bg-gray-300 rounded w-full" />
                                <div className="h-1.5 bg-gray-200 rounded w-[85%]" />
                              </div>
                            </li>
                            <li className="flex gap-2">
                              <span className="text-[#7C5FF5] mt-0.5">•</span>
                              <div className="flex-1 space-y-0.5">
                                <div className="h-1.5 bg-gray-300 rounded w-full" />
                                <div className="h-1.5 bg-gray-200 rounded w-[75%]" />
                              </div>
                            </li>
                          </ul>
                        </div>

                        {/* Job 2 */}
                        <div>
                          <div className="flex justify-between items-start mb-1">
                            <div>
                              <div className="h-2.5 bg-gray-800 rounded w-36 mb-1" />
                              <div className="h-2 bg-gray-500 rounded w-28" />
                            </div>
                            <div className="h-2 bg-gray-400 rounded w-20" />
                          </div>
                          <ul className="space-y-1 mt-2">
                            <li className="flex gap-2">
                              <span className="text-[#7C5FF5] mt-0.5">•</span>
                              <div className="flex-1 h-1.5 bg-gray-300 rounded w-[90%]" />
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Skills section */}
                    <div>
                      <h2 className="text-sm font-bold text-[#7C5FF5] mb-2 uppercase tracking-wide">Skills</h2>
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-[#F3E8FF] text-[#7C5FF5] text-xs font-medium rounded-full border border-[#7C5FF5]/20">Digital Marketing</span>
                        <span className="px-3 py-1 bg-[#E9D5FF] text-[#7C5FF5] text-xs font-medium rounded-full border border-[#A78BFA]/20">SEO/SEM</span>
                        <span className="px-3 py-1 bg-[#F3E8FF] text-[#7C5FF5] text-xs font-medium rounded-full border border-[#7C5FF5]/20">Analytics</span>
                        <span className="px-3 py-1 bg-[#E9D5FF] text-[#7C5FF5] text-xs font-medium rounded-full border border-[#A78BFA]/20">Team Leadership</span>
                      </div>
                    </div>
                  </div>

                  {/* ATS Optimized badge at bottom */}
                  <div className="absolute bottom-4 right-4">
                    <div className="flex items-center gap-1.5 bg-green-50 border border-green-200 rounded-full px-3 py-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <span className="text-xs font-medium text-green-700">ATS Optimized</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature 2: Job Tracker - Reverse Layout */}
      <section className="relative py-40 overflow-hidden bg-gradient-to-tr from-[#E9D5FF] to-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(167,139,250,0.15),transparent_60%)]" />
        <div className="max-w-[1600px] mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, rotate: 5, scale: 0.9 }}
              whileInView={{ opacity: 1, rotate: 3, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative order-2 lg:order-1"
            >
              <div className="bg-white/80 backdrop-blur-xl border border-[#7C5FF5]/20 rounded-3xl p-6 shadow-2xl transform rotate-[3deg] hover:rotate-0 transition-transform duration-500">
                {/* Job tracker mockup */}
                <div className="aspect-video bg-white rounded-2xl p-5 border border-[#7C5FF5]/10">
                  {/* Stats header */}
                  <div className="grid grid-cols-4 gap-2 mb-4">
                    <div className="bg-gradient-to-br from-[#F3E8FF] to-white rounded-lg p-2 border border-[#7C5FF5]/10">
                      <div className="text-lg font-bold text-gray-900">12</div>
                      <div className="text-[9px] text-gray-500">Total Applied</div>
                    </div>
                    <div className="bg-gradient-to-br from-[#E9D5FF] to-white rounded-lg p-2 border border-[#A78BFA]/10">
                      <div className="text-lg font-bold text-[#7C5FF5]">3</div>
                      <div className="text-[9px] text-gray-500">Interviewing</div>
                    </div>
                    <div className="bg-gradient-to-br from-green-50 to-white rounded-lg p-2 border border-green-200/50">
                      <div className="text-lg font-bold text-green-600">1</div>
                      <div className="text-[9px] text-gray-500">Offers</div>
                    </div>
                    <div className="bg-gradient-to-br from-amber-50 to-white rounded-lg p-2 border border-amber-200/50">
                      <div className="text-lg font-bold text-amber-600">0</div>
                      <div className="text-[9px] text-gray-500">Hired</div>
                    </div>
                  </div>

                  {/* Job entries with stoplight colors */}
                  <div className="space-y-2">
                    {/* Green - Active */}
                    <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg p-2.5 hover:shadow-sm transition-shadow">
                      <div className="w-3 h-3 bg-green-500 rounded-full flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-gray-900 truncate">Senior Marketing Manager</div>
                        <div className="text-[10px] text-gray-500">Tech Corp • San Francisco, CA</div>
                      </div>
                      <div className="text-[9px] text-gray-400">2d ago</div>
                    </div>

                    {/* Green - Active */}
                    <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg p-2.5">
                      <div className="w-3 h-3 bg-green-500 rounded-full flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-gray-900 truncate">Product Designer</div>
                        <div className="text-[10px] text-gray-500">Innovate Inc • Remote</div>
                      </div>
                      <div className="text-[9px] text-gray-400">3d ago</div>
                    </div>

                    {/* Yellow - Pending */}
                    <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg p-2.5">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-gray-900 truncate">Content Strategist</div>
                        <div className="text-[10px] text-gray-500">StartUp Co • New York, NY</div>
                      </div>
                      <div className="text-[9px] text-gray-400">5d ago</div>
                    </div>

                    {/* Red - Closed */}
                    <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-lg p-2.5 opacity-60">
                      <div className="w-3 h-3 bg-red-500 rounded-full flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-semibold text-gray-900 truncate">Brand Manager</div>
                        <div className="text-[10px] text-gray-500">Global Brands • Boston, MA</div>
                      </div>
                      <div className="text-[9px] text-gray-400">1w ago</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-1 lg:order-2"
            >
              <div className="inline-block bg-[#6366F1]/20 border border-[#6366F1]/30 rounded-full px-4 py-2 mb-6">
                <span className="text-sm font-medium text-[#6366F1]">02 - Job Tracker</span>
              </div>
              <h2 className="text-6xl font-bold mb-6 leading-tight text-gray-900">
                Never lose track
                <br />
                <span className="text-[#7C5FF5]">of an opportunity</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Organize every application with our intuitive stoplight status system. Track interviews, follow-ups, and offers all in one place.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4 bg-white/80 rounded-xl p-4 backdrop-blur-xl border border-[#7C5FF5]/10">
                  <div className="w-3 h-3 bg-green-500 rounded-full mt-1.5 flex-shrink-0" />
                  <div>
                    <div className="text-gray-900 font-medium mb-1">Active</div>
                    <div className="text-gray-600 text-sm">Applications you're actively pursuing with upcoming interviews or responses</div>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white/80 rounded-xl p-4 backdrop-blur-xl border border-[#7C5FF5]/10">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full mt-1.5 flex-shrink-0" />
                  <div>
                    <div className="text-gray-900 font-medium mb-1">Pending</div>
                    <div className="text-gray-600 text-sm">Submitted applications waiting for a response or next steps</div>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white/80 rounded-xl p-4 backdrop-blur-xl border border-[#7C5FF5]/10">
                  <div className="w-3 h-3 bg-red-500 rounded-full mt-1.5 flex-shrink-0" />
                  <div>
                    <div className="text-gray-900 font-medium mb-1">Closed</div>
                    <div className="text-gray-600 text-sm">Completed applications - offers accepted, rejected, or withdrawn</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature 3: AI Coach - Center Spotlight */}
      <section className="relative py-60 overflow-hidden bg-gradient-to-br from-white via-[#F3E8FF] to-[#E9D5FF]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(124,95,245,0.15),transparent_70%)]" />
        <div className="max-w-4xl mx-auto px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block bg-[#7C5FF5]/20 border border-[#7C5FF5]/30 rounded-full px-4 py-2 mb-8">
              <span className="text-sm font-medium text-[#7C5FF5]">03 - AI Career Coach</span>
            </div>
            <h2 className="text-7xl font-bold mb-8 leading-tight text-gray-900">
              Your personal
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7C5FF5] to-[#A78BFA]">
                AI career coach
              </span>
            </h2>
            <p className="text-2xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              Meet Compass, your 24/7 AI career assistant. Get instant answers, personalized advice, and expert guidance whenever you need it.
            </p>

            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-white/80 backdrop-blur-xl border border-[#7C5FF5]/20 rounded-2xl p-6"
              >
                <div className="text-3xl mb-3">📝</div>
                <div className="text-gray-900 font-semibold mb-2">Resume Help</div>
                <div className="text-gray-600 text-sm">Get instant feedback on your resume and suggestions to improve your score</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white/80 backdrop-blur-xl border border-[#7C5FF5]/20 rounded-2xl p-6"
              >
                <div className="text-3xl mb-3">💼</div>
                <div className="text-gray-900 font-semibold mb-2">Interview Prep</div>
                <div className="text-gray-600 text-sm">Practice common questions and get personalized tips for your specific role</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-white/80 backdrop-blur-xl border border-[#7C5FF5]/20 rounded-2xl p-6"
              >
                <div className="text-3xl mb-3">🎯</div>
                <div className="text-gray-900 font-semibold mb-2">Career Strategy</div>
                <div className="text-gray-600 text-sm">Develop your job search plan and get guidance on your career path</div>
              </motion.div>
            </div>

            <Button
              size="lg"
              asChild
              className="bg-[#7C5FF5] hover:bg-[#6B4FE4] text-white border border-[#7C5FF5]/20 rounded-full px-12 h-14 text-base shadow-lg"
            >
              <Link href="/demo">See how it works</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Stats - Subtle inline section */}
      <section className="relative py-20 overflow-hidden bg-white">
        <div className="max-w-[1600px] mx-auto px-8">
          <div className="bg-gradient-to-br from-[#F3E8FF] to-white backdrop-blur-xl border border-[#7C5FF5]/20 rounded-3xl p-12">
            <div className="grid md:grid-cols-3 gap-12 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <div className="text-5xl font-bold text-gray-900 mb-3">70%</div>
                <div className="text-gray-600">Average Placement Rate</div>
                <div className="text-gray-500 text-sm mt-2">Based on user outcomes</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="text-5xl font-bold text-gray-900 mb-3">3 wks</div>
                <div className="text-gray-600">Average Time to Hire</div>
                <div className="text-gray-500 text-sm mt-2">From first application to offer</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <div className="text-5xl font-bold text-[#7C5FF5] mb-3">Free</div>
                <div className="text-gray-600">For All Job Seekers</div>
                <div className="text-gray-500 text-sm mt-2">No hidden fees, ever</div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA - Full bleed purple */}
      <section className="relative py-40 bg-gradient-to-br from-[#7C5FF5] to-[#A78BFA] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.1),transparent_50%)]" />
        <div className="max-w-5xl mx-auto px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 bg-white/10 border border-white/20 rounded-full px-5 py-2.5 mb-8 backdrop-blur-xl">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="text-sm font-medium text-white">Launching Q2 2027</span>
            </div>

            <h2 className="text-7xl font-bold text-white mb-8 leading-tight">
              Ready to accelerate
              <br />
              your job search?
            </h2>
            <p className="text-2xl text-white/90 mb-6 max-w-2xl mx-auto leading-relaxed">
              Join thousands on the waitlist for exclusive early access to Career Forward.
            </p>
            <p className="text-lg text-white/70 mb-12 max-w-xl mx-auto">
              Be among the first to experience the complete platform when we launch. No payment required.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                asChild
                className="bg-white hover:bg-white/90 text-[#7C5FF5] rounded-full px-16 h-16 text-lg font-semibold shadow-2xl hover:scale-105 transition-all"
              >
                <Link href="/waitlist">
                  Join the Waitlist
                  <ArrowRight className="ml-2 h-6 w-6" />
                </Link>
              </Button>

              <Button
                size="lg"
                variant="outline"
                asChild
                className="rounded-full px-12 h-16 text-lg border-2 border-white/30 text-white hover:bg-white/10 backdrop-blur-xl"
              >
                <Link href="/demo">Watch Demo</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-[#7C5FF5]/10 py-12 bg-white">
        <div className="max-w-[1600px] mx-auto px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <Image
              src="/branding/3.png"
              alt="Career Forward"
              width={40}
              height={40}
              className="opacity-60"
            />
            <div className="flex items-center gap-8 text-sm text-gray-500">
              <Link href="/privacy" className="hover:text-[#7C5FF5] transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-[#7C5FF5] transition-colors">
                Terms
              </Link>
              <Link href="/faq" className="hover:text-[#7C5FF5] transition-colors">
                FAQ
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
