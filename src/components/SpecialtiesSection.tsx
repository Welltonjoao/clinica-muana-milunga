import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, ShieldAlert } from 'lucide-react';
import { SPECIALTIES_LIST, type SpecialtySpec } from '../data/clinicalCatalog';

interface TriageResult {
  consultation: string;
  ecografia: string;
  ecografiaPriceFormatted: string | null;
  prepGuide: string;
  recommendedUnit: string;
}

interface SpecialtiesSectionProps {
  onApplyClinicalPath: (payload: { consulta: string; ecografia: string; unidade: string }) => void;
}

const FALLBACK: Record<string, TriageResult> = {
  masculina: {
    consultation: 'Consulta + Ecografia',
    ecografia: 'Ecografia prostática',
    ecografiaPriceFormatted: '10.000 Kz',
    prepGuide: 'Beber 3 a 4 copos de água 45 a 60 minutos antes (bexiga cheia).',
    recommendedUnit: 'Unidade Ex-Combatentes',
  },
  feminina: {
    consultation: 'Consulta + Ecografia',
    ecografia: 'Ecografia pélvica',
    ecografiaPriceFormatted: '10.000 Kz',
    prepGuide: 'Ingerir 4 a 5 copos de água cerca de 1 hora antes (bexiga cheia).',
    recommendedUnit: 'Unidade Ex-Combatentes',
  },
  digestiva: {
    consultation: 'Consulta + Ecografia',
    ecografia: 'Ecografia abdominal',
    ecografiaPriceFormatted: '10.000 Kz',
    prepGuide: 'Jejum recomendado de 6 a 8 horas antes do exame.',
    recommendedUnit: 'Unidade Ex-Combatentes',
  },
  vascular: {
    consultation: 'Problemas Vasculares',
    ecografia: 'Nenhuma',
    ecografiaPriceFormatted: null,
    prepGuide: 'Leve registos recentes de tensão arterial ou análises, se os tiver.',
    recommendedUnit: 'Unidade Ex-Combatentes',
  },
};

export const SpecialtiesSection: React.FC<SpecialtiesSectionProps> = ({ onApplyClinicalPath }) => {
  const [active, setActive] = useState<SpecialtySpec>(SPECIALTIES_LIST[0]);
  const [includeEco, setIncludeEco] = useState(true);
  const [triage, setTriage] = useState<TriageResult>(FALLBACK.masculina);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/triage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ focus: active.triageKey, includeEco }),
    })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('fallback'))))
      .then((d) => {
        if (!cancelled && d?.ok) setTriage(d);
      })
      .catch(() => {
        if (cancelled) return;
        const base = FALLBACK[active.triageKey] ?? FALLBACK.feminina;
        setTriage(
          includeEco
            ? base
            : { ...base, consultation: active.bookingValue, ecografia: 'Nenhuma', ecografiaPriceFormatted: null }
        );
      });
    return () => {
      cancelled = true;
    };
  }, [active, includeEco]);

  const idx = SPECIALTIES_LIST.findIndex((s) => s.id === active.id) + 1;

  return (
    <section id="especialidades" className="mm-section mm-spec">
      <div className="mm-wrap">
        <header className="mm-spec-head">
          <span className="mm-eyebrow">Medicina natural &amp; naturopatia</span>
          <h2 className="mm-h2">
            Cinco áreas, <em>uma só escuta</em>.
          </h2>
        </header>

        <div className="mm-spec-layout">
          <nav className="mm-spec-index" aria-label="Áreas de acompanhamento">
            {SPECIALTIES_LIST.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className={`mm-spec-tab ${active.id === s.id ? 'is-active' : ''}`}
                aria-pressed={active.id === s.id}
                onClick={() => setActive(s)}
              >
                <span className="mm-mono">{String(i + 1).padStart(2, '0')}</span>
                <strong>{s.title}</strong>
                <ArrowRight size={16} />
              </button>
            ))}
          </nav>

          <article className="mm-spec-panel">
            <div className="mm-spec-media" aria-hidden="true">
              <img src="/assets/editorial/ervas-linho.jpg" alt="" loading="lazy" />
              <span className="mm-spec-media-n mm-mono">
                {String(idx).padStart(2, '0')}
              </span>
            </div>

            <div className="mm-spec-body">
              <span className="mm-mono mm-spec-code">{active.code}</span>
              <h3>{active.title}</h3>
              <p>{active.summary}</p>

              <ul className="mm-cond-tags">
                {active.conditions.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>

              <div className="mm-triage-box">
                <div className="mm-segmented" role="group" aria-label="Incluir ecografia">
                  <button
                    type="button"
                    className={includeEco ? 'is-active' : ''}
                    onClick={() => setIncludeEco(true)}
                  >
                    Com {active.pairedEcoName.replace('Ecografia ', 'eco. ')}
                  </button>
                  <button
                    type="button"
                    className={!includeEco ? 'is-active' : ''}
                    onClick={() => setIncludeEco(false)}
                  >
                    Só consulta
                  </button>
                </div>

                <ul className="mm-triage-rec">
                  <li>
                    <Check size={15} />
                    <span>
                      <strong>{triage.consultation}</strong>
                      {triage.ecografia !== 'Nenhuma'
                        ? ` · ${triage.ecografia} (${triage.ecografiaPriceFormatted})`
                        : ''}
                    </span>
                  </li>
                  <li>
                    <Check size={15} />
                    <span>{triage.prepGuide}</span>
                  </li>
                </ul>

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
                  <span>Pré-preencher a marcação</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </article>
        </div>

        <aside className="mm-ethics-banner">
          <ShieldAlert size={18} />
          <p>
            <strong>Responsabilidade clínica.</strong> As áreas listadas seguem a comunicação oficial
            da clínica. Nenhum atendimento naturopático substitui urgência hospitalar nem promete
            resultados idênticos em todos os organismos.
          </p>
        </aside>
      </div>
    </section>
  );
};
