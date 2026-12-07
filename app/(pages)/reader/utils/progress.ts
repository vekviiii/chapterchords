import { BOOK_ID, PROGRESS_SYNC_SERVER } from "@/app/(pages)/reader/config";

const LOCAL_KEY = `chapterchords:progress:${BOOK_ID}`;

// Helpers
const readLocal = (): string | null => {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    return raw ? ((JSON.parse(raw).paragraphId as string) ?? null) : null;
  } catch {
    return null;
  }
};

const writeLocal = (paragraphId: string) => {
  try {
    localStorage.setItem(
      LOCAL_KEY,
      JSON.stringify({ paragraphId, updatedAt: Date.now() }),
    );
  } catch {
    // storage full or blocked: ignore
  }
};

// API
// Id of the paragraph the reader was last on, or null
export async function loadProgress(): Promise<string | null> {
  if (PROGRESS_SYNC_SERVER) {
    try {
      const res = await fetch(`/api/progress?bookId=${BOOK_ID}`);
      if (res.ok) {
        const { paragraphId } = await res.json();
        if (paragraphId) return paragraphId;
      }
    } catch {
      // offline or logged out: fall back to local
    }
  }
  return readLocal();
}

export function saveProgress(paragraphId: string) {
  writeLocal(paragraphId);

  if (PROGRESS_SYNC_SERVER) {
    fetch("/api/progress", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookId: BOOK_ID, paragraphId }),
      keepalive: true, // lets the request finish while the tab is closing
    }).catch(() => {});
  }
}
