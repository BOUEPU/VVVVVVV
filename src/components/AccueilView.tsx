import { ArrowRight } from 'lucide-react';
import { EXPECTED_RESULTS_2025, KEY_FIGURES_2025, type PageId } from '../data/pacteData';

interface AccueilViewProps {
  onNavigate: (page: PageId) => void;
}

export function AccueilView({ onNavigate }: AccueilViewProps) {
  const figures = [
    KEY_FIGURES_2025.contribution,
    KEY_FIGURES_2025.investissement,
    KEY_FIGURES_2025.impact,
  ];

  return (
    <div>
      {/* Hero section: clean editorial statement without the 4 door cards circled in yellow */}
      <section className="hero-pattern text-white py-14 md:py-20">
        <div className="max-w-[1040px] mx-auto px-5">
          <p className="text-xs font-semibold tracking-wide text-[#f2b632] mb-3">
            Données officielles Maroc 2025 · DGI · PLF 2025 · Éducation · Santé · Équipement
          </p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-[4.25rem] font-extrabold leading-[1.06] max-w-[14ch] text-balance">
            Je déclare, l’État rend des comptes.
          </h1>
          <p className="mt-4 text-base md:text-lg text-[#cdd8f5] max-w-[54ch] leading-relaxed">
            Le Pacte Contribuable transforme la déclaration en échange : le citoyen remplit ses obligations, l’État tient des engagements précis et vérifiables.
          </p>
        </div>
      </section>

      <main className="max-w-[1040px] mx-auto px-5 py-10 md:py-14 space-y-12">
        {/* Section 1: Les trois chiffres clés */}
        <section aria-labelledby="chiffres-cles-heading">
          <div className="mb-6">
            <h2 id="chiffres-cles-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#0d1b3d]">
              Les trois chiffres clés
            </h2>
            <p className="text-sm text-[#51607e] mt-1">
              Chiffres basés sur les données officielles marocaines 2025 : DGI, PLF 2025, ministères de l’Éducation, de la Santé et de l’Équipement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            {figures.map((item) => (
              <article
                key={item.title}
                className="bg-white border border-[#d8deec] rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-[#0d1b3d]">{item.title}</h3>
                  <p className="text-xs text-[#51607e] mt-1">{item.question}</p>
                  {item.title === 'Impact' ? (
                    <div className="font-display text-2xl sm:text-[1.65rem] font-extrabold text-[#1a3f94] leading-snug mt-3 tabular-nums">
                      12 400 · 27 000 · 48 000
                    </div>
                  ) : (
                    <div className="font-display text-3xl sm:text-[2.1rem] font-extrabold text-[#1a3f94] leading-tight mt-3 tabular-nums">
                      {item.value}
                    </div>
                  )}
                  <p className="text-sm text-[#0d1b3d] mt-2 leading-relaxed tabular-nums">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#d8deec]/70 flex flex-col gap-1.5">
                  <span className="text-xs text-[#51607e]">
                    Source : {item.source}, {item.year}
                  </span>
                  <a
                    href={`#${item.link}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.link);
                    }}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#1a3f94] hover:underline self-start"
                  >
                    Voir le détail
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Section 2: Le concept en trois objectifs */}
        <section aria-labelledby="objectifs-heading">
          <h2 id="objectifs-heading" className="font-display text-2xl font-bold text-[#0d1b3d] mb-4">
            Le concept en trois objectifs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-[#d8deec] rounded-xl p-5">
              <h3 className="font-sans text-base font-bold text-[#0d1b3d]">
                1. Créer un lien de confiance
              </h3>
              <p className="text-sm text-[#51607e] mt-2 leading-relaxed">
                Relation réciproque, engagements vérifiables grâce à des indicateurs publiés, ton respectueux sans jargon administratif ni culpabilisation.
              </p>
            </div>
            <div className="bg-white border border-[#d8deec] rounded-xl p-5">
              <h3 className="font-sans text-base font-bold text-[#0d1b3d]">
                2. Expliquer l’utilité
              </h3>
              <p className="text-sm text-[#51607e] mt-2 leading-relaxed">
                La déclaration finance les services publics et garantit l’équité entre citoyens. Durée (10 min), gratuité et aide disponible : on rassure.
              </p>
            </div>
            <div className="bg-white border border-[#d8deec] rounded-xl p-5">
              <h3 className="font-sans text-base font-bold text-[#0d1b3d]">
                3. Montrer l’impact
              </h3>
              <p className="text-sm text-[#51607e] mt-2 leading-relaxed">
                Des écoles (12 400), des lits d’hôpitaux (27 000), des routes (48 000 km) : l’usage concret des impôts par secteur et par région.
              </p>
            </div>
          </div>
          <p className="text-sm text-[#51607e] mt-4 leading-relaxed">
            Pour tous les contribuables, en particulier les nouveaux déclarants, les jeunes actifs et les personnes méfiantes envers l’administration. Principes directeurs : clarté, preuve, réciprocité, action.
          </p>
        </section>

        {/* Section 3: Les résultats attendus */}
        <section aria-labelledby="resultats-heading">
          <h2 id="resultats-heading" className="font-display text-2xl font-bold text-[#0d1b3d] mb-4">
            Les résultats attendus
          </h2>
          <div className="bg-white border border-[#d8deec] rounded-xl overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#d8deec] bg-[#f6f7fb]">
                  <th className="py-3 px-4 font-semibold text-[#0d1b3d]">Résultat attendu</th>
                  <th className="py-3 px-4 font-semibold text-[#0d1b3d]">Indicateur de réussite</th>
                  <th className="py-3 px-4 font-semibold text-[#0d1b3d] whitespace-nowrap">Cible</th>
                </tr>
              </thead>
              <tbody>
                {EXPECTED_RESULTS_2025.map((row) => (
                  <tr key={row.result} className="border-b last:border-b-0 border-[#d8deec]">
                    <td className="py-3 px-4 font-semibold text-[#0d1b3d]">{row.result}</td>
                    <td className="py-3 px-4 text-[#51607e]">{row.indicator}</td>
                    <td className="py-3 px-4 font-bold text-[#1a3f94] whitespace-nowrap tabular-nums">
                      {row.target}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#51607e] mt-3">
            Suivi : mesure de départ avant lancement, bilan à 6 mois puis chaque année. Les résultats sont publiés tels quels, y compris lorsque la cible n’est pas atteinte.
          </p>
        </section>
      </main>
    </div>
  );
}
