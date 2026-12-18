/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import {
  INITIAL_PROPOSALS,
  type PageId,
  type ProposalItem,
} from './data/pacteData';
import { Header } from './components/Header';
import { AccueilView } from './components/AccueilView';
import { ComprendreView } from './components/ComprendreView';
import { VoirView } from './components/VoirView';
import { ParticiperView } from './components/ParticiperView';
import { AgirView } from './components/AgirView';

const STORAGE_PROPOSALS_KEY = 'pc_proposals_v1';
const STORAGE_STEPS_KEY = 'pc_steps';
const STORAGE_RATINGS_KEY = 'pc_ratings_v1';

const VALID_PAGES: PageId[] = ['accueil', 'comprendre', 'voir', 'participer', 'agir'];

function readHashPage(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'accueil';
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [page, setPage] = useState<PageId>(() => readHashPage());
  const [proposals, setProposals] = useState<ProposalItem[]>(() =>
    loadJson<ProposalItem[]>(STORAGE_PROPOSALS_KEY, INITIAL_PROPOSALS)
  );
  const [completedSteps, setCompletedSteps] = useState<number[]>(() =>
    loadJson<number[]>(STORAGE_STEPS_KEY, [])
  );

  useEffect(() => {
    const onHashChange = () => {
      setPage(readHashPage());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  function handleNavigate(nextPage: PageId) {
    if (window.location.hash !== `#${nextPage}`) {
      window.location.hash = `#${nextPage}`;
    } else {
      setPage(nextPage);
      window.scrollTo(0, 0);
    }
  }

  function handleAddProposal(theme: string, text: string) {
    const newProposal: ProposalItem = {
      id: `p-${Date.now()}`,
      theme,
      text,
      status: 'Reçue',
      ts: Date.now(),
    };
    setProposals((prev) => {
      const next = [newProposal, ...prev];
      try {
        localStorage.setItem(STORAGE_PROPOSALS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota issues
      }
      return next;
    });
  }

  function handleAddRating(stars: number, comment: string) {
    try {
      const existing = loadJson<{ stars: number; comment: string; ts: number }[]>(
        STORAGE_RATINGS_KEY,
        []
      );
      existing.unshift({ stars, comment, ts: Date.now() });
      localStorage.setItem(STORAGE_RATINGS_KEY, JSON.stringify(existing));
    } catch {
      // Ignore storage quota issues
    }
  }

  function handleToggleStep(stepId: number) {
    setCompletedSteps((prev) => {
      const next = prev.includes(stepId)
        ? prev.filter((id) => id !== stepId)
        : [...prev, stepId];
      try {
        localStorage.setItem(STORAGE_STEPS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota issues
      }
      return next;
    });
  }

  return (
    <div className="min-h-screen flex flex-col pb-16 md:pb-0">
      <Header currentPage={page} onNavigate={handleNavigate} />

      <div className="flex-1">
        {page === 'accueil' && <AccueilView onNavigate={handleNavigate} />}
        {page === 'comprendre' && <ComprendreView onNavigate={handleNavigate} />}
        {page === 'voir' && <VoirView onNavigate={handleNavigate} />}
        {page === 'participer' && (
          <ParticiperView
            proposals={proposals}
            onAddProposal={handleAddProposal}
            onAddRating={handleAddRating}
            onNavigate={handleNavigate}
          />
        )}
        {page === 'agir' && (
          <AgirView
            completedSteps={completedSteps}
            onToggleStep={handleToggleStep}
            onNavigate={handleNavigate}
          />
        )}
      </div>

      <footer className="border-t border-[#d8deec] bg-white py-8 text-sm text-[#51607e]">
        <div className="max-w-[1040px] mx-auto px-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <strong className="text-[#0d1b3d]">« Je déclare, l’État rend des comptes. »</strong>
          <span className="text-xs">
            Un chiffre, une source, une date · Données officielles Maroc 2025 (DGI, PLF 2025, Éducation, Santé, Équipement).
          </span>
        </div>
      </footer>
    </div>
  );
}
