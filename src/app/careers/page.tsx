"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Mail, Briefcase } from "lucide-react";
import { HeaderNav } from "@/components/landing/header-nav";

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <HeaderNav />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-50 via-white to-purple-100">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(147,51,234,0.08),transparent_60%)]" />

        <div className="max-w-4xl mx-auto px-8 relative z-10 text-center py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-purple-400 text-white rounded-full px-5 py-2.5 mb-8 shadow-lg shadow-purple-600/30">
              <Briefcase className="w-4 h-4" />
              <span className="text-sm font-semibold">Join Our Mission</span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-8 text-gray-900 leading-tight">
              Are you interested in changing the way job seekers{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-purple-400">
                engage in the market?
              </span>
            </h1>

            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
              Career Forward is powered and built by Martin Built Strategies. We're building the future of workforce development, and we'd love to hear from you.
            </p>

            <Button
              size="lg"
              asChild
              className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-12 h-16 text-lg font-semibold shadow-2xl shadow-purple-600/30 hover:scale-105 transition-all"
            >
              <a href="mailto:support@martinbuiltstrategies.com">
                <Mail className="mr-3 h-5 w-5" />
                Get in Touch
              </a>
            </Button>

            <p className="text-sm text-gray-500 mt-6">
              Email us at{" "}
              <a
                href="mailto:support@martinbuiltstrategies.com"
                className="text-purple-600 hover:underline font-medium"
              >
                support@martinbuiltstrategies.com
              </a>
            </p>
          </motion.div>

          {/* Martin Built Strategies Credit */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-20 pt-12 border-t border-purple-600/20"
          >
            <p className="text-sm text-gray-600 mb-4">
              Powered and Built by
            </p>
            <a
              href="https://martinbuiltstrategies.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-purple-400 hover:opacity-80 transition-opacity">
                Martin Built Strategies
              </p>
            </a>
            <p className="text-sm text-gray-500 mt-2">
              Consulting • Software Development • Business Strategy
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-purple-50 to-white border-t border-purple-600/10 py-16">
        <div className="max-w-[1600px] mx-auto px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div className="md:col-span-1">
              <Image
                src="/branding/logo-full.png"
                alt="Career Forward"
                width={240}
                height={72}
                className="h-56 w-auto mb-4"
              />
              <p className="text-purple-600 font-semibold text-lg mb-4">
                Your Path to Employment
              </p>
              <div className="flex items-center gap-3 mb-4">
                <a
                  href="https://www.linkedin.com/company/yourpathtoemployment/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-purple-100 hover:bg-purple-600 text-purple-600 hover:text-white flex items-center justify-center transition-all duration-200"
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
                  className="w-10 h-10 rounded-full bg-purple-100 hover:bg-purple-600 text-purple-600 hover:text-white flex items-center justify-center transition-all duration-200"
                  aria-label="Follow us on Facebook"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"/>
                  </svg>
                </a>
              </div>
              <p className="text-xs text-gray-500">
                Powered by Martin Built Strategies
              </p>
            </div>

            <div>
              <h3 className="text-gray-900 font-bold mb-4">Company</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/about" className="text-gray-600 hover:text-purple-600 transition-colors text-sm">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-gray-600 hover:text-purple-600 transition-colors text-sm">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="/careers" className="text-gray-600 hover:text-purple-600 transition-colors text-sm">
                    Careers
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-gray-900 font-bold mb-4">Support</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/privacy" className="text-gray-600 hover:text-purple-600 transition-colors text-sm">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-gray-600 hover:text-purple-600 transition-colors text-sm">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="text-gray-600 hover:text-purple-600 transition-colors text-sm">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-purple-600/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Career Forward. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-gray-600">Launching Q2 2027</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
