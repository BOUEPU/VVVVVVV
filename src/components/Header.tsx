import type { PageId } from '../data/pacteData';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_LINKS: { id: PageId; label: string }[] = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'comprendre', label: 'Comprendre' },
  { id: 'voir', label: 'Voir' },
  { id: 'participer', label: 'Participer' },
];

const MOBILE_TABS: { id: PageId; label: string }[] = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'comprendre', label: 'Comprendre' },
  { id: 'voir', label: 'Voir' },
  { id: 'participer', label: 'Participer' },
  { id: 'agir', label: 'Agir' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  return (
    <>
      <header className="sticky top-0 z-20 bg-[#0b1b3f] text-white border-b border-white/10">
        <div className="max-w-[1040px] mx-auto px-5 py-3 flex items-center justify-between gap-8">
          <a
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('accueil');
            }}
            className="font-display text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-[#f2b632] focus-visible:outline-offset-4 rounded"
          >
            Le Pacte <span className="text-[#f2b632]">Contribuable</span>
          </a>

          <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((item) => {
              const active = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className={`text-sm font-semibold whitespace-nowrap shrink-0 py-1.5 border-b-2 transition-colors focus-visible:outline-2 focus-visible:outline-[#f2b632] focus-visible:outline-offset-4 ${
                    active
                      ? 'text-[#f2b632] border-[#f2b632]'
                      : 'text-[#cdd8f5] border-transparent hover:text-white hover:border-white/40'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center shrink-0">
            <a
              href="#agir"
              aria-current={currentPage === 'agir' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('agir');
              }}
              className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 ${
                currentPage === 'agir'
                  ? 'bg-white text-[#0d1b3d]'
                  : 'bg-[#f2b632] text-[#0d1b3d] hover:bg-[#f6c453]'
              }`}
            >
              Agir
            </a>
          </div>
        </div>
      </header>

      <nav
        aria-label="Navigation mobile"
        className="md:hidden fixed bottom-0 inset-x-0 z-20 bg-[#0b1b3f] border-t border-white/15 px-1.5 py-1.5 flex items-center justify-around"
      >
        {MOBILE_TABS.map((tab) => {
          const active = currentPage === tab.id;
          return (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              aria-current={active ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(tab.id);
              }}
              className={`flex-1 text-center py-2 px-1 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
                active
                  ? 'bg-[#f2b632] text-[#0d1b3d]'
                  : 'text-[#cdd8f5] hover:text-white'
              }`}
            >
              {tab.label}
            </a>
          );
        })}
      </nav>
    </>
  );
}
