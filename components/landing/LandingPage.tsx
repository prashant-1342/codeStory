"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import LandingNavbar from "./LandingNavbar";
import Footer from "@/components/layout/Footer";

interface LandingPageProps {
  isAuthenticated: boolean;
}

const features = [
  {
    badge: "AI Narrative",
    title: "AI Commit & Weekly Summaries",
    description:
      "Turns dozens of technical commit messages into a clear, plain-English summary of what was shipped, fixed, and improved.",
  },
  {
    badge: "Persona",
    title: "AI Coding Personality",
    description:
      "Analyzes your commit timing, frequency, and repo focus to craft a fun, insightful developer personality profile.",
  },
  {
    badge: "Analytics",
    title: "Commit Activity Graphs",
    description:
      "Visualizes coding momentum and activity trends over time with clean interactive charts for every repository.",
  },
  {
    badge: "Hotspots",
    title: "Most Changed Files",
    description:
      "Automatically highlights which files and modules are evolving fastest so you can see where engineering effort goes.",
  },
  {
    badge: "Overview",
    title: "Repo Health Snapshot",
    description:
      "Instant pulse check on repository status, primary language, stars, forks, and recent maintenance activity.",
  },
  {
    badge: "Workspace",
    title: "Per-Repo Deep Dives",
    description:
      "Switch seamlessly from your high-level developer dashboard into focused analytics for any connected repository.",
  },
];

const steps = [
  {
    step: "01",
    title: "Connect with GitHub",
    description:
      "Sign in securely using official GitHub OAuth. No manual setup, no CLI tools, and no credit card required.",
  },
  {
    step: "02",
    title: "Select Any Repository",
    description:
      "CodeStory fetches your repositories, commit history, and file change metrics in real time.",
  },
  {
    step: "03",
    title: "Read Your CodeStory",
    description:
      "Get AI-generated summaries, visual commit graphs, hotspot files, and your coding personality in seconds.",
  },
];

const securityPillars = [
  {
    title: "Official GitHub OAuth 2.0",
    description:
      "Authentication is handled by NextAuth.js through GitHub's official OAuth flow. We never see or store your GitHub password.",
  },
  {
    title: "Strictly Read-Only Workflow",
    description:
      "CodeStory only reads repository metadata, commit logs, and file stats. It never writes, pushes, edits, or deletes your code.",
  },
  {
    title: "Server-Side Token Handling",
    description:
      "Access tokens remain inside encrypted server-side JWT sessions and are never exposed to third-party ad trackers.",
  },
  {
    title: "Resilient AI + Fast Caching",
    description:
      "Summaries use a multi-model AI pipeline (Groq, Claude, Gemini) with Supabase caching—without storing your full source files.",
  },
];

const techStack = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS",
  "NextAuth.js",
  "GitHub REST API",
  "Supabase",
  "Recharts",
  "Groq · Claude · Gemini",
];

const previewBars = [35, 62, 48, 85, 70, 95, 58, 78, 90, 64];

function PrimaryCTA({
  isAuthenticated,
  label = "Continue with GitHub",
}: {
  isAuthenticated: boolean;
  label?: string;
}) {
  return isAuthenticated ? (
    <Link
      href="/dashboard"
      className="inline-flex items-center justify-center gap-2 bg-gray-900 text-white font-black py-3.5 px-6 rounded-xl hover:bg-gray-800 transition-all duration-200 shadow-[4px_4px_0px_0px_#92400e] hover:shadow-[2px_2px_0px_0px_#92400e] hover:translate-x-0.5 hover:translate-y-0.5 uppercase tracking-wide text-sm"
    >
      Open Dashboard →
    </Link>
  ) : (
    <button
      onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
      className="inline-flex items-center justify-center gap-3 bg-gray-900 text-white font-black py-3.5 px-6 rounded-xl hover:bg-gray-800 transition-all duration-200 shadow-[4px_4px_0px_0px_#92400e] hover:shadow-[2px_2px_0px_0px_#92400e] hover:translate-x-0.5 hover:translate-y-0.5 uppercase tracking-wide text-sm cursor-pointer"
    >
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current shrink-0">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
      {label}
    </button>
  );
}

