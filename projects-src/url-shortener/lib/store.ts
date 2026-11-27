// lib/store.ts
// In-memory store for shortened URLs.
// Works fine for Vercel deployments (single instance / Edge runtime note:
// this file is intentionally NOT marked as edge — it runs in Node.js
// serverless functions which share process memory within a single warm
// instance, which is sufficient for a demo / portfolio project).

export interface LinkRecord {
  originalUrl: string;
  code: string;
  clicks: number;
  createdAt: Date;
}

// Global singleton Map — survives across requests in the same warm lambda.
const store = new Map<string, LinkRecord>();

export function saveLink(code: string, originalUrl: string): LinkRecord {
  const record: LinkRecord = {
    originalUrl,
    code,
    clicks: 0,
    createdAt: new Date(),
  };
  store.set(code, record);
  return record;
}

export function getLink(code: string): LinkRecord | undefined {
  return store.get(code);
}

export function incrementClicks(code: string): void {
  const record = store.get(code);
  if (record) {
    record.clicks += 1;
  }
}

export function getAllLinks(): LinkRecord[] {
  return Array.from(store.values()).sort(
    (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
  );
}

export function codeExists(code: string): boolean {
  return store.has(code);
}
