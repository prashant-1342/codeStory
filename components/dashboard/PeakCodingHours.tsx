"use client";

import { GithubCommit } from "@/lib/github";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";

interface Props {
  commits: GithubCommit[];
}

function formatHourLabel(hour: number): string {
  if (hour === 0) return "12a";
  if (hour === 12) return "12p";
  return hour < 12 ? `${hour}a` : `${hour - 12}p`;
}

function getTimePeriod(hour: number): string {
  if (hour >= 5 && hour < 12) return "Morning Builder";
  if (hour >= 12 && hour < 17) return "Afternoon Flow";
  if (hour >= 17 && hour < 22) return "Evening Shipper";
  return "Late-Night Coder";
}

function processHourlyCommits(commits: GithubCommit[]) {
  const counts = Array.from({ length: 24 }, (_, hour) => ({
    hour,
    label: formatHourLabel(hour),
    commits: 0,
  }));

  commits.forEach((commit) => {
    const date = new Date(commit.commit.author.date);
    if (!Number.isNaN(date.getTime())) {
      counts[date.getHours()].commits += 1;
    }
  });

  let peakHour = 0;
  let peakCount = 0;
  counts.forEach((item) => {
    if (item.commits > peakCount) {
      peakCount = item.commits;
      peakHour = item.hour;
    }
  });

  return {
    data: counts,
    peakHour,
    peakCount,
    period: getTimePeriod(peakHour),
  };
}

export default function PeakCodingHours({ commits }: Props) {
  const { data, peakHour, peakCount, period } = processHourlyCommits(commits);

  return (
    <div className="bg-white border-2 border-gray-900 rounded-xl p-6 flex flex-col gap-4 shadow-[3px_3px_0px_0px_#1a1a1a]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <span className="text-gray-900 font-black text-sm uppercase tracking-widest">
            Peak Coding Hours
          </span>
          <span className="text-gray-400 text-xs font-medium">
            24-hour commit distribution
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-black uppercase tracking-wide text-amber-800 bg-amber-100 border border-amber-200 px-2.5 py-1 rounded-full">
            {peakCount > 0 ? `Peak: ${formatHourLabel(peakHour)} · ${period}` : "No commit timing yet"}
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} barSize={10}>
          <CartesianGrid vertical={false} stroke="rgba(0,0,0,0.05)" />
          <XAxis
            dataKey="label"
            tick={{ fill: "#9ca3af", fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            interval={2}
          />
          <YAxis
            tick={{ fill: "#9ca3af", fontSize: 11 }}
            tickLine={false}
            axisLine={false}
            allowDecimals={false}
            width={22}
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
          <Bar dataKey="commits" radius={[3, 3, 0, 0]}>
            {data.map((entry) => (
              <Cell
                key={entry.hour}
                fill={entry.hour === peakHour && peakCount > 0 ? "#d97706" : "#1f2937"}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
