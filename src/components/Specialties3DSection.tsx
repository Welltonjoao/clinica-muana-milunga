import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Compass, Leaf, ShieldAlert, Sparkles } from 'lucide-react';
import { SPECIALTIES_LIST, type SpecialtySpec } from '../data/clinicalCatalog';
import { ApothecarySanctuary3D } from './ApothecarySanctuary3D';

interface TriageResult {
  title: string;
  consultation: string;
  ecografia: string;
  ecografiaPriceFormatted: string | null;
  prepGuide: string;
  recommendedUnit: string;
  clinicalNote: string;
}

interface Specialties3DSectionProps {
  reducedMotion: boolean;
  onApplyClinicalPath: (payload: {
    consulta: string;
    ecografia: string;
    unidade: string;
  }) => void;
}

const FALLBACK_TRIAGE: Record<string, TriageResult> = {
  masculina: {
    title: 'Urologia, Próstata & Vitalidade Masculina',
    consultation: 'Consulta + Ecografia',
    ecografia: 'Ecografia prostática',
    ecografiaPriceFormatted: '10.000 Kz',
    prepGuide: 'Bexiga moderadamente cheia (beber 3 a 4 copos de água 45 a 60 minutos antes).',
    recommendedUnit: 'Unidade Ex-Combatentes',
    clinicalNote:
      'Indicada para acompanhamento discreto em prostatite, infecções urinárias, varicoceles, hérnias, fertilidade e vitalidade masculina.',
  },
  feminina: {
    title: 'Ginecologia, Ciclo Menstrual & Fertilidade',
    consultation: 'Consulta + Ecografia',
    ecografia: 'Ecografia pélvica',
    ecografiaPriceFormatted: '10.000 Kz',
    prepGuide: 'Bexiga cheia recomendada (ingerir 4 a 5 copos de água cerca de 1 hora antes do exame).',
    recommendedUnit: 'Unidade Ex-Combatentes',
    clinicalNote:
      'Indicada para ciclo irregular, quistos ou miomas uterinos, inflamação pélvica, infecções urinárias e fertilidade feminina.',
  },
  digestiva: {
    title: 'Equilíbrio Intestinal, Renal & Abdominal',
    consultation: 'Consulta + Ecografia',
    ecografia: 'Ecografia abdominal',
    ecografiaPriceFormatted: '10.000 Kz',
    prepGuide: 'Jejum recomendado de 6 a 8 horas antes do exame.',
    recommendedUnit: 'Unidade Ex-Combatentes',
    clinicalNote:
      'Orientação natural para gastrite, prisão de ventre, tifoides e hemorróidas, podendo complementar-se com ecografia abdominal.',
  },
  vascular: {
    title: 'Circulação, Tensão Arterial & Metabolismo',
    consultation: 'Problemas Vasculares',
    ecografia: 'Nenhuma',
    ecografiaPriceFormatted: null,
    prepGuide: 'Leve análises ou registos recentes de tensão arterial caso os possua.',
    recommendedUnit: 'Unidade Ex-Combatentes',
    clinicalNote:
      'Acompanhamento naturopático em hipertensão, hipotensão, má circulação sanguínea, diabetes e recuperação funcional.',
  },
};

