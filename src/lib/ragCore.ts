import type { KnowledgeDoc } from '../data/portfolioData.ts';

export interface KnowledgeChunk {
  id: string;
  docId: string;
  source: string;
  sectionId: string;
  title: string;
  content: string;
  tokens: string[];
}

export interface ScoredChunk extends KnowledgeChunk {
  score: number;
  matchedTokens: string[];
}

const STOP_WORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'been', 'by', 'can', 'did', 'do', 'does',
  'for', 'from', 'has', 'have', 'he', 'her', 'his', 'how', 'i', 'in', 'is', 'it', 'its',
  'me', 'more', 'my', 'of', 'on', 'or', 'our', 'she', 'tell', 'that', 'the', 'their',
  'them', 'they', 'this', 'to', 'us', 'was', 'what', 'where', 'which', 'who', 'with',
  'you', 'your', 'about', 'raj', 'nakti',
]);

export function normalizeText(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

export function tokenize(value: string, keepStopWords = false): string[] {
  return normalizeText(value)
    .toLowerCase()
    .split(/[^a-z0-9+#./-]+/i)
    .filter((token) => token.length > 0 && (keepStopWords || !STOP_WORDS.has(token)));
}

export function chunkDocuments(
  docs: KnowledgeDoc[],
  chunkSize = 420,
  overlap = 80
): KnowledgeChunk[] {
  const safeChunkSize = Math.max(160, chunkSize);
  const safeOverlap = Math.min(Math.max(0, overlap), safeChunkSize - 40);

  return docs.flatMap((doc) => {
    const normalized = normalizeText(doc.text);
    if (!normalized) return [];

    const chunks: KnowledgeChunk[] = [];
    let cursor = 0;

    while (cursor < normalized.length) {
      const end = Math.min(cursor + safeChunkSize, normalized.length);
      let sliceEnd = end;

      // Snap to nearest whitespace so chunks don't cut words mid-token
      if (end < normalized.length) {
        const lastSpace = normalized.lastIndexOf(' ', end);
        if (lastSpace > cursor + safeChunkSize * 0.6) {
          sliceEnd = lastSpace;
        }
      }

      const content = normalized.slice(cursor, sliceEnd).trim();
      if (content) {
        chunks.push({
          id: `${doc.id}#${chunks.length + 1}`,
          docId: doc.id,
          source: doc.source,
          sectionId: doc.sectionId,
          title: doc.title,
          content,
          tokens: tokenize(`${doc.title} ${doc.source} ${content}`),
        });
      }

      if (sliceEnd >= normalized.length) break;
      cursor = Math.max(sliceEnd - safeOverlap, cursor + 1);
    }

    return chunks;
  });
}

export function retrieveChunks(
  query: string,
  chunks: KnowledgeChunk[],
  topK = 4
): ScoredChunk[] {
  const queryTokens = Array.from(new Set(tokenize(query)));
  if (queryTokens.length === 0) return [];

  // Inverse-document-frequency-inspired weighting over the small portfolio corpus
  const docCount = Math.max(chunks.length, 1);
  const df = new Map<string, number>();

  for (const token of queryTokens) {
    let count = 0;
    for (const chunk of chunks) {
      if (chunk.tokens.includes(token) || chunk.content.toLowerCase().includes(token)) {
        count += 1;
      }
    }
    df.set(token, count);
  }

  return chunks
    .map((chunk) => {
      const tokenSet = new Set(chunk.tokens);
      const lowerTitle = chunk.title.toLowerCase();
      const lowerContent = chunk.content.toLowerCase();
      const matchedTokens: string[] = [];
      let score = 0;

      for (const token of queryTokens) {
        const freq = df.get(token) ?? 0;
        if (freq === 0) continue;

        const idf = Math.log(1 + (docCount - freq + 0.5) / (freq + 0.5)) + 0.5;
        let hit = false;

        if (tokenSet.has(token)) {
          score += 2.2 * idf;
          hit = true;
        }
        if (lowerTitle.includes(token)) {
          score += 2.5 * idf;
          hit = true;
        } else if (lowerContent.includes(token)) {
          score += 0.8 * idf;
          hit = true;
        }

        if (hit) matchedTokens.push(token);
      }

      return {
        ...chunk,
        score: Number(score.toFixed(2)),
        matchedTokens,
      };
    })
    .filter((chunk) => chunk.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK);
}

export function formatContextForPrompt(chunks: ScoredChunk[]): string {
  if (chunks.length === 0) return 'No matching verified context found.';

  return chunks
    .map(
      (chunk, idx) =>
        `[${idx + 1}] Source: ${chunk.source} (section: #${chunk.sectionId})\n${chunk.content}`
    )
    .join('\n\n');
}
