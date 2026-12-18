import { useState } from 'react';
import { Play, ChevronDown, FileText } from 'lucide-react';
import { FAQ_ITEMS, KEY_FIGURES_2025, TRUST_CONTRACT_ROWS, type PageId } from '../data/pacteData';
import { SubpageContinue } from './SubpageContinue';

interface ComprendreViewProps {
  onNavigate: (page: PageId) => void;
}

export function ComprendreView({ onNavigate }: ComprendreViewProps) {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [showVideoScript, setShowVideoScript] = useState(false);
  const [showCharter, setShowCharter] = useState(false);

  const contrib = KEY_FIGURES_2025.contribution;

  return (
    <main className="max-w-[1040px] mx-auto px-5 py-10 md:py-12">
      <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0d1b3d]">
        Comprendre
      </h1>
      <p className="text-[#51607e] mt-2 max-w-[62ch]">
        Pourquoi déclarer ? Quels sont mes droits et devoirs ? L’essentiel en langage simple.
      </p>

      {/* Contribution + 90-second video summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 items-stretch">
        <article className="bg-white border border-[#d8deec] rounded-xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0d1b3d]">{contrib.title}</h2>
            <p className="text-xs text-[#51607e] mt-1">{contrib.question}</p>
            <div className="font-display text-4xl font-extrabold text-[#1a3f94] mt-4 tabular-nums">
              {contrib.value}
            </div>
            <p className="text-sm text-[#0d1b3d] mt-2 leading-relaxed tabular-nums">
              {contrib.description}
            </p>
          </div>
          <div className="text-xs text-[#51607e] mt-5 pt-3 border-t border-[#d8deec]">
            Source : {contrib.source}, {contrib.year}
          </div>
        </article>

        <div className="hero-pattern text-white rounded-xl p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-[#f2b632]">Format court · 90 secondes</p>
            <h2 className="font-display text-xl font-bold mt-1">
              « Pourquoi déclarer ? »
            </h2>
            <p className="text-sm text-[#cdd8f5] mt-2 leading-relaxed">
              Trois séquences claires pour comprendre comment la déclaration finance les services publics et protège l’équité fiscale.
            </p>
          </div>

          <div className="mt-4">
            <button
              type="button"
              onClick={() => setShowVideoScript((prev) => !prev)}
              aria-expanded={showVideoScript}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#f2b632] text-[#0d1b3d] text-sm font-bold hover:bg-[#f6c453] transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4" aria-hidden="true" />
              {showVideoScript ? 'Masquer le résumé des 90 s' : 'Lire le script de 90 secondes'}
            </button>

            {showVideoScript && (
              <ol className="mt-4 space-y-2 text-xs text-[#edf1fa] bg-white/10 rounded-lg p-3.5">
                <li><strong>00–30 s :</strong> 295 Md DH collectés en 2025, soit 21 DH par habitant et par jour.</li>
                <li><strong>30–60 s :</strong> Pour 100 DH : 30 DH école, 10 DH santé, 15 DH routes et transports, 45 DH services publics.</li>
                <li><strong>60–90 s :</strong> L’État publie ses résultats chaque trimestre, même lorsqu’un objectif n’est pas atteint.</li>
              </ol>
            )}
          </div>
        </div>
      </div>

      {/* FAQ */}
      <section className="mt-10" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="font-display text-2xl font-bold text-[#0d1b3d] mb-4">
          Questions fréquentes
        </h2>
        <div className="space-y-2.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.question} className="bg-white border border-[#d8deec] rounded-xl overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-[#0d1b3d] hover:bg-[#f6f7fb]/60 transition-colors cursor-pointer"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#51607e] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-[#51607e] leading-relaxed border-t border-[#d8deec]/60 pt-3">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Le contrat de confiance État-Citoyen */}
      <section className="mt-10" aria-labelledby="contrat-heading">
        <h2 id="contrat-heading" className="font-display text-2xl font-bold text-[#0d1b3d]">
          Le contrat de confiance État-Citoyen
        </h2>
        <p className="text-sm text-[#51607e] mt-1 mb-4">
          Chaque devoir du citoyen est mis en face d’un engagement de l’État, avec son indicateur publié.
        </p>

        <div className="bg-white border border-[#d8deec] rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#d8deec] bg-[#f6f7fb]">
                <th className="py-3 px-4 font-semibold text-[#0d1b3d]">Ce que le citoyen fait</th>
                <th className="py-3 px-4 font-semibold text-[#0d1b3d]">Ce que l’État promet</th>
                <th className="py-3 px-4 font-semibold text-[#0d1b3d]">Indicateur publié</th>
              </tr>
            </thead>
            <tbody>
              {TRUST_CONTRACT_ROWS.map((row) => (
                <tr key={row.stateTitle} className="border-b last:border-b-0 border-[#d8deec]">
                  <td className="py-3.5 px-4 align-top">
                    {row.citizenTitle ? (
                      <>
                        <div className="font-bold text-[#0d1b3d]">{row.citizenTitle}</div>
                        <div className="text-[#51607e] mt-0.5">{row.citizenDesc}</div>
                      </>
                    ) : null}
                  </td>
                  <td className="py-3.5 px-4 align-top">
                    <div className="font-bold text-[#1a3f94]">{row.stateTitle}</div>
                    <div className="text-[#51607e] mt-0.5">{row.stateDesc}</div>
                  </td>
                  <td className="py-3.5 px-4 align-top text-[#51607e]">{row.indicator}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 bg-white border border-[#d8deec] rounded-xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-sans text-base font-bold text-[#0d1b3d]">
                Fiche « droits et devoirs du contribuable »
              </h3>
              <p className="text-xs text-[#51607e] mt-0.5">
                Règles de réciprocité, preuve, honnêteté et droit à l’accompagnement.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowCharter((prev) => !prev)}
              aria-expanded={showCharter}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#d8deec] text-sm font-semibold text-[#1a3f94] hover:border-[#1a3f94] transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              {showCharter ? 'Fermer la fiche' : 'Consulter la fiche'}
            </button>
          </div>

          {showCharter && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4 pt-4 border-t border-[#d8deec] text-sm">
              <div>
                <h4 className="font-bold text-[#0d1b3d]">Vos droits</h4>
                <ul className="mt-2 space-y-1.5 text-[#51607e] list-disc list-inside">
                  <li>Information claire et gratuite sur la destination de l’impôt.</li>
                  <li>Droit à l’erreur signalée de bonne foi et accompagnement.</li>
                  <li>Réponse aux réclamations sous 30 jours (objectif officiel).</li>
                  <li>Demande de délai de paiement en cas de difficulté avérée.</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-[#0d1b3d]">Vos devoirs</h4>
                <ul className="mt-2 space-y-1.5 text-[#51607e] list-disc list-inside">
                  <li>Déclarer ses revenus de façon exacte et dans les délais légaux.</li>
                  <li>Régler ses impôts à l’échéance prévue.</li>
                  <li>Signaler toute erreur constatée dans ses déclarations.</li>
                  <li>Conserver les justificatifs pendant la durée légale.</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        <p className="text-xs text-[#51607e] mt-3">
          Un engagement non tenu est affiché tel quel dans le tableau de bord, accompagné du plan de correction.
        </p>
      </section>

      <SubpageContinue currentPage="comprendre" onNavigate={onNavigate} />
    </main>
  );
}
