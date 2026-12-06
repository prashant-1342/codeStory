import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getCommitDiffs, GithubCommit } from "@/lib/github";
import { chunkCommitDiffs, retrieveTopChunks } from "@/lib/rag";
import { generateCompletion } from "@/lib/ai";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.accessToken) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { query, owner, repo, commits } = (await req.json()) as {
      query: string;
      owner: string;
      repo: string;
      commits: GithubCommit[];
    };

    if (!query?.trim() || !owner || !repo || !Array.isArray(commits) || commits.length === 0) {
      return Response.json({ error: "Missing query or repository commits" }, { status: 400 });
    }

    const diffs = await getCommitDiffs(session.accessToken, owner, repo, commits);
    const chunks = chunkCommitDiffs(diffs);
    const { results: topChunks, mode } = await retrieveTopChunks(query, chunks, 5);

    if (topChunks.length === 0) {
      return Response.json({
        answer: "No commit diff chunks were available to answer this question.",
        sources: [],
        chunkCount: 0,
        embeddingMode: mode,
      });
    }

    const contextBlock = topChunks
      .map(
        (chunk, idx) =>
          `[Source ${idx + 1} | Commit ${chunk.sha} | File: ${chunk.filename}]\n${chunk.text}`
      )
      .join("\n\n---\n\n");

    const prompt = `You are CodeStory's grounded repository assistant.
Answer the user's question about the "${owner}/${repo}" repository using ONLY the retrieved commit history and code diffs below.
Rules:
- Cite specific commit SHAs (e.g. ${topChunks[0].sha}) and filenames when making claims.
- Do NOT invent files, features, or changes that are not present in the retrieved context.
- If the retrieved context does not contain enough information, state clearly what is missing.
- Keep the answer concise, clear, and well-structured.

Retrieved Context:
${contextBlock}

User Question: ${query}`;

    const answer = await generateCompletion(prompt, false);

    return Response.json({
      answer,
      sources: topChunks.map((c) => ({
        sha: c.sha,
        filename: c.filename,
        message: c.message,
        score: Math.round(c.score * 100),
      })),
      chunkCount: chunks.length,
      embeddingMode: mode,
    });
  } catch (err) {
    console.error("RAG Q&A error:", err);
    return Response.json({ error: "Failed to run RAG query" }, { status: 500 });
  }
}
