import { useCallback, useEffect, useState } from "react";
import { OFFLINE_CACHE_NAME } from "../data/site";
import type { Machine } from "../types";

const cacheSupported = () => typeof window !== "undefined" && "caches" in window;

/** Returns an object URL for a saved clip, or null if it isn't saved. Caller must revoke it. */
export async function getSavedVideoObjectUrl(videoUrl: string): Promise<string | null> {
  if (!cacheSupported()) return null;
  try {
    const cache = await caches.open(OFFLINE_CACHE_NAME);
    const hit = await cache.match(videoUrl, { ignoreVary: true });
    if (!hit) return null;
    const blob = await hit.blob();
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}

function friendlyError(err: unknown): string {
  const name = (err as { name?: string } | null)?.name;
  if (name === "QuotaExceededError") {
    return "Your device is out of storage. Remove a saved clip and try again.";
  }
  if (name === "AbortError") return "Save cancelled.";
  return "Couldn't save this clip for offline viewing. Check your connection and try again.";
}

/**
 * On-demand offline saving using the Cache API. Nothing is ever downloaded in the background.
 */
export function useOfflineVideos() {
  const supported = cacheSupported();
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [saving, setSaving] = useState<Set<string>>(new Set());
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!supported) return;
    let alive = true;
    caches
      .open(OFFLINE_CACHE_NAME)
      .then((c) => c.keys())
      .then((reqs) => {
        if (alive) setSaved(new Set(reqs.map((r) => r.url)));
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [supported]);

  const clearError = (url: string) =>
    setErrors((e) => {
      if (!(url in e)) return e;
      const { [url]: _drop, ...rest } = e;
      return rest;
    });

  const save = useCallback(async (machine: Machine) => {
    const url = machine.videoUrl;
    if (!cacheSupported()) {
      setErrors((e) => ({ ...e, [url]: "Offline saving isn't supported in this browser." }));
      return;
    }
    clearError(url);
    setSaving((s) => new Set(s).add(url));
    try {
      const cache = await caches.open(OFFLINE_CACHE_NAME);
      const res = await fetch(url, { mode: "cors" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      await cache.put(url, res);
      // Poster is small, so save it too (so the card still looks right offline). Failure is harmless.
      try {
        const poster = await fetch(machine.thumbnailUrl, { mode: "cors" });
        if (poster.ok) await cache.put(machine.thumbnailUrl, poster);
      } catch {
        /* ignore */
      }
      navigator.storage?.persist?.().catch(() => undefined);
      setSaved((s) => new Set(s).add(url));
    } catch (err) {
      try {
        const cache = await caches.open(OFFLINE_CACHE_NAME);
        await cache.delete(url);
      } catch {
        /* ignore */
      }
      setErrors((e) => ({ ...e, [url]: friendlyError(err) }));
    } finally {
      setSaving((s) => {
        const n = new Set(s);
        n.delete(url);
        return n;
      });
    }
  }, []);

  const remove = useCallback(async (machine: Machine) => {
    const url = machine.videoUrl;
    clearError(url);
    try {
      const cache = await caches.open(OFFLINE_CACHE_NAME);
      await cache.delete(url);
      await cache.delete(machine.thumbnailUrl);
    } catch {
      /* ignore */
    }
    setSaved((s) => {
      const n = new Set(s);
      n.delete(url);
      return n;
    });
  }, []);

  return {
    supported,
    isSaved: (m: Machine) => saved.has(m.videoUrl),
    isSaving: (m: Machine) => saving.has(m.videoUrl),
    errorFor: (m: Machine) => errors[m.videoUrl] as string | undefined,
    save,
    remove,
  };
}

export type OfflineApi = ReturnType<typeof useOfflineVideos>;
