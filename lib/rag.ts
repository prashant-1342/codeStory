import { GoogleGenerativeAI } from "@google/generative-ai";
import { GithubCommitDiffDetail } from "./github";

export interface CommitChunk {
  id: string;
  sha: string;
  filename: string;
  message: string;
  date: string;
  text: string;
}

export interface RetrievedChunk extends CommitChunk {
  score: number;
}

const MAX_CHUNK_CHARS = 750;
const CHUNK_OVERLAP = 120;
const LOCAL_DIM = 256;

function splitWithOverlap(text: string, maxLen: number, overlap: number): string[] {
  if (text.length <= maxLen) return [text];
  const parts: string[] = [];
  let start = 0;
  while (start < text.length) {
    const end = Math.min(text.length, start + maxLen);
    parts.push(text.slice(start, end));
    if (end >= text.length) break;
    start = Math.max(0, end - overlap);
  }
  return parts;
}

/**
 * Splits commit metadata and file-level diffs into bounded, searchable chunks.
 */
export function chunkCommitDiffs(diffs: GithubCommitDiffDetail[]): CommitChunk[] {
  const chunks: CommitChunk[] = [];

  for (const commit of diffs) {
    const firstLine = commit.message.split("\n")[0];
    const header = `Commit ${commit.sha} (${commit.date.split("T")[0]}) by ${commit.author}: ${commit.message}`;

    if (commit.files.length === 0) {
      chunks.push({
        id: `${commit.sha}-msg`,
        sha: commit.sha,
        filename: "commit-message",
        message: firstLine,
        date: commit.date,
        text: header.slice(0, MAX_CHUNK_CHARS),
      });
      continue;
    }

    for (const file of commit.files) {
      const patchText = file.patch ? `\nDiff:\n${file.patch}` : "";
      const fullBlock = `${header}\nFile: ${file.filename} (${file.status}, +${file.additions}/-${file.deletions})${patchText}`;
      const segments = splitWithOverlap(fullBlock, MAX_CHUNK_CHARS, CHUNK_OVERLAP);

      segments.forEach((segment, idx) => {
        chunks.push({
          id: `${commit.sha}-${file.filename}-${idx}`,
          sha: commit.sha,
          filename: file.filename,
          message: firstLine,
          date: commit.date,
          text: segment,
        });
      });
    }
  }

  return chunks;
}

function hashToken(token: string): number {
  let hash = 2166136261;
  for (let i = 0; i < token.length; i++) {
    hash ^= token.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

/**
 * Deterministic L2-normalized local embedding vector (used when Gemini embeddings are unavailable).
 */
export function embedLocal(text: string): number[] {
  const vec = new Array<number>(LOCAL_DIM).fill(0);
  const normalized = text.toLowerCase().replace(/[^a-z0-9_./-]+/g, " ");
  const tokens = normalized.split(/\s+/).filter((t) => t.length >= 2);

  for (const token of tokens) {
    vec[hashToken(token) % LOCAL_DIM] += 1.0;
    if (token.length >= 4) {
      for (let i = 0; i <= token.length - 3; i++) {
        const trigram = token.slice(i, i + 3);
        vec[hashToken(trigram) % LOCAL_DIM] += 0.35;
      }
    }
  }

  const norm = Math.sqrt(vec.reduce((sum, v) => sum + v * v, 0));
  return norm > 0 ? vec.map((v) => v / norm) : vec;
}

export async function embedTexts(
  texts: string[]
): Promise<{ vectors: number[][]; mode: "gemini-embedding" | "local-tfidf-hash" }> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && texts.length > 0) {
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "text-embedding-004" });
      const vectors = await Promise.all(
        texts.map(async (text) => {
          const res = await model.embedContent(text);
          return res.embedding.values;
        })
      );
      if (vectors.every((v) => Array.isArray(v) && v.length > 0)) {
        return { vectors, mode: "gemini-embedding" };
      }
    } catch (err) {
      console.warn("Gemini embedding fallback to local vectors:", err);
    }
  }

  return {
    vectors: texts.map((t) => embedLocal(t)),
    mode: "local-tfidf-hash",
  };
}

export function cosineSimilarity(a: number[], b: number[]): number {
  const len = Math.min(a.length, b.length);
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < len; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom > 0 ? dot / denom : 0;
}

/**
 * Embeds query and chunks, ranks by cosine similarity, and returns top-K grounded chunks.
 */
export async function retrieveTopChunks(
  query: string,
  chunks: CommitChunk[],
  topK: number = 5
): Promise<{ results: RetrievedChunk[]; mode: "gemini-embedding" | "local-tfidf-hash" }> {
  if (chunks.length === 0) {
    return { results: [], mode: "local-tfidf-hash" };
  }

  const boundedChunks = chunks.slice(0, 60);
  const { vectors, mode } = await embedTexts([query, ...boundedChunks.map((c) => c.text)]);
  const queryVec = vectors[0];
  const chunkVecs = vectors.slice(1);

  const scored: RetrievedChunk[] = boundedChunks.map((chunk, idx) => ({
    ...chunk,
    score: cosineSimilarity(queryVec, chunkVecs[idx]),
  }));

  scored.sort((a, b) => b.score - a.score);
  return {
    results: scored.slice(0, topK),
    mode,
  };
}
