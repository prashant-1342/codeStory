"use client";

import { useState } from "react";
import { GithubCommit } from "@/lib/github";

interface SourceItem {
  sha: string;
  filename: string;
  message: string;
  score: number;
}

interface Props {
  commits: GithubCommit[];
  owner: string;
  repo: string;
}

const sampleQuestions = [
  "What were the most important changes recently?",
  "Which files had the biggest updates or refactors?",
  "Were any bugs or auth issues fixed?",
];

export default function RepoRAGChat({ commits, owner, repo }: Props) {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [sources, setSources] = useState<SourceItem[]>([]);
  const [meta, setMeta] = useState<{ chunkCount: number; embeddingMode: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function askQuestion(questionText: string) {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    setQuery(trimmed);
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/ai/rag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: trimmed, owner, repo, commits }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to query repository");
      }

      setAnswer(data.answer);
      setSources(data.sources ?? []);
      setMeta({
        chunkCount: data.chunkCount ?? 0,
        embeddingMode: data.embeddingMode ?? "local-tfidf-hash",
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white border-2 border-gray-900 rounded-xl p-6 flex flex-col gap-4 shadow-[3px_3px_0px_0px_#1a1a1a]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <span className="text-gray-900 font-black text-sm uppercase tracking-widest">
            Ask This Repo · RAG Q&amp;A
          </span>
          <span className="text-gray-400 text-xs font-medium">
            Grounded answers retrieved from commit messages &amp; code diffs
          </span>
        </div>
        <span className="text-[11px] font-black uppercase tracking-wider text-amber-800 bg-amber-100 border border-amber-200 px-2.5 py-0.5 rounded-full">
          Vector Search + LLM
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {sampleQuestions.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => askQuestion(q)}
            disabled={loading || commits.length === 0}
            className="text-xs font-bold text-gray-700 bg-[#f5f0e8] border border-gray-900 px-3 py-1.5 rounded-lg hover:bg-amber-100 transition-colors cursor-pointer disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          askQuestion(query);
        }}
        className="flex flex-col sm:flex-row gap-2"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask about recent commits, diffs, or file changes..."
          className="flex-1 bg-[#f5f0e8] border-2 border-gray-900 rounded-xl px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
        />
        <button
          type="submit"
          disabled={loading || !query.trim() || commits.length === 0}
          className="bg-gray-900 text-white font-black text-xs uppercase tracking-wider px-5 py-2.5 rounded-xl shadow-[2px_2px_0px_0px_#92400e] hover:bg-gray-800 transition-all cursor-pointer disabled:opacity-50"
        >
          {loading ? "Searching..." : "Ask AI"}
        </button>
      </form>

      {error && (
        <p className="text-xs font-bold text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {error}
        </p>
      )}

      {answer && (
        <div className="bg-[#f5f0e8] border-2 border-gray-900 rounded-xl p-4 flex flex-col gap-3">
          <div className="flex items-center justify-between text-[11px] font-black uppercase tracking-widest text-amber-700">
            <span>Grounded Answer</span>
            {meta && (
              <span className="text-gray-500">
                {meta.chunkCount} chunks indexed · {meta.embeddingMode}
              </span>
            )}
          </div>
          <p className="text-sm text-gray-800 whitespace-pre-wrap leading-relaxed">
            {answer}
          </p>

          {sources.length > 0 && (
            <div className="pt-2 border-t border-gray-300 flex flex-col gap-2">
              <span className="text-[11px] font-black uppercase tracking-widest text-gray-500">
                Retrieved Diff Sources
              </span>
              <div className="flex flex-wrap gap-2">
                {sources.map((src, idx) => (
                  <div
                    key={`${src.sha}-${src.filename}-${idx}`}
                    className="bg-white border border-gray-900 rounded-lg px-2.5 py-1 text-xs flex items-center gap-2"
                    title={src.message}
                  >
                    <span className="font-mono font-bold text-amber-700">{src.sha}</span>
                    <span className="font-mono text-gray-700 truncate max-w-[180px]">
                      {src.filename}
                    </span>
                    <span className="text-[10px] font-black text-gray-400">
                      {src.score}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
