const API = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5001";

export type ContactPayload = { name: string; email: string; message: string; hp_ref?: string };

export async function sendContact(payload: ContactPayload): Promise<void> {
  const res = await fetch(`${API}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error ?? "Something went wrong. Please try again.");
  }
}

/** Fetches the current resume URL from the backend (stored in MongoDB so it can change without a redeploy). */
export async function fetchResumeUrl(signal?: AbortSignal): Promise<string> {
  const res = await fetch(`${API}/api/resume`, { cache: "no-store", signal });
  if (!res.ok) throw new Error("Resume link unavailable");
  const body = (await res.json()) as { url?: unknown };
  if (typeof body.url !== "string" || !/^https:\/\//.test(body.url)) throw new Error("Invalid resume link");
  return body.url;
}

export type LikeState = { count: number; liked: boolean };

async function likeRequest(method: "GET" | "PUT" | "DELETE", visitorId: string, signal?: AbortSignal): Promise<LikeState> {
  const res = await fetch(`${API}/api/likes`, { method, cache: "no-store", signal, headers: { "X-Visitor-Id": visitorId } });
  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: string } | null;
    throw new Error(body?.error ?? "Could not reach the like counter.");
  }
  const body = (await res.json()) as { count?: unknown; liked?: unknown };
  if (typeof body.count !== "number" || typeof body.liked !== "boolean") throw new Error("Unexpected like counter response.");
  return { count: body.count, liked: body.liked };
}

export const fetchLikes = (visitorId: string, signal?: AbortSignal) => likeRequest("GET", visitorId, signal);
export const addLike = (visitorId: string) => likeRequest("PUT", visitorId);
export const removeLike = (visitorId: string) => likeRequest("DELETE", visitorId);
