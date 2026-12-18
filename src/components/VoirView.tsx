import { useState } from 'react';
import {
  INDICATORS_2025,
  KEY_FIGURES_2025,
  MOROCCO_REGIONS,
  SECTOR_ALLOCATIONS,
  STATUS_LABELS,
  type PageId,
  type SectorItem,
} from '../data/pacteData';
import { calculateTaxBreakdown, formatCurrency } from '../utils/taxCalculator';
import { SubpageContinue } from './SubpageContinue';

interface VoirViewProps {
  onNavigate: (page: PageId) => void;
}

function SectorIllustration({ id, color }: { id: SectorItem['id']; color: string }) {
  if (id === 'education') {
    return (
      <svg viewBox="0 0 120 64" className="w-full h-16" role="img" aria-label="Illustration salle de classe">
        <rect x="4" y="8" width="112" height="48" rx="6" fill="#f6f7fb" stroke="#d8deec" />
        <rect x="14" y="16" width="52" height="28" rx="3" fill={color} opacity="0.15" stroke={color} strokeWidth="1.5" />
        <line x1="22" y1="25" x2="54" y2="25" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <line x1="22" y1="33" x2="46" y2="33" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <rect x="76" y="22" width="28" height="22" rx="4" fill={color} opacity="0.85" />
        <path d="M84 22v-4a6 6 0 0 1 12 0v4" fill="none" stroke={color} strokeWidth="2" />
      </svg>
    );
  }
  if (id === 'sante') {
    return (
      <svg viewBox="0 0 120 64" className="w-full h-16" role="img" aria-label="Illustration centre hospitalier">
        <rect x="4" y="8" width="112" height="48" rx="6" fill="#f6f7fb" stroke="#d8deec" />
        <rect x="38" y="14" width="44" height="36" rx="4" fill={color} opacity="0.14" stroke={color} strokeWidth="1.5" />
        <path d="M60 22v20M50 32h20" stroke={color} strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'routes') {
    return (
      <svg viewBox="0 0 120 64" className="w-full h-16" role="img" aria-label="Illustration route et pont">
        <rect x="4" y="8" width="112" height="48" rx="6" fill="#f6f7fb" stroke="#d8deec" />
        <path d="M12 46 Q60 18 108 46" fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="34" y1="36" x2="34" y2="48" stroke={color} strokeWidth="2" />
        <line x1="60" y1="31" x2="60" y2="48" stroke={color} strokeWidth="2" />
        <line x1="86" y1="36" x2="86" y2="48" stroke={color} strokeWidth="2" />
        <line x1="12" y1="48" x2="108" y2="48" stroke={color} strokeWidth="1.5" opacity="0.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 64" className="w-full h-16" role="img" aria-label="Illustration services publics">
      <rect x="4" y="8" width="112" height="48" rx="6" fill="#f6f7fb" stroke="#d8deec" />
      <rect x="22" y="18" width="76" height="28" rx="4" fill={color} opacity="0.14" stroke={color} strokeWidth="1.5" />
      <circle cx="42" cy="32" r="7" fill={color} opacity="0.85" />
      <line x1="56" y1="28" x2="86" y2="28" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="56" y1="36" x2="78" y2="36" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function Sparkline({ values, color }: { values: number[]; color: string }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const points = values
    .map((v, i) => `${i * 10},${28 - ((v - min) / (max - min || 1)) * 24}`)
    .join(' ');
  return (
    <svg width="110" height="30" role="img" aria-label="Tendance sur 12 mois">
      <polyline fill="none" stroke={color} strokeWidth="2" points={points} />
    </svg>
  );
}

export function VoirView({ onNavigate }: VoirViewProps) {
  const [amountInput, setAmountInput] = useState<string>('12000');
  const [currency, setCurrency] = useState<string>('DH');
  const [selectedRegionName, setSelectedRegionName] = useState<string>(MOROCCO_REGIONS[0].name);
  const [selectedSectorIndex, setSelectedSectorIndex] = useState<number>(0);

  const displayCurrency = currency.trim() || 'DH';
  const breakdown = calculateTaxBreakdown(amountInput, SECTOR_ALLOCATIONS);
  const activeRegion =
    MOROCCO_REGIONS.find((r) => r.name === selectedRegionName) ?? MOROCCO_REGIONS[0];
  const impact = KEY_FIGURES_2025.impact;

  const statusColorMap: Record<'ok' | 'md' | 'bd', string> = {
    ok: '#1d8a4e',
    md: '#b87307',
    bd: '#c23b32',
  };

  return (
    <main className="max-w-[1040px] mx-auto px-5 py-10 md:py-12">
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0d1b3d]">Voir</h1>
      <p className="text-[#51607e] mt-2 max-w-[62ch]">
        Où va mon argent ? Quels projets sont financés par secteur et par région en 2025 ?
      </p>

      {/* Tax calculator */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 items-stretch" aria-label="Simulateur d'affectation fiscale">
        <div className="bg-white border border-[#d8deec] rounded-xl p-6 space-y-4">
          <div>
            <label htmlFor="amt" className="block text-sm font-semibold text-[#0d1b3d] mb-1.5">
              Impôts payés sur l’année
            </label>
            <input
              id="amt"
              type="number"
              min="0"
              inputMode="numeric"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#d8deec] bg-white text-[#0d1b3d] tabular-nums focus:outline-none focus:border-[#1a3f94]"
            />
          </div>

          <div>
            <label htmlFor="cur" className="block text-sm font-semibold text-[#0d1b3d] mb-1.5">
              Monnaie
            </label>
            <input
              id="cur"
              type="text"
              maxLength={8}
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#d8deec] bg-white text-[#0d1b3d] focus:outline-none focus:border-[#1a3f94]"
            />
          </div>

          <div>
            <label htmlFor="reg" className="block text-sm font-semibold text-[#0d1b3d] mb-1.5">
              Ma région
            </label>
            <select
              id="reg"
              value={selectedRegionName}
              onChange={(e) => setSelectedRegionName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#d8deec] bg-white text-[#0d1b3d] focus:outline-none focus:border-[#1a3f94]"
            >
              {MOROCCO_REGIONS.map((reg) => (
                <option key={reg.name} value={reg.name}>
                  {reg.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="bg-white border border-[#d8deec] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0d1b3d] tabular-nums">
              Ma contribution : {formatCurrency(Number(amountInput) || 0, displayCurrency)}
            </h2>
            <p className="text-xs text-[#51607e] mt-1">
              Répartition basée sur la loi de finances 2025 (Pour 100 DH)
            </p>

            <dl className="mt-4 space-y-2.5">
              {breakdown.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between py-2 border-b last:border-b-0 border-[#d8deec]/60 text-sm"
                >
                  <dt className="flex items-center gap-2.5 text-[#0d1b3d]">
                    <span
                      className="w-3 h-3 rounded-sm shrink-0"
                      style={{ backgroundColor: item.color }}
                      aria-hidden="true"
                    />
                    <span>{item.name}</span>
                    <span className="text-xs text-[#51607e] tabular-nums">({item.share} %)</span>
                  </dt>
                  <dd className="font-bold text-[#0d1b3d] tabular-nums">
                    {formatCurrency(item.amount, displayCurrency)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-4 pt-3 border-t border-[#d8deec] text-xs text-[#51607e] leading-relaxed">
            <strong className="text-[#0d1b3d]">Région {activeRegion.name} :</strong>{' '}
            {activeRegion.schools} · {activeRegion.beds} · {activeRegion.roadsKm} de routes bitumées (PLF 2025).
          </div>
        </div>
      </section>

      {/* Proportional bar: Pour 100 DH d'impôts */}
      <section className="mt-10" aria-labelledby="pour-100-heading">
        <h2 id="pour-100-heading" className="font-display text-2xl font-bold text-[#0d1b3d] tabular-nums">
          Pour 100 {displayCurrency} d’impôts
        </h2>
        <p className="text-sm text-[#51607e] mt-1">
          30 école · 10 santé · 15 routes et transports · 45 services publics et autres. Cliquez sur un bloc pour explorer.
        </p>

        <div
          className="flex h-14 rounded-xl overflow-hidden mt-3"
          role="group"
          aria-label="Répartition pour 100 unités"
        >
          {SECTOR_ALLOCATIONS.map((sector, idx) => {
            const isSelected = idx === selectedSectorIndex;
            return (
              <button
                key={sector.id}
                type="button"
                aria-pressed={isSelected}
                aria-label={`${sector.name} : ${sector.share} pour 100`}
                onClick={() => setSelectedSectorIndex(idx)}
                style={{
                  flex: sector.share,
                  backgroundColor: sector.color,
                }}
                className={`text-white font-bold text-sm tabular-nums cursor-pointer transition-opacity flex items-center justify-center relative ${
                  isSelected ? 'opacity-100' : 'opacity-85 hover:opacity-100'
                }`}
              >
                <span>{sector.share}</span>
                {isSelected && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-1.5 bg-[#f2b632]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Mon impôt en images */}
      <section className="mt-10" aria-labelledby="images-heading">
        <h2 id="images-heading" className="font-display text-2xl font-bold text-[#0d1b3d]">
          Mon impôt en images
        </h2>
        <p className="text-sm text-[#51607e] mt-1 mb-4">
          Traduire les montants collectés en réalités visibles dans la vie quotidienne.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SECTOR_ALLOCATIONS.map((sector, idx) => {
            const isSelected = idx === selectedSectorIndex;
            return (
              <article
                key={sector.id}
                onClick={() => setSelectedSectorIndex(idx)}
                className={`bg-white rounded-xl p-5 border transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#0d1b3d] ring-1 ring-[#0d1b3d]'
                    : 'border-[#d8deec] hover:border-[#1a3f94]'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-3.5 h-3.5 rounded-sm shrink-0"
                      style={{ backgroundColor: sector.color }}
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-lg font-bold text-[#0d1b3d]">{sector.name}</h3>
                  </div>
                  <span className="text-sm font-bold text-[#1a3f94] tabular-nums whitespace-nowrap">
                    {sector.share} {displayCurrency} / 100
                  </span>
                </div>

                <SectorIllustration id={sector.id} color={sector.color} />

                <p className="text-xs text-[#51607e] mt-3">
                  Image forte : {sector.imageLabel}
                </p>
                <p className="text-sm text-[#0d1b3d] mt-1.5 leading-relaxed">
                  {sector.concreteExample}
                </p>
                <p className="text-xs text-[#51607e] mt-3">Source : {sector.source}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Impact national */}
      <section className="mt-10" aria-labelledby="impact-heading">
        <h2 id="impact-heading" className="font-display text-2xl font-bold text-[#0d1b3d] mb-3">
          Impact national 2025
        </h2>
        <div className="bg-white border border-[#d8deec] rounded-xl p-6">
          <div className="text-xs text-[#51607e]">{impact.question}</div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-3">
            <div className="py-2">
              <div className="font-display text-3xl font-extrabold text-[#1a3f94] tabular-nums">
                12 400
              </div>
              <div className="text-sm text-[#0d1b3d] mt-1">établissements scolaires</div>
            </div>
            <div className="py-2">
              <div className="font-display text-3xl font-extrabold text-[#1c9a85] tabular-nums">
                27 000
              </div>
              <div className="text-sm text-[#0d1b3d] mt-1">lits hospitaliers</div>
            </div>
            <div className="py-2">
              <div className="font-display text-3xl font-extrabold text-[#a8641a] tabular-nums">
                48 000 km
              </div>
              <div className="text-sm text-[#0d1b3d] mt-1">de routes en service en 2025</div>
            </div>
          </div>
          <p className="text-xs text-[#51607e] mt-4 pt-3 border-t border-[#d8deec]">
            Source : {impact.source}, {impact.year}
          </p>
        </div>
      </section>

      {/* Tableau de bord */}
      <section className="mt-10" aria-labelledby="dashboard-heading">
        <h2 id="dashboard-heading" className="font-display text-2xl font-bold text-[#0d1b3d]">
          Tableau de bord — Les indicateurs de suivi
        </h2>
        <p className="text-sm text-[#51607e] mt-1 mb-4">
          Un chiffre, une source, une date. Un résultat sous l’objectif est affiché tel quel avec sa tendance sur 12 mois.
        </p>

        <div className="space-y-3">
          {INDICATORS_2025.map((ind) => {
            const color = statusColorMap[ind.status];
            return (
              <article
                key={ind.id}
                className="bg-white border border-[#d8deec] rounded-xl p-5 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span
                      className="w-3 h-3 rounded-sm shrink-0"
                      style={{ backgroundColor: color }}
                      aria-hidden="true"
                    />
                    <h3 className="font-sans text-base font-bold text-[#0d1b3d]">{ind.name}</h3>
                    <span className="text-xs text-[#51607e]" aria-hidden="true">·</span>
                    <span className="text-xs font-bold" style={{ color }}>
                      {STATUS_LABELS[ind.status]}
                    </span>
                  </div>

                  <p className="text-xs text-[#51607e] mt-1.5 leading-relaxed">
                    {ind.measure}. Objectif : <strong className="text-[#0d1b3d]">{ind.objective}</strong> · Fréquence : {ind.frequency} · Engagement : {ind.linkedCommitment} · Mis à jour : {ind.updatedAt} · Source : {ind.source}
                  </p>
                </div>

                <div className="flex md:flex-col items-center md:items-end justify-between gap-2">
                  <div className="text-left md:text-right">
                    <div className="text-lg font-extrabold text-[#0d1b3d] tabular-nums">
                      {ind.currentResult}
                    </div>
                    <div className="text-xs text-[#51607e]">tendance 12 mois</div>
                  </div>
                  <Sparkline values={ind.history} color={color} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <SubpageContinue currentPage="voir" onNavigate={onNavigate} />
    </main>
  );
}
