'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ActivePage } from '../types';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { SiteVisitModal } from '../components/SiteVisitModal';
import { StickyContact } from '../components/StickyContact';
import { Toaster } from 'sonner';
import { dismissLeadToasts } from '../components/LeadToast';

const PAGE_ROUTES: Record<ActivePage, string> = {
  home: '/',
  about: '/about',
  rewards: '/rewards',
  contact: '/contact',
};

export function pageFromPath(pathname: string): ActivePage {
  if (pathname.startsWith('/about')) return 'about';
  if (pathname.startsWith('/rewards')) return 'rewards';
  if (pathname.startsWith('/contact')) return 'contact';
  return 'home';
}

type SiteContextValue = {
  openSiteVisit: () => void;
  goToPage: (page: ActivePage) => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

export function useSite() {
  const value = useContext(SiteContext);
  if (!value) throw new Error('useSite must be used within SiteShell');
  return value;
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isSiteVisitOpen, setIsSiteVisitOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    dismissLeadToasts();
  }, [pathname]);

  const goToPage = (page: ActivePage) => {
    router.push(PAGE_ROUTES[page]);
  };

  const value: SiteContextValue = {
    openSiteVisit: () => setIsSiteVisitOpen(true),
    goToPage,
  };

  return (
    <SiteContext.Provider value={value}>
      <div className="flex min-h-screen flex-col bg-white font-sans text-slate-900">
        <Navbar
          activePage={pageFromPath(pathname)}
          setActivePage={goToPage}
          onOpenSiteVisit={() => setIsSiteVisitOpen(true)}
        />

        <main className="flex-1">{children}</main>

        <SiteVisitModal isOpen={isSiteVisitOpen} onClose={() => setIsSiteVisitOpen(false)} />
        {!isSiteVisitOpen && <StickyContact />}
        <Toaster
          position="top-center"
          duration={4000}
          visibleToasts={1}
          toastOptions={{ unstyled: true, duration: 4000 }}
          style={{ zIndex: 80 }}
        />

        <Footer setActivePage={goToPage} onOpenSiteVisit={() => setIsSiteVisitOpen(true)} />
      </div>
    </SiteContext.Provider>
  );
}
