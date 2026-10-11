"use client";
/**
 * LanyardScheduler
 * ─────────────────────────────────────────────────────────────────────────────
 * Limits the number of live Three.js Lanyard WebGL instances on the Team page
 * to MAX_ACTIVE (4) at any given time.
 *
 * How it works:
 * • 4 visible cards in the viewport acquire the 4 slots and play their Lanyards.
 * • When you scroll down and cards leave the viewport, they release their slots.
 * • The next 4 visible cards claim the freed slots and play their Lanyards!
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

const MAX_ACTIVE = 8; // allows all visible member cards on screen (up to 2 full rows) to play simultaneously

interface SchedulerCtx {
  /** Try to claim a slot. Returns true if granted. */
  acquire: (id: string) => boolean;
  /** Release a previously-acquired slot. */
  release: (id: string) => void;
  /** Subscribe to slot-availability changes (called when total active changes). */
  subscribe: (cb: () => void) => () => void;
}

const Ctx = createContext<SchedulerCtx | null>(null);

export function LanyardSchedulerProvider({ children }: { children: ReactNode }) {
  const activeRef = useRef<Set<string>>(new Set());
  const listenersRef = useRef<Set<() => void>>(new Set());

  const notify = useCallback(() => {
    listenersRef.current.forEach((cb) => cb());
  }, []);

  const subscribe = useCallback((cb: () => void) => {
    listenersRef.current.add(cb);
    return () => listenersRef.current.delete(cb);
  }, []);

  const acquire = useCallback((id: string): boolean => {
    if (activeRef.current.has(id)) return true; // already have it
    if (activeRef.current.size >= MAX_ACTIVE) return false; // pool full
    activeRef.current.add(id);
    notify();
    return true;
  }, [notify]);

  const release = useCallback((id: string) => {
    if (activeRef.current.has(id)) {
      activeRef.current.delete(id);
      notify();
    }
  }, [notify]);

  return (
    <Ctx.Provider value={{ acquire, release, subscribe }}>
      {children}
    </Ctx.Provider>
  );
}

/**
 * Hook used by each MemberLanyardCard.
 *
 * @param id Unique member id
 * @param inView Whether the card is currently visible in viewport
 * @returns `hasSlot` — true when this card should render the live Lanyard
 */
export function useLanyardSlot(id: string, inView: boolean): boolean {
  const ctx = useContext(Ctx);
  const [hasSlot, setHasSlot] = useState(false);

  useEffect(() => {
    if (!ctx) {
      setHasSlot(inView);
      return;
    }

    if (!inView) {
      ctx.release(id);
      setHasSlot(false);
      return;
    }

    const check = () => {
      const granted = ctx.acquire(id);
      setHasSlot(granted);
    };

    check();
    const unsub = ctx.subscribe(check);
    return () => {
      unsub();
    };
  }, [ctx, id, inView]);

  useEffect(() => {
    return () => {
      ctx?.release(id);
    };
  }, [ctx, id]);

  return hasSlot;
}
