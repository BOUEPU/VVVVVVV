import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ACTION_STEPS, type PageId } from '../data/pacteData';
import { SubpageContinue } from './SubpageContinue';

interface AgirViewProps {
  completedSteps: number[];
  onToggleStep: (stepId: number) => void;
  onNavigate: (page: PageId) => void;
}

export function AgirView({ completedSteps, onToggleStep, onNavigate }: AgirViewProps) {
  const [expandedStep, setExpandedStep] = useState<number | null>(null);

  return (
    <main className="max-w-[1040px] mx-auto px-5 py-10 md:py-12">
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0d1b3d]">Agir</h1>
      <p className="text-[#51607e] mt-2 max-w-[62ch]">
        Accéder aux démarches et services fiscaux : déclaration en ligne, paiement, suivi de dossier, réclamation et demande de délai. Vos coches sont conservées sur cet appareil.
      </p>

      <div className="bg-white border border-[#d8deec] rounded-xl divide-y divide-[#d8deec] mt-6">
        {ACTION_STEPS.map((step) => {
          const isChecked = completedSteps.includes(step.id);
          const isExpanded = expandedStep === step.id;
          return (
            <div key={step.id} className="p-4 sm:p-5">
              <div className="flex items-start justify-between gap-4">
                <label className="flex items-start gap-3.5 cursor-pointer flex-1">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onToggleStep(step.id)}
                    className="mt-1 w-5 h-5 rounded border-[#d8deec] accent-[#1a3f94] shrink-0 cursor-pointer"
                  />
                  <div>
                    <div
                      className={`font-semibold text-base ${
                        isChecked ? 'line-through text-[#51607e]' : 'text-[#0d1b3d]'
                      }`}
                    >
                      {step.title}
                    </div>
                    <div className="text-sm text-[#51607e] mt-0.5">{step.subtitle}</div>
                  </div>
                </label>

                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedStep(isExpanded ? null : step.id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#d8deec] text-xs font-semibold text-[#1a3f94] hover:border-[#1a3f94] transition-colors shrink-0 cursor-pointer"
                >
                  Détails
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {isExpanded && (
                <p className="mt-3 ml-8.5 text-sm text-[#51607e] bg-[#f6f7fb] rounded-lg p-3.5 leading-relaxed">
                  {step.helperDetail}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <p className="text-xs text-[#51607e] mt-4">
        Les délais de traitement et la satisfaction mesurés à l’issue de vos démarches alimentent le tableau de bord public.
      </p>

      <SubpageContinue currentPage="agir" onNavigate={onNavigate} />
    </main>
  );
}
