import { useSyncExternalStore } from "react";
import { getProduct } from "@/content/products";

/**
 * The buyer's enquiry list: product slugs chosen on the Products page, kept
 * in this browser's localStorage so the quote form can fill them in. It is
 * never sent anywhere. Use the hook from client components only.
 */

const STORAGE_KEY = "vegsolix-enquiry";
const CHANGE_EVENT = "vegsolix-enquiry-change";
const EMPTY: string[] = [];

/** Keeps known product slugs only, once each, in the order they were added. */
export function parseEnquiry(raw: string | null): string[] {
  if (!raw) return EMPTY;
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return EMPTY;
    const slugs = value.filter(
      (slug): slug is string => typeof slug === "string" && !!getProduct(slug),
    );
    return [...new Set(slugs)];
  } catch {
    return EMPTY;
  }
}

// Fallback when storage is unavailable (private browsing, blocked storage).
let memory: string | null = null;

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return memory;
  }
}

// useSyncExternalStore needs the same array back until the data changes.
let cachedRaw: string | null | undefined;
let cachedList: string[] = EMPTY;

export function readEnquiry(): string[] {
  if (typeof window === "undefined") return EMPTY;
  const raw = readRaw();
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedList = parseEnquiry(raw);
  }
  return cachedList;
}

export function writeEnquiry(slugs: string[]): void {
  const next = JSON.stringify([...new Set(slugs)]);
  if (next === readRaw()) return;
  memory = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage blocked: the in-memory copy still works for this page view.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function toggleEnquiry(slug: string): void {
  const list = readEnquiry();
  writeEnquiry(
    list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug],
  );
}

function subscribe(onChange: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) onChange();
  };
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

/** The current enquiry list; empty in the static HTML, filled after hydration. */
export function useEnquiryList(): string[] {
  return useSyncExternalStore(subscribe, readEnquiry, () => EMPTY);
}
