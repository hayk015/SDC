
"use client";
import { createContext, useContext, ReactNode, useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export type PageName = 'home' | 'about' | 'events' | 'team' | 'blog' | 'contact';

interface NavigationContextType {
  currentPage: PageName;
  activeEventSlug: string | null;
  navigate: (page: PageName, anchor?: string) => void;
  openEvent: (slug: string) => void;
  closeEvent: () => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  
  const currentPage = (pathname.split('/')[1] || 'about') as PageName;
  const activeEventSlug = pathname.startsWith('/events/') ? pathname.split('/')[2] : null;

  const navigate = useCallback((page: PageName, anchor?: string) => {
    const p = page === 'about' ? '/' : '/' + page;
    router.push(p + (anchor ? '#' + anchor.replace(/^#/, '') : ''));
  }, [router]);

  const openEvent = useCallback((slug: string) => {
    router.push('/events/' + slug);
  }, [router]);

  const closeEvent = useCallback(() => {
    router.push('/events');
  }, [router]);

  return (
    <NavigationContext.Provider value={{ currentPage, activeEventSlug, navigate, openEvent, closeEvent }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) throw new Error('useNavigation must be used within a NavigationProvider');
  return context;
}
