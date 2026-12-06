"use client";

import { useEffect, useState } from "react";
import { CommitChurnItem, GithubCommit } from "@/lib/github";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

interface Props {
  commits: GithubCommit[];
  owner: string;
  repo: string;
}

export default function CodeChurn({ commits, owner, repo }: Props) {
  const [perCommit, setPerCommit] = useState<CommitChurnItem[]>([]);
  const [totals, setTotals] = useState({ additions: 0, deletions: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function fetchChurn() {
      try {
        const res = await fetch("/api/github/stats", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ commits, owner, repo }),
        });
        const data = await res.json();
        if (!active) return;
        const items: CommitChurnItem[] = data.stats?.perCommit ?? [];
        setPerCommit([...items].reverse());
        setTotals({
          additions: data.stats?.totalAdditions ?? 0,
          deletions: data.stats?.totalDeletions ?? 0,
        });
      } catch {
        // Keep empty state on error
      } finally {
        if (active) setLoading(false);
      }
    }
    fetchChurn();
    return () => {
      active = false;
    };
  }, [commits, owner, repo]);

  const totalLines = totals.additions + totals.deletions;
  const churnRatio = totalLines > 0 ? Math.round((totals.deletions / totalLines) * 100) : 0;
  const netLines = totals.additions - totals.deletions;

  return (
    <div className="bg-white border-2 border-gray-900 rounded-xl p-6 flex flex-col gap-4 shadow-[3px_3px_0px_0px_#1a1a1a]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <span className="text-gray-900 font-black text-sm uppercase tracking-widest">
            Code Churn
          </span>
          <span className="text-gray-400 text-xs font-medium">
            Additions vs. deletions across last 15 commits
          </span>
        </div>

        {!loading && (
          <div className="flex items-center gap-2 text-xs font-black">
            <span className="bg-amber-100 text-amber-800 border border-amber-200 px-2.5 py-1 rounded-full uppercase">
              Churn: {churnRatio}%
            </span>
            <span className="bg-[#f5f0e8] text-gray-900 border border-gray-900 px-2.5 py-1 rounded-full uppercase">
              Net: {netLines >= 0 ? `+${netLines.toLocaleString()}` : netLines.toLocaleString()}
            </span>
          </div>
        )}
      </div>

      {loading ? (
        <div className="h-[180px] bg-gray-100 rounded-lg animate-pulse" />
      ) : perCommit.length === 0 ? (
        <p className="text-gray-400 text-sm">No churn data available</p>
      ) : (
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={perCommit} barGap={2}>
            <CartesianGrid vertical={false} stroke="rgba(0,0,0,0.05)" />
            <XAxis
              dataKey="sha"
              tick={{ fill: "#9ca3af", fontSize: 10 }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              tick={{ fill: "#9ca3af", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              width={32}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#ffffff",
                border: "2px solid #1a1a1a",
                borderRadius: "8px",
                color: "#111827",
                fontSize: "12px",
                fontWeight: "bold",
                boxShadow: "3px 3px 0px #1a1a1a",
              }}
              cursor={{ fill: "rgba(0,0,0,0.03)" }}
            />
            <Bar dataKey="additions" name="Added" fill="#16a34a" radius={[3, 3, 0, 0]} />
            <Bar dataKey="deletions" name="Deleted" fill="#dc2626" radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
