import { ActivePage } from '../types';
import { SITE } from '../config/site';
import { ContactCtas } from './ContactCtas';

interface NavbarProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  onOpenSiteVisit: () => void;
}

const NAV_ITEMS: { id: ActivePage; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'rewards', label: 'Rewards' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activePage, setActivePage, onOpenSiteVisit }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/80 bg-white/98 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-3 sm:h-20">
          <button
            onClick={() => setActivePage('home')}
            className="flex min-w-0 cursor-pointer items-center text-left focus:outline-none"
            aria-label={`${SITE.brandName} Home`}
          >
            <img
              src="/assets/logo/TERVOONE_logo.png"
              alt={SITE.brandName}
              className="h-8 w-auto shrink-0 object-contain sm:h-11"
            />
          </button>

          <nav className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-600 lg:flex">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => setActivePage(item.id)}
                className={`cursor-pointer whitespace-nowrap py-1 transition-colors hover:text-neutral-900 ${
                  activePage === item.id ? 'border-b-2 border-brand font-bold text-neutral-950' : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="hidden xl:block">
              <ContactCtas size="sm" />
            </div>
            <button
              onClick={onOpenSiteVisit}
              className="cursor-pointer whitespace-nowrap rounded-lg bg-neutral-900 px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:bg-neutral-800 sm:px-5 sm:py-2.5 sm:text-xs"
            >
              Enquire
            </button>
          </div>
        </div>

        <nav className="grid grid-cols-4 border-t border-neutral-200 lg:hidden">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`cursor-pointer px-1 py-2.5 text-center text-[10px] font-semibold uppercase tracking-wide sm:text-xs ${
                activePage === item.id ? 'border-b-2 border-brand font-bold text-neutral-950' : 'text-neutral-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
