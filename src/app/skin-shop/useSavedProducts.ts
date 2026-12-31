'use client';

import { useCallback, useState, useSyncExternalStore } from 'react';
import { track } from '@/lib/analytics';
import { products } from './catalog';

// Same key as earlier versions of the shop, so existing lists carry over. The
// list lives in this browser only and is never sent to the practice.
const KEY = 'novice-shop-shortlist';
const CHANGED = 'novice:saved-products';
const none: string[] = [];

// Holds the list when the browser blocks storage, for the length of the visit.
let fallback = '[]';
let cache: { raw: string; ids: string[] } = { raw: '[]', ids: none };

function read(): string[] {
  let raw = fallback;
  try {
    raw = localStorage.getItem(KEY) ?? fallback;
  } catch {
    /* Storage is unavailable. */
  }
  if (raw === cache.raw) return cache.ids;
  let ids = none;
  try {
    const value: unknown = JSON.parse(raw);
    if (Array.isArray(value)) ids = value.filter((id): id is string => products.some((p) => p.id === id));
  } catch {
    /* A damaged list is treated as empty. */
  }
  cache = { raw, ids };
  return ids;
}

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(CHANGED, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CHANGED, onChange);
  };
}

export function useSavedProducts() {
  const saved = useSyncExternalStore(subscribe, read, () => none);
  const [announcement, setAnnouncement] = useState('');

  const toggle = useCallback((id: string) => {
    const current = read();
    const isSaving = !current.includes(id);
    const next = JSON.stringify(isSaving ? [...current, id] : current.filter((item) => item !== id));
    fallback = next;
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* The in-memory copy still works. */
    }
    const name = products.find((p) => p.id === id)?.name ?? 'Product';
    setAnnouncement(isSaving ? `${name} saved to your list.` : `${name} removed from your list.`);
    if (isSaving) track('shop_save', { placement: 'shop' });
    window.dispatchEvent(new Event(CHANGED));
  }, []);

  return { saved, toggle, announcement };
}
