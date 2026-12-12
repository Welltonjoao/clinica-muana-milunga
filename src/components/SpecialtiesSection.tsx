import React, { useState } from 'react';
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react';
import { SPECIALTIES_LIST, type SpecialtyId } from '../data/clinicalCatalog';

interface SpecialtiesSectionProps {
  onApplyClinicalPath: (payload: {
    consulta: string;
    ecografia: string;
    unidade: string;
  }) => void;
}

interface TriageResponse {
  consulta: string;
  ecografia: string;
  unidade: string;
  orientacao: string;
  preparo?: string;
}

const QUICK_TRIAGE_OPTIONS = [
  { key: 'masculina', label: 'Próstata ou saúde masculina' },
  { key: 'feminina', label: 'Ciclo, miomas ou saúde feminina' },
  { key: 'digestiva', label: 'Gastrite ou desconforto intestinal' },
  { key: 'vascular', label: 'Tensão arterial ou circulação' },
] as const;

export const SpecialtiesSection: React.FC<SpecialtiesSectionProps> = ({ onApplyClinicalPath }) => {
  const [openId, setOpenId] = useState<SpecialtyId>('urologia');
  const [triageKey, setTriageKey] = useState<string>('');
  const [triageLoading, setTriageLoading] = useState(false);
  const [triageResult, setTriageResult] = useState<TriageResponse | null>(null);

  const runTriage = async (key: (typeof QUICK_TRIAGE_OPTIONS)[number]['key']) => {
    setTriageKey(key);
    setTriageLoading(true);
    try {
      const res = await fetch('/api/triage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sintoma: key }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.ok) {
          setTriageResult({
            consulta: data.consulta,
            ecografia: data.ecografia,
            unidade: data.unidade,
            orientacao: data.orientacao,
            preparo: data.preparo,
          });
          setTriageLoading(false);
          return;
        }
      }
    } catch {
      // fallback abaixo
    }

    const fallback = SPECIALTIES_LIST.find((s) => s.triageKey === key) || SPECIALTIES_LIST[0];
    setTriageResult({
      consulta: fallback.bookingValue,
      ecografia: fallback.pairedEcoName,
      unidade: 'Unidade Ex-Combatentes',
      orientacao: `Recomendamos iniciar com ${fallback.bookingValue} e, se desejar diagnóstico complementar no mesmo dia, associar ${fallback.pairedEcoName} (10.000 Kz) na Unidade Ex-Combatentes.`,
    });
    setTriageLoading(false);
  };

  return (
    <section id="especialidades" className="mm-section">
      <div className="mm-wrap">
        <div className="mm-spec-grid">
          <div className="mm-spec-visual mm-reveal">
            <div className="mm-botanical-frame">
              <img
                src="/assets/editorial/ervas-linho.jpg"
                alt="Plantas medicinais angolanas, moringa, erva-príncipe e infusão natural sobre linho"
                width={864}
                height={1152}
                loading="lazy"
              />
            </div>

            <div className="mm-triage-card">
              <h3 className="mm-triage-title">Não sabe por onde começar?</h3>
              <p className="mm-triage-sub">
                Escolha o que mais se aproxima do que sente e sugerimos a consulta e a ecografia
                adequadas.
              </p>

              <div className="mm-triage-chips">
                {QUICK_TRIAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    className={`mm-triage-chip ${triageKey === opt.key ? 'is-active' : ''}`}
                    onClick={() => runTriage(opt.key)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {triageLoading && (
                <div className="mm-triage-result">
                  <p>A preparar a orientação clínica recomendada...</p>
                </div>
              )}

              {!triageLoading && triageResult && (
                <div className="mm-triage-result" aria-live="polite">
                  <strong>
                    <Sparkles size={14} style={{ display: 'inline', marginRight: 6 }} aria-hidden="true" />
                    {triageResult.consulta} + {triageResult.ecografia}
                  </strong>
                  <p>{triageResult.orientacao}</p>
                  {triageResult.preparo && <p>Preparo: {triageResult.preparo}</p>}
                  <div>
                    <button
                      type="button"
                      className="mm-btn mm-btn-primary mm-btn-sm"
                      onClick={() =>
                        onApplyClinicalPath({
                          consulta: triageResult.consulta,
                          ecografia: triageResult.ecografia,
                          unidade: triageResult.unidade,
                        })
                      }
                    >
                      <span>Preencher marcação com esta sugestão</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mm-reveal">
            <span className="mm-eyebrow">Medicina Natural</span>
            <h2 className="mm-h2">
              Cinco áreas de acompanhamento <em>individualizado</em>.
            </h2>
            <p className="mm-lead">
              Cada organismo tem uma história própria. O Dr. Délcio Lourenço escuta os seus
              sintomas com calma e define um plano natural respeitando a sua rotina e exames.
            </p>

            <div className="mm-spec-list">
              {SPECIALTIES_LIST.map((spec) => {
                const isOpen = openId === spec.id;
                return (
                  <div key={spec.id} className={`mm-spec-row ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="mm-spec-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(spec.id)}
                    >
                      <span className="mm-spec-trigger-title">{spec.title}</span>
                      <span className="mm-spec-chevron" aria-hidden="true">
                        <ChevronDown size={18} />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="mm-spec-body">
                        <p>{spec.summary}</p>
                        <div className="mm-condition-tags">
                          {spec.conditions.map((cond) => (
                            <span key={cond} className="mm-condition-tag">
                              {cond}
                            </span>
                          ))}
                        </div>
                        <div className="mm-spec-actions">
                          <button
                            type="button"
                            className="mm-btn mm-btn-forest mm-btn-sm"
                            onClick={() =>
                              onApplyClinicalPath({
                                consulta: spec.bookingValue,
                                ecografia: spec.pairedEcoName,
                                unidade: 'Unidade Ex-Combatentes',
                              })
                            }
                          >
                            <span>Marcar {spec.bookingValue.toLowerCase()}</span>
                            <ArrowRight size={15} aria-hidden="true" />
                          </button>
                          <span className="mm-spec-eco-hint">
                            Exame complementar frequente: {spec.pairedEcoName}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