export default function LandingPage({ isAuthenticated }: LandingPageProps) {
  const [commitsCount, setCommitsCount] = useState("150+");

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch("/api/stats");
        const data = await res.json();
        if (data.count) {
          setCommitsCount(`${data.count}+`);
        }
      } catch {
        // Keep fallback display count
      }
    }
    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-[#f5f0e8] relative overflow-x-hidden flex flex-col">
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="absolute top-12 right-0 w-[460px] h-[460px] bg-amber-200/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[520px] left-0 w-[380px] h-[380px] bg-orange-100/60 rounded-full blur-[100px] pointer-events-none" />

      <LandingNavbar isAuthenticated={isAuthenticated} />

      <main className="relative z-10 flex-1">
        {/* HERO SECTION */}
        <section className="max-w-6xl mx-auto px-6 pt-14 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="inline-flex w-fit">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-700 bg-amber-100 border border-amber-200 px-3 py-1 rounded-full">
                Spotify Wrapped · For Developers
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-[1.05] tracking-tight">
              Turn GitHub commits into a clear{" "}
              <span className="text-amber-600">code story.</span>
            </h1>

            <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
              CodeStory connects to GitHub and translates raw repository history
              into plain-English AI summaries, visual commit graphs, file
              hotspots, and a developer personality profile—so anyone can
              understand what was built.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <PrimaryCTA isAuthenticated={isAuthenticated} />
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center bg-white text-gray-900 border-2 border-gray-900 font-black py-3.5 px-6 rounded-xl shadow-[3px_3px_0px_0px_#1a1a1a] hover:shadow-[1px_1px_0px_0px_#1a1a1a] hover:translate-x-0.5 hover:translate-y-0.5 transition-all duration-200 uppercase tracking-wide text-sm"
              >
                How It Works
              </a>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2 max-w-md">
              {[
                { value: commitsCount, label: "Commits analyzed" },
                { value: "Read-Only", label: "GitHub access" },
                { value: "Free", label: "No credit card" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white border-2 border-gray-900 rounded-xl p-3 text-center shadow-[2px_2px_0px_0px_#1a1a1a]"
                >
                  <div className="text-gray-900 font-black text-base sm:text-lg">
                    {stat.value}
                  </div>
                  <div className="text-gray-500 text-xs font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* LIVE-STYLE PRODUCT PREVIEW MOCKUP */}
          <div className="lg:col-span-6">
            <div className="bg-white border-2 border-gray-900 rounded-2xl p-6 shadow-[8px_8px_0px_0px_#1a1a1a] flex flex-col gap-5">
              <div className="flex items-center justify-between border-b-2 border-gray-900 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-gray-900" />
                  <span className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="w-3 h-3 rounded-full bg-gray-300" />
                  <span className="ml-2 text-xs font-black uppercase tracking-widest text-gray-500">
                    Sample Report · codestory-app
                  </span>
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200 px-2.5 py-0.5 rounded-full">
                  TypeScript
                </span>
              </div>

              <div className="bg-[#f5f0e8] border-2 border-gray-900 rounded-xl p-4 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black uppercase tracking-widest text-amber-700">
                    ◈ AI Weekly Summary
                  </span>
                  <span className="text-[11px] font-bold text-gray-500">
                    Last 14 days
                  </span>
                </div>
                <p className="text-sm text-gray-800 leading-relaxed font-medium">
                  Shipped GitHub OAuth login, built interactive Recharts commit
                  visualizations, and added a multi-provider AI fallback pipeline
                  with Supabase caching for faster repo insights.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="border-2 border-gray-900 rounded-xl p-4 flex flex-col gap-3">
                  <span className="text-xs font-black uppercase tracking-widest text-gray-500">
                    Commit Momentum
                  </span>
                  <div className="flex items-end gap-1.5 h-16">
                    {previewBars.map((height, idx) => (
                      <div
                        key={idx}
                        className="flex-1 bg-amber-500 border border-gray-900 rounded-t"
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="border-2 border-gray-900 rounded-xl p-4 flex flex-col justify-between gap-2">
                  <span className="text-xs font-black uppercase tracking-widest text-gray-500">
                    Coding Personality
                  </span>
                  <div>
                    <div className="text-base font-black text-gray-900 uppercase">
                      Midnight Architect
                    </div>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Consistent builder · High UI & API focus
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500 pt-1">
                <span className="font-bold text-gray-700">
                  Hotspot:{" "}
                  <code className="bg-amber-50 border border-amber-200 text-amber-800 px-1.5 py-0.5 rounded font-mono">
                    app/dashboard/page.tsx
                  </code>
                </span>
                <span className="font-semibold">42 commits analyzed</span>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT / FOR HR & RECRUITERS */}
        <section
          id="about"
          className="border-y-2 border-gray-900 bg-white py-20"
        >
          <div className="max-w-6xl mx-auto px-6 flex flex-col gap-12">
            <div className="max-w-2xl flex flex-col gap-3">
              <span className="text-xs font-black uppercase tracking-widest text-amber-700">
                About The Project
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight uppercase">
                Why CodeStory exists<span className="text-amber-600">.</span>
              </h2>
              <p className="text-gray-600 text-base leading-relaxed">
                Raw GitHub commit logs are written for developers, not humans
                reviewing a portfolio. CodeStory bridges that gap by turning
                technical git history into a clear, visual breakdown of real
                engineering work.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  audience: "For Recruiters & HR",
                  title: "Understand Impact in Seconds",
                  body: "No need to decode raw git diffs. Read plain-English AI summaries of what a candidate built, which files mattered most, and how consistently they ship.",
                },
                {
                  audience: "For Developers",
                  title: "Your Engineering Highlight Reel",
                  body: "Reflect on your weekly progress, discover your coding personality, and share a clean, story-driven view of your repositories.",
                },
                {
                  audience: "For Engineering Leads",
                  title: "Spot Health & Hotspots Fast",
                  body: "See commit velocity graphs, repository health snapshots, and most-changed files at a glance without digging through branches.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="bg-[#f5f0e8] border-2 border-gray-900 rounded-2xl p-6 shadow-[4px_4px_0px_0px_#1a1a1a] flex flex-col gap-3"
                >
                  <span className="text-xs font-black uppercase tracking-widest text-amber-700 bg-amber-100 border border-amber-200 px-2.5 py-1 rounded-full w-fit">
                    {card.audience}
                  </span>
                  <h3 className="text-xl font-black text-gray-900 tracking-tight">
                    {card.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURES GRID */}
        <section id="features" className="max-w-6xl mx-auto px-6 py-20">
          <div className="flex flex-col gap-3 max-w-2xl mb-12">
            <span className="text-xs font-black uppercase tracking-widest text-amber-700">
              Product Features
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight uppercase">
              Everything inside your dashboard
              <span className="text-amber-600">.</span>
            </h2>
            <p className="text-gray-600 text-base">
              Built end-to-end with live GitHub data, interactive charts, and
              resilient multi-provider AI analysis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white border-2 border-gray-900 rounded-2xl p-6 shadow-[4px_4px_0px_0px_#1a1a1a] hover:shadow-[6px_6px_0px_0px_#92400e] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200 flex flex-col gap-3"
              >
                <span className="text-[11px] font-black uppercase tracking-widest text-amber-700 bg-amber-100 border border-amber-200 px-2.5 py-0.5 rounded-full w-fit">
                  {feature.badge}
                </span>
                <h3 className="text-lg font-black text-gray-900 tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section
          id="how-it-works"
          className="border-y-2 border-gray-900 bg-white py-20"
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col gap-3 max-w-2xl mb-12">
              <span className="text-xs font-black uppercase tracking-widest text-amber-700">
                Simple Workflow
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight uppercase">
                From GitHub login to insight in 3 steps
                <span className="text-amber-600">.</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {steps.map((item) => (
                <div
                  key={item.step}
                  className="bg-[#f5f0e8] border-2 border-gray-900 rounded-2xl p-6 shadow-[4px_4px_0px_0px_#1a1a1a] flex flex-col gap-3"
                >
                  <span className="text-3xl font-black text-amber-600 tracking-tighter">
                    {item.step}
                  </span>
                  <h3 className="text-xl font-black text-gray-900 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SYSTEM ARCHITECTURE FLOWCHART (FOR INTERVIEWERS) */}
        <section id="architecture" className="max-w-6xl mx-auto px-6 pt-20 pb-4">
          <div className="bg-white border-2 border-gray-900 rounded-3xl p-8 sm:p-10 shadow-[8px_8px_0px_0px_#1a1a1a] flex flex-col gap-8">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="text-xs font-black uppercase tracking-widest text-amber-700 bg-amber-100 border border-amber-200 px-3 py-1 rounded-full w-fit">
                System Architecture
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight uppercase">
                End-to-End Request Flow<span className="text-amber-600">.</span>
              </h2>
              <p className="text-gray-600 text-base leading-relaxed">
                How CodeStory authenticates with GitHub, secures OAuth tokens
                server-side, caches insights in Supabase, and routes AI
                requests with automatic model fallback.
              </p>
            </div>

            {/* Row 1: Auth & Data Ingestion */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr] gap-4 items-stretch">
              <div className="bg-[#f5f0e8] border-2 border-gray-900 rounded-2xl p-5 shadow-[3px_3px_0px_0px_#1a1a1a] flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest bg-gray-900 text-[#f5f0e8] px-2 py-0.5 rounded">
                    1 · OAuth 2.0
                  </span>
                  <span className="text-xs font-bold text-amber-700">NextAuth.js</span>
                </div>
                <h3 className="text-base font-black text-gray-900">
                  GitHub Sign-In
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  User authorizes via GitHub OAuth (<code>read:user</code>,{" "}
                  <code>repo</code>). Callback exchanges code for access token.
                </p>
              </div>

              <div className="flex items-center justify-center text-amber-600 font-black text-2xl rotate-90 lg:rotate-0">
                →
              </div>

              <div className="bg-[#f5f0e8] border-2 border-gray-900 rounded-2xl p-5 shadow-[3px_3px_0px_0px_#1a1a1a] flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest bg-gray-900 text-[#f5f0e8] px-2 py-0.5 rounded">
                    2 · Session
                  </span>
                  <span className="text-xs font-bold text-amber-700">Server JWT</span>
                </div>
                <h3 className="text-base font-black text-gray-900">
                  Encrypted Token
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  <code>accessToken</code> &amp; <code>username</code> are stored
                  in a signed server-side JWT (<code>NEXTAUTH_SECRET</code>).
                </p>
              </div>

              <div className="flex items-center justify-center text-amber-600 font-black text-2xl rotate-90 lg:rotate-0">
                →
              </div>

              <div className="bg-[#f5f0e8] border-2 border-gray-900 rounded-2xl p-5 shadow-[3px_3px_0px_0px_#1a1a1a] flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest bg-gray-900 text-[#f5f0e8] px-2 py-0.5 rounded">
                    3 · Fetch
                  </span>
                  <span className="text-xs font-bold text-amber-700">GitHub REST</span>
                </div>
                <h3 className="text-base font-black text-gray-900">
                  Repo &amp; Commit Data
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Server fetches repositories, commit logs, repo health, and
                  most-changed files using the session token.
                </p>
              </div>
            </div>

            {/* Connector Down */}
            <div className="flex justify-center">
              <div className="flex items-center gap-2 bg-amber-100 border-2 border-gray-900 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest text-gray-900">
                <span>↓</span> Server API Routes (<code>/api/ai/*</code>)
              </div>
            </div>

            {/* Row 2: Cache, Multi-LLM Fallback, and UI */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr] gap-4 items-stretch">
              <div className="bg-[#f5f0e8] border-2 border-gray-900 rounded-2xl p-5 shadow-[3px_3px_0px_0px_#1a1a1a] flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest bg-amber-600 text-white px-2 py-0.5 rounded">
                    4 · Cache
                  </span>
                  <span className="text-xs font-bold text-gray-600">Supabase</span>
                </div>
                <h3 className="text-base font-black text-gray-900">
                  Lookup &amp; Store
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Checks <code>summaries</code> table first. Cache hit returns
                  immediately; cache miss triggers AI generation.
                </p>
              </div>

              <div className="flex items-center justify-center text-amber-600 font-black text-2xl rotate-90 lg:rotate-0">
                →
              </div>

              <div className="bg-amber-50 border-2 border-gray-900 rounded-2xl p-5 shadow-[3px_3px_0px_0px_#92400e] flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest bg-gray-900 text-[#f5f0e8] px-2 py-0.5 rounded">
                    5 · AI Pipeline
                  </span>
                  <span className="text-xs font-bold text-amber-700">Auto-Fallback</span>
                </div>
                <h3 className="text-base font-black text-gray-900">
                  Multi-LLM Engine
                </h3>
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-black text-gray-800 pt-0.5">
                  <span className="bg-white border border-gray-900 px-2 py-0.5 rounded">
                    Groq Llama 3.3
                  </span>
                  <span className="text-amber-600">→</span>
                  <span className="bg-white border border-gray-900 px-2 py-0.5 rounded">
                    Claude 3.5
                  </span>
                  <span className="text-amber-600">→</span>
                  <span className="bg-white border border-gray-900 px-2 py-0.5 rounded">
                    Gemini
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-center text-amber-600 font-black text-2xl rotate-90 lg:rotate-0">
                →
              </div>

              <div className="bg-[#f5f0e8] border-2 border-gray-900 rounded-2xl p-5 shadow-[3px_3px_0px_0px_#1a1a1a] flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-widest bg-gray-900 text-[#f5f0e8] px-2 py-0.5 rounded">
                    6 · UI
                  </span>
                  <span className="text-xs font-bold text-amber-700">React + Recharts</span>
                </div>
                <h3 className="text-base font-black text-gray-900">
                  Interactive Dashboard
                </h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Renders AI summaries, commit graphs, file hotspots, and
                  coding personality in real time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECURITY & PRIVACY */}
        <section id="security" className="max-w-6xl mx-auto px-6 py-20">
          <div className="bg-white text-gray-900 border-2 border-gray-900 rounded-3xl p-8 sm:p-12 shadow-[8px_8px_0px_0px_#1a1a1a] flex flex-col gap-10">
            <div className="flex flex-col gap-3 max-w-2xl">
              <span className="text-xs font-black uppercase tracking-widest text-amber-700 bg-amber-100 border border-amber-200 px-3 py-1 rounded-full w-fit">
                Security & Privacy
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight uppercase">
                Built with read-only trust at the core
                <span className="text-amber-600">.</span>
              </h2>
              <p className="text-gray-600 text-base leading-relaxed">
                Connecting your GitHub account shouldn&apos;t feel risky.
                CodeStory is engineered to inspect activity safely without ever
                touching or altering your repositories.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {securityPillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="bg-[#f5f0e8] border-2 border-gray-900 rounded-2xl p-6 shadow-[3px_3px_0px_0px_#1a1a1a] flex flex-col gap-2"
                >
                  <h3 className="text-base font-black text-gray-900 uppercase tracking-wide">
                    <span className="text-amber-600 mr-1.5">✓</span>
                    {pillar.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TECH STACK + FINAL CTA */}
        <section className="max-w-6xl mx-auto px-6 pb-20 flex flex-col gap-12">
          <div className="bg-white border-2 border-gray-900 rounded-2xl p-6 sm:p-8 shadow-[4px_4px_0px_0px_#1a1a1a] flex flex-col gap-4">
            <span className="text-xs font-black uppercase tracking-widest text-gray-500">
              Engineering Stack
            </span>
            <div className="flex flex-wrap gap-2.5">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-black uppercase tracking-wide bg-[#f5f0e8] border-2 border-gray-900 text-gray-900 px-3 py-1.5 rounded-lg"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-amber-100 border-2 border-gray-900 rounded-3xl p-8 sm:p-12 shadow-[6px_6px_0px_0px_#1a1a1a] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900 uppercase tracking-tight">
                Ready to see your GitHub story?
              </h2>
              <p className="text-gray-700 text-sm sm:text-base">
                Sign in with GitHub in one click and explore your AI summaries,
                commit graphs, and coding personality.
              </p>
            </div>
            <PrimaryCTA isAuthenticated={isAuthenticated} label="Get Started Free" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
