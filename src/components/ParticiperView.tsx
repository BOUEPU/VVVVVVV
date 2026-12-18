import { useState, type FormEvent } from 'react';
import type { PageId, ProposalItem } from '../data/pacteData';
import {
  computeProposalStats,
  validateProposalInput,
  validateRatingInput,
} from '../utils/taxCalculator';
import { SubpageContinue } from './SubpageContinue';

interface ParticiperViewProps {
  proposals: ProposalItem[];
  onAddProposal: (theme: string, text: string) => void;
  onAddRating: (stars: number, comment: string) => void;
  onNavigate: (page: PageId) => void;
}

export function ParticiperView({
  proposals,
  onAddProposal,
  onAddRating,
  onNavigate,
}: ParticiperViewProps) {
  const [stars, setStars] = useState<number>(0);
  const [ratingComment, setRatingComment] = useState<string>('');
  const [ratingStatus, setRatingStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const [theme, setTheme] = useState<string>('Simplification');
  const [ideaText, setIdeaText] = useState<string>('');
  const [ideaStatus, setIdeaStatus] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const stats = computeProposalStats(proposals);

  function handleRatingSubmit(e: FormEvent) {
    e.preventDefault();
    const check = validateRatingInput(stars);
    if (!check.valid) {
      setRatingStatus({ type: 'err', text: check.error ?? 'Note invalide.' });
      return;
    }
    onAddRating(stars, ratingComment.trim());
    setStars(0);
    setRatingComment('');
    setRatingStatus({ type: 'ok', text: 'Merci pour votre retour.' });
  }

  function handleProposalSubmit(e: FormEvent) {
    e.preventDefault();
    const check = validateProposalInput(ideaText);
    if (!check.valid) {
      setIdeaStatus({ type: 'err', text: check.error ?? 'Proposition invalide.' });
      return;
    }
    onAddProposal(theme, ideaText.trim());
    setIdeaText('');
    setIdeaStatus({ type: 'ok', text: 'Merci, votre proposition est enregistrée.' });
  }

  return (
    <main className="max-w-[1040px] mx-auto px-5 py-10 md:py-12">
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0d1b3d]">
        Participer
      </h1>
      <p className="text-[#51607e] mt-2 max-w-[62ch]">
        Donner mon avis et proposer des améliorations. Objectif officiel : 500 propositions examinées sous 30 jours, avec publication des suites données.
      </p>

      {/* Counters */}
      <div className="grid grid-cols-3 gap-4 mt-6" aria-label="Suivi des propositions">
        <div className="bg-white border border-[#d8deec] rounded-xl p-5">
          <div className="font-display text-3xl font-extrabold text-[#1a3f94] tabular-nums" data-testid="count-received">
            {stats.received}
          </div>
          <div className="text-sm text-[#51607e] mt-1">reçues</div>
        </div>
        <div className="bg-white border border-[#d8deec] rounded-xl p-5">
          <div className="font-display text-3xl font-extrabold text-[#1a3f94] tabular-nums" data-testid="count-examined">
            {stats.examined}
          </div>
          <div className="text-sm text-[#51607e] mt-1">examinées</div>
        </div>
        <div className="bg-white border border-[#d8deec] rounded-xl p-5">
          <div className="font-display text-3xl font-extrabold text-[#1d8a4e] tabular-nums" data-testid="count-retained">
            {stats.retained}
          </div>
          <div className="text-sm text-[#51607e] mt-1">retenues</div>
        </div>
      </div>

      {/* Forms */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 items-start">
        <form onSubmit={handleRatingSubmit} className="bg-white border border-[#d8deec] rounded-xl p-6">
          <h2 className="font-display text-xl font-bold text-[#0d1b3d]">
            Questionnaire de satisfaction
          </h2>
          <p className="text-xs text-[#51607e] mt-1">
            Objectif 2025 : 75 % d’usagers satisfaits.
          </p>

          <div className="mt-4">
            <span className="block text-sm font-semibold text-[#0d1b3d]">
              Votre dernière démarche était…
            </span>
            <div className="flex items-center gap-1 mt-1.5" role="group" aria-label="Note sur 5">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => {
                    setStars(value);
                    setRatingStatus(null);
                  }}
                  aria-label={`${value} sur 5`}
                  aria-pressed={stars === value}
                  className={`text-3xl leading-none px-1 py-1 cursor-pointer transition-colors ${
                    value <= stars ? 'text-[#f2b632]' : 'text-[#d8deec] hover:text-[#f2b632]/70'
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="qc" className="block text-sm font-semibold text-[#0d1b3d] mb-1.5">
              Un commentaire ?
            </label>
            <textarea
              id="qc"
              rows={2}
              maxLength={300}
              value={ratingComment}
              onChange={(e) => setRatingComment(e.target.value)}
              placeholder="Partagez votre expérience de déclaration ou de suivi…"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#d8deec] bg-white text-[#0d1b3d] text-sm focus:outline-none focus:border-[#1a3f94]"
            />
          </div>

          <button
            type="submit"
            className="mt-4 px-5 py-2.5 rounded-lg bg-[#1a3f94] text-white text-sm font-semibold hover:bg-[#153378] transition-colors cursor-pointer"
          >
            Envoyer mon avis
          </button>

          {ratingStatus && (
            <p
              role="status"
              className={`mt-3 text-sm font-semibold ${
                ratingStatus.type === 'ok' ? 'text-[#1d8a4e]' : 'text-[#c23b32]'
              }`}
            >
              {ratingStatus.text}
            </p>
          )}
        </form>

        <form onSubmit={handleProposalSubmit} className="bg-white border border-[#d8deec] rounded-xl p-6">
          <h2 className="font-display text-xl font-bold text-[#0d1b3d]">Boîte à idées</h2>
          <p className="text-xs text-[#51607e] mt-1">
            Proposez une amélioration concrète sur les démarches ou la transparence.
          </p>

          <div className="mt-4">
            <label htmlFor="th" className="block text-sm font-semibold text-[#0d1b3d] mb-1.5">
              Thème
            </label>
            <select
              id="th"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#d8deec] bg-white text-[#0d1b3d] text-sm focus:outline-none focus:border-[#1a3f94]"
            >
              <option value="Simplification">Simplification</option>
              <option value="Services publics">Services publics</option>
              <option value="Transparence">Transparence</option>
              <option value="Autre">Autre</option>
            </select>
          </div>

          <div className="mt-4">
            <label htmlFor="tx" className="block text-sm font-semibold text-[#0d1b3d] mb-1.5">
              Votre idée
            </label>
            <textarea
              id="tx"
              rows={3}
              maxLength={600}
              value={ideaText}
              onChange={(e) => {
                setIdeaText(e.target.value);
                if (ideaStatus?.type === 'err') setIdeaStatus(null);
              }}
              placeholder="Décrivez votre proposition en quelques phrases…"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#d8deec] bg-white text-[#0d1b3d] text-sm focus:outline-none focus:border-[#1a3f94]"
            />
          </div>

          <button
            type="submit"
            className="mt-4 px-5 py-2.5 rounded-lg bg-[#1a3f94] text-white text-sm font-semibold hover:bg-[#153378] transition-colors cursor-pointer"
          >
            Proposer
          </button>

          {ideaStatus && (
            <p
              role="status"
              className={`mt-3 text-sm font-semibold ${
                ideaStatus.type === 'ok' ? 'text-[#1d8a4e]' : 'text-[#c23b32]'
              }`}
            >
              {ideaStatus.text}
            </p>
          )}
        </form>
      </div>

      {/* Consultations ouvertes */}
      <section className="mt-10" aria-labelledby="consultations-heading">
        <h2 id="consultations-heading" className="font-display text-2xl font-bold text-[#0d1b3d] mb-4">
          Consultations ouvertes et suites données
        </h2>
        <div className="bg-white border border-[#d8deec] rounded-xl divide-y divide-[#d8deec]">
          {proposals.slice(0, 10).map((prop) => {
            const statusColor =
              prop.status === 'Retenue'
                ? 'text-[#1d8a4e]'
                : prop.status === 'Examinée'
                  ? 'text-[#1a3f94]'
                  : 'text-[#51607e]';
            return (
              <article key={prop.id} className="p-5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold text-[#0d1b3d]">{prop.theme}</span>
                  <span className="text-[#51607e]" aria-hidden="true">·</span>
                  <span className={`font-semibold ${statusColor}`}>{prop.status}</span>
                </div>
                <p className="text-sm text-[#0d1b3d] mt-1.5 leading-relaxed">{prop.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <SubpageContinue currentPage="participer" onNavigate={onNavigate} />
    </main>
  );
}
