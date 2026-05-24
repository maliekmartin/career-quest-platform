"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function HeaderNav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/#features", label: "Features" },
    { href: "/#pricing", label: "Pricing" },
    { href: "/faq", label: "FAQ" },
    { href: "/waitlist", label: "Waitlist" },
  ];

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
          isScrolled
            ? "bg-white/80 backdrop-blur-md border-b border-gray-100"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between py-3">
            {/* Logo - Left */}
            <Link href="/" className="flex items-center z-10">
              <Image
                src="/branding/logo-full.png"
                alt="Career Forward"
                width={240}
                height={72}
                className="h-20 w-auto"
                priority
              />
            </Link>

            {/* Desktop Navigation - Center */}
            <nav className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* CTAs - Right */}
            <div className="hidden lg:flex items-center gap-3">
              <Button
                asChild
                variant="ghost"
                className="text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-full font-medium focus:outline-2 focus:outline-purple-600 focus:outline-offset-2"
              >
                <Link href="/waitlist">Sign in</Link>
              </Button>
              <Button
                asChild
                className="bg-gray-900 hover:bg-gray-800 text-white rounded-full px-6 font-medium focus:outline-2 focus:outline-purple-600 focus:outline-offset-2"
              >
                <Link href="/waitlist">Get started free</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors focus:outline-2 focus:outline-purple-600 focus:outline-offset-2"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[calc(100%)] left-0 right-0 z-20 lg:hidden bg-white/95 backdrop-blur-md border-b border-gray-100"
          >
            <nav className="max-w-7xl mx-auto px-6 py-6">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-50 transition-colors py-3 px-3 rounded-lg"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-gray-100">
                  <Button
                    asChild
                    variant="ghost"
                    className="justify-start text-gray-700 hover:bg-gray-50 focus:outline-2 focus:outline-purple-600 focus:outline-offset-2"
                  >
                    <Link href="/waitlist" onClick={() => setIsMobileMenuOpen(false)}>
                      Sign in
                    </Link>
                  </Button>
                  <Button
                    asChild
                    className="bg-gray-900 hover:bg-gray-800 text-white focus:outline-2 focus:outline-purple-600 focus:outline-offset-2"
                  >
                    <Link href="/waitlist" onClick={() => setIsMobileMenuOpen(false)}>
                      Get started free
                    </Link>
                  </Button>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
