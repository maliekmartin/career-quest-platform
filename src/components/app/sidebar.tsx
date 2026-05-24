"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Briefcase,
  Sparkles,
  Settings,
  LogOut,
  User,
} from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useTheme } from "@/lib/theme-context";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Job Tracker", href: "/job-tracker", icon: Briefcase },
  { name: "AI Coach", href: "/ai-coach", icon: Sparkles },
];

interface UserProfile {
  firstName: string;
  lastName: string;
  email: string;
  profilePhotoUrl: string | null;
}

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    fetchUserProfile();
  }, []);

  const fetchUserProfile = async () => {
    try {
      const res = await fetch("/api/profile");
      if (res.ok) {
        const data = await res.json();
        setUser(data.profile);
      }
    } catch (error) {
      console.error("Failed to fetch profile:", error);
    }
  };

  const handleSignOut = async () => {
    setIsSigningOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/signin");
    } catch (error) {
      console.error("Sign out error:", error);
      setIsSigningOut(false);
    }
  };

  return (
    <aside
      className={`fixed left-0 top-0 bottom-0 w-64 flex flex-col border-r transition-colors duration-300 ${
        isDark
          ? "bg-gray-900 border-gray-800"
          : "bg-white border-gray-100"
      }`}
      role="navigation"
      aria-label="Job seeker sidebar navigation"
    >
      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-lg"
      >
        Skip to main content
      </a>

      {/* Logo */}
      <div className={`p-6 border-b transition-colors ${isDark ? "border-gray-800" : "border-gray-100"}`}>
        <Link
          href="/dashboard"
          className="flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-lg"
          aria-label="Career Forward - Go to dashboard"
        >
          <Image
            src="/branding/career-forward-full.png"
            alt="Career Forward - Your Path to Employment"
            width={180}
            height={45}
          />
          <span className={`mt-1 text-xs font-semibold tracking-wide ${isDark ? "text-[#4FD1C5]" : "text-[#0D9488]"}`}>
            Job Tracker CRM
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 overflow-y-auto" aria-label="Main navigation">
        <ul className="space-y-1" role="list">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                    isActive
                      ? "bg-[#0D9488] dark:bg-[#4FD1C5] text-white dark:text-[#0F172A]"
                      : isDark
                      ? "text-gray-400 hover:bg-gray-800 hover:text-white"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom */}
      <div className={`p-4 border-t transition-colors ${isDark ? "border-gray-800" : "border-gray-100"}`}>
        {/* Theme Toggle */}
        <div className="flex items-center justify-between px-3 py-2 mb-2">
          <span className={`text-sm font-medium ${isDark ? "text-gray-400" : "text-gray-600"}`}>
            Theme
          </span>
          <ThemeToggle variant="icon" />
        </div>

        <Link
          href="/settings"
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
            isDark
              ? "text-gray-400 hover:bg-gray-800 hover:text-white"
              : "text-gray-600 hover:bg-gray-50"
          }`}
        >
          <Settings className="h-5 w-5" aria-hidden="true" />
          Settings
        </Link>
        <button
          onClick={handleSignOut}
          disabled={isSigningOut}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all mt-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 ${
            isDark
              ? "text-red-400 hover:bg-red-500/10"
              : "text-red-600 hover:bg-red-50"
          } ${isSigningOut ? "opacity-50 cursor-not-allowed" : ""}`}
          aria-label="Sign out of your account"
        >
          <LogOut className={`h-5 w-5 ${isSigningOut ? "animate-spin" : ""}`} aria-hidden="true" />
          {isSigningOut ? "Signing Out..." : "Sign Out"}
        </button>
      </div>

      {/* User Profile */}
      <div className={`p-4 border-t transition-colors ${isDark ? "border-gray-800" : "border-gray-100"}`}>
        <div className="flex items-center gap-3">
          {user?.profilePhotoUrl ? (
            <img
              src={user.profilePhotoUrl}
              alt={`${user.firstName} ${user.lastName}`}
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isDark ? "bg-[#4FD1C5]/20" : "bg-[#0D9488]/10"}`}>
              <User className={`h-5 w-5 ${isDark ? "text-[#4FD1C5]" : "text-[#0D9488]"}`} />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className={`text-sm font-medium truncate ${isDark ? "text-white" : "text-[#0F172A]"}`}>
              {user ? `${user.firstName} ${user.lastName}` : "Loading..."}
            </p>
            <p className={`text-xs truncate ${isDark ? "text-gray-400" : "text-gray-500"}`}>
              {user?.email || ""}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
