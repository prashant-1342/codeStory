"use client";

import { useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";

interface LandingNavbarProps {
  isAuthenticated: boolean;
}

const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Features", href: "/#features" },
  { label: "System Flow", href: "/#architecture" },
  { label: "Security", href: "/#security" },
];

export default function LandingNavbar({ isAuthenticated }: LandingNavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full border-b-2 border-gray-900 bg-[#f5f0e8]/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-3.5 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 bg-gray-900 rounded flex items-center justify-center">
            <span className="text-[#f5f0e8] text-xs font-black tracking-tighter">CS</span>
          </div>
          <span className="text-gray-900 font-black text-xl tracking-tight uppercase">
            Code<span className="text-amber-600">Story</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-black uppercase tracking-widest text-gray-600 hover:text-gray-900 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          {isAuthenticated ? (
            <Link
              href="/dashboard"
              className="text-xs font-black uppercase tracking-wide bg-gray-900 text-white border-2 border-gray-900 px-4 py-2 rounded-lg shadow-[3px_3px_0px_0px_#92400e] hover:shadow-[1px_1px_0px_0px_#92400e] hover:translate-x-0.5 hover:translate-y-0.5 transition-all duration-200"
            >
              Open Dashboard →
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="text-xs font-black uppercase tracking-wide text-gray-800 hover:text-amber-700 px-3 py-2 transition-colors"
              >
                Sign In
              </Link>
              <button
                onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
                className="text-xs font-black uppercase tracking-wide bg-gray-900 text-white border-2 border-gray-900 px-4 py-2 rounded-lg shadow-[3px_3px_0px_0px_#92400e] hover:shadow-[1px_1px_0px_0px_#92400e] hover:translate-x-0.5 hover:translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                Connect GitHub
              </button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="md:hidden p-2 rounded-lg border-2 border-gray-900 bg-white text-gray-900"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t-2 border-gray-900 bg-[#f5f0e8] px-6 py-4 flex flex-col gap-4">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-black uppercase tracking-widest text-gray-700 hover:text-gray-900"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2 border-t border-gray-300 flex flex-col gap-2">
            {isAuthenticated ? (
              <Link
                href="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="text-center text-xs font-black uppercase tracking-wide bg-gray-900 text-white py-3 rounded-lg"
              >
                Open Dashboard →
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="text-center text-xs font-black uppercase tracking-wide border-2 border-gray-900 bg-white text-gray-900 py-2.5 rounded-lg"
                >
                  Sign In
                </Link>
                <button
                  onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
                  className="text-center text-xs font-black uppercase tracking-wide bg-gray-900 text-white py-3 rounded-lg cursor-pointer"
                >
                  Connect GitHub
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
