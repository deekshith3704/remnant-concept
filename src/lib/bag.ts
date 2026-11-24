import { useSyncExternalStore } from "react";

/**
 * The bag: a tiny store kept in this browser (localStorage), shared by the
 * nav counter, the bag drawer and the checkout page.
 */
export type BagItem = { no: string; name: string; size: string; price: number; note?: string };
export type BagLine = BagItem & { id: string; qty: number };

export const BAG_EVENT = "remnant:bag"; // fired when something is added (for the toast)
export const BAG_OPEN = "remnant:bag-open"; // ask the drawer to open

const KEY = "remnant-bag-v1";
const EMPTY: BagLine[] = [];
let lines: BagLine[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) lines = JSON.parse(raw) as BagLine[];
  } catch {
    /* private mode or blocked storage: the bag just won't persist */
  }
}

function save(next: BagLine[]) {
  lines = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

export function addToBag(item: BagItem) {
  load();
  const id = item.no === "01–05" ? "box" : `${item.no}-${item.size}`;
  const existing = lines.find((l) => l.id === id);
  save(
    existing
      ? lines.map((l) => (l.id === id ? { ...l, qty: Math.min(9, l.qty + 1), note: item.note ?? l.note } : l))
      : [...lines, { ...item, id, qty: 1 }],
  );
  window.dispatchEvent(new CustomEvent<BagItem>(BAG_EVENT, { detail: item }));
}

export function setQty(id: string, qty: number) {
  load();
  save(qty <= 0 ? lines.filter((l) => l.id !== id) : lines.map((l) => (l.id === id ? { ...l, qty: Math.min(9, qty) } : l)));
}

export function removeLine(id: string) {
  setQty(id, 0);
}

export function clearBag() {
  save(EMPTY);
}

export function openBag() {
  window.dispatchEvent(new Event(BAG_OPEN));
}

function subscribe(cb: () => void) {
  load();
  listeners.add(cb);
  // keep tabs in sync
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    loaded = false;
    load();
    cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useBag() {
  const items = useSyncExternalStore(
    subscribe,
    () => {
      load();
      return lines;
    },
    () => EMPTY,
  );
  const count = items.reduce((n, l) => n + l.qty, 0);
  const subtotal = items.reduce((n, l) => n + l.qty * l.price, 0);
  return { items, count, subtotal };
}
