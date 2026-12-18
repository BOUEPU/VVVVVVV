import { ArrowRight } from 'lucide-react';
import { NAV_DOORS, type PageId } from '../data/pacteData';

interface SubpageContinueProps {
  currentPage: Exclude<PageId, 'accueil'>;
  onNavigate: (page: PageId) => void;
}

export function SubpageContinue({ currentPage, onNavigate }: SubpageContinueProps) {
  const otherKeys = (Object.keys(NAV_DOORS) as Exclude<PageId, 'accueil'>[]).filter(
    (k) => k !== currentPage
  );

  return (
    <section className="mt-12 pt-8 border-t border-[#d8deec]" aria-label="Continuer la visite">
      <p className="text-sm font-semibold text-[#51607e] mb-4">Continuer avec</p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {otherKeys.map((key) => {
          const door = NAV_DOORS[key];
          const isAgir = key === 'agir';
          return (
            <a
              key={key}
              href={`#${key}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(key);
              }}
              className={`group rounded-xl p-5 border transition-colors flex flex-col justify-between ${
                isAgir
                  ? 'bg-[#f2b632] border-[#e0a522] text-[#0d1b3d] hover:bg-[#f6c453]'
                  : 'bg-white border-[#d8deec] text-[#0d1b3d] hover:border-[#1a3f94]'
              }`}
            >
              <div>
                <h3 className="font-display text-lg font-bold">{door.title}</h3>
                <p className={`text-sm mt-1 ${isAgir ? 'text-[#0d1b3d]/80' : 'text-[#51607e]'}`}>
                  {door.subtitle}
                </p>
              </div>
              <span
                className={`mt-4 inline-flex items-center gap-1.5 text-sm font-semibold ${
                  isAgir ? 'text-[#0d1b3d]' : 'text-[#1a3f94]'
                }`}
              >
                {door.cta}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