export const Specialties3DSection: React.FC<Specialties3DSectionProps> = ({
  reducedMotion,
  onApplyClinicalPath,
}) => {
  const [activeSpec, setActiveSpec] = useState<SpecialtySpec>(SPECIALTIES_LIST[0]);
  const [includeEco, setIncludeEco] = useState<boolean>(true);
  const [triage, setTriage] = useState<TriageResult>(FALLBACK_TRIAGE.masculina);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/triage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ focus: activeSpec.triageKey, includeEco }),
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('fallback'))))
      .then((data) => {
        if (!cancelled && data?.ok) setTriage(data);
      })
      .catch(() => {
        if (!cancelled) {
          const base = FALLBACK_TRIAGE[activeSpec.triageKey] || FALLBACK_TRIAGE.feminina;
          setTriage(
            includeEco
              ? base
              : {
                  ...base,
                  consultation: activeSpec.bookingValue,
                  ecografia: 'Nenhuma',
                  ecografiaPriceFormatted: null,
                }
          );
        }
      });
    return () => {
      cancelled = true;
    };
  }, [activeSpec, includeEco]);

  return (
    <section id="especialidades" className="mm-section">
      <div className="mm-wrap">
        <div className="mm-section-head mm-split-head">
          <div>
            <span className="mm-eyebrow">Medicina Natural, Fitoterapia &amp; Orientação</span>
            <h2 className="mm-h2">Cinco grandes áreas de acompanhamento personalizado.</h2>
          </div>
          <p className="mm-lead">
            Explore cada área clínica abaixo: o frasco botânico e almofariz 3D adaptam-se à
            especialidade escolhida enquanto o nosso orientador prepara a combinação ideal de
            consulta e exame.
          </p>
        </div>

        {/* Interactive 3D Apothecary Stage + Node.js Clinical Triage Assistant */}
        <div className="mm-sanctuary-showcase">
          <div className="mm-sanctuary-visual">
            <div className="mm-sanctuary-top-bar mm-mono">
              <span>
                <Leaf size={13} /> FITOTERAPIA &amp; NATUROPATIA 3D (360°)
              </span>
              <span>{activeSpec.code}</span>
            </div>

            <ApothecarySanctuary3D specialty={activeSpec} reducedMotion={reducedMotion} />

            <div className="mm-spec-pills" role="tablist" aria-label="Escolher especialidade clínica">
              {SPECIALTIES_LIST.map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  role="tab"
                  aria-selected={activeSpec.id === sp.id}
                  className={`mm-spec-pill ${activeSpec.id === sp.id ? 'is-active' : ''}`}
                  onClick={() => setActiveSpec(sp)}
                >
                  {sp.title}
                </button>
              ))}
            </div>
          </div>

          <div className="mm-triage-panel">
            <div className="mm-triage-badge mm-mono">
              <Compass size={14} />
              <span>ORIENTADOR CLÍNICO · DR. DÉLCIO LOURENÇO</span>
            </div>

            <h3 className="mm-triage-title">{activeSpec.title}</h3>
            <p className="mm-triage-summary">{activeSpec.summary}</p>

            <div className="mm-cond-block">
              <span className="mm-mono mm-cond-lbl">CONDIÇÕES ACOMPANHADAS NESTA ÁREA:</span>
              <ul className="mm-cond-tags">
                {activeSpec.conditions.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>

            {/* Node.js Triage Pairing Toggle */}
            <div className="mm-triage-box">
              <div className="mm-triage-toggle-row">
                <span className="mm-mono">Incluir ecografia complementar (10.000 Kz)?</span>
                <div className="mm-segmented">
                  <button
                    type="button"
                    className={includeEco ? 'is-active' : ''}
                    onClick={() => setIncludeEco(true)}
                  >
                    <Sparkles size={12} /> Com {activeSpec.pairedEcoName}
                  </button>
                  <button
                    type="button"
                    className={!includeEco ? 'is-active' : ''}
                    onClick={() => setIncludeEco(false)}
                  >
                    Apenas Consulta
                  </button>
                </div>
              </div>

              <div className="mm-triage-rec">
                <div className="mm-triage-rec-row">
                  <Check size={15} />
                  <span>
                    <strong>Modalidade:</strong> {triage.consultation}
                    {triage.ecografia !== 'Nenhuma'
                      ? ` · ${triage.ecografia} (${triage.ecografiaPriceFormatted})`
                      : ''}
                  </span>
                </div>
                <div className="mm-triage-rec-row">
                  <Check size={15} />
                  <span>
                    <strong>Preparo:</strong> {triage.prepGuide}
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="mm-btn mm-btn--primary mm-btn--full"
                onClick={() =>
                  onApplyClinicalPath({
                    consulta: triage.consultation,
                    ecografia: triage.ecografia,
                    unidade: triage.recommendedUnit,
                  })
                }
              >
                <span>Pré-preencher esta marcação</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* All 5 Specialties Overview Cards for Quick Scanning */}
        <div className="mm-spec-cards-grid">
          {SPECIALTIES_LIST.map((sp) => (
            <article
              key={sp.id}
              className={`mm-spec-mini-card ${activeSpec.id === sp.id ? 'is-active' : ''}`}
            >
              <div>
                <span className="mm-mono mm-spec-mini-code">{sp.code}</span>
                <h3>{sp.title}</h3>
                <p>{sp.summary}</p>
              </div>
              <button
                type="button"
                className="mm-text-cta"
                onClick={() =>
                  onApplyClinicalPath({
                    consulta: sp.bookingValue,
                    ecografia: 'Nenhuma',
                    unidade: 'Unidade Ex-Combatentes',
                  })
                }
              >
                <span>Pedir {sp.bookingValue}</span>
                <ArrowRight size={14} />
              </button>
            </article>
          ))}
        </div>

        {/* Mandatory Clinical Ethics & Transparency Banner */}
        <aside className="mm-ethics-banner" aria-label="Nota de responsabilidade clínica">
          <div className="mm-ethics-copy">
            <div className="mm-ethics-title">
              <ShieldAlert size={18} />
              <strong>Transparência e responsabilidade ética no cuidado</strong>
            </div>
            <p>
              As áreas listadas correspondem estritamente às condições acompanhadas na comunicação
              oficial da Clínica Muana Milunga. Cada paciente é avaliado individualmente em consulta
              para definição do acompanhamento adequado; nenhum atendimento naturopático substitui
              urgência hospitalar nem promete resultados idênticos em todos os organismos.
            </p>
          </div>
          <figure className="mm-ethics-photo">
            <picture>
              <source
                type="image/webp"
                srcSet="/assets/editorial/botanical-care-illustrative-640.webp"
              />
              <img
                src="/assets/editorial/botanical-care-illustrative.jpg"
                alt="Almofariz em pedra, plantas medicinais e frascos âmbar (imagem ilustrativa)"
                loading="lazy"
                width={640}
                height={478}
              />
            </picture>
            <figcaption className="mm-mono">Direcção de arte ilustrativa</figcaption>
          </figure>
        </aside>
      </div>
    </section>
  );
};
