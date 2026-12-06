import React, { useMemo, useState } from 'react';
import { ArrowRight, Clock, HelpCircle, Info, ShieldCheck, Sparkles, X } from 'lucide-react';
import {
  ECOGRAFIAS_LIST,
  type EcoCategory,
  type EcografiaSpec,
} from '../data/clinicalCatalog';
import { UltrasoundProbe3D } from './UltrasoundProbe3D';

interface UltrasoundStudioSectionProps {
  reducedMotion: boolean;
  onBookEco: (examName: string) => void;
}

const FILTER_TABS: Array<{ id: EcoCategory; label: string }> = [
  { id: 'all', label: 'Todas (10)' },
  { id: 'feminina', label: 'Saúde Feminina (5)' },
  { id: 'masculina', label: 'Saúde Masculina (2)' },
  { id: 'geral', label: 'Geral & Abdominal (3)' },
];

export const UltrasoundStudioSection: React.FC<UltrasoundStudioSectionProps> = ({
  reducedMotion,
  onBookEco,
}) => {
  const [filter, setFilter] = useState<EcoCategory>('all');
  const [selectedEco, setSelectedEco] = useState<EcografiaSpec>(ECOGRAFIAS_LIST[0]);
  const [dopplerModalOpen, setDopplerModalOpen] = useState(false);

  const visibleExams = useMemo(
    () =>
      filter === 'all'
        ? ECOGRAFIAS_LIST
        : ECOGRAFIAS_LIST.filter((e) => e.category === filter),
    [filter]
  );

  return (
    <section id="ecografias" className="mm-section mm-section--band">
      <div className="mm-wrap">
        <div className="mm-section-head mm-split-head">
          <div>
            <span className="mm-eyebrow mm-eyebrow--light">
              Diagnóstico por Imagem · Exclusivo Unidade Ex-Combatentes
            </span>
            <h2 className="mm-h2">
              Estúdio interactivo de ecografias a <span className="mm-mono">10.000 Kz</span>.
            </h2>
          </div>
          <p className="mm-lead mm-lead--light">
            Seleccione qualquer um dos 10 exames confirmados para consultar de imediato a preparação
            recomendada (jejum, hidratação ou exame directo) e pré-preencher a sua marcação em
            Ex-Combatentes.
          </p>
        </div>

        <div className="mm-eco-studio">
          {/* Left Interactive 3D Transducer + Live Exam Preparation Dossier */}
          <aside className="mm-eco-inspector" aria-live="polite">
            <div className="mm-eco-3d-header">
              <span className="mm-price-badge mm-mono">
                <strong>10.000 Kz</strong> · Ex-Combatentes
              </span>
              <span className="mm-3d-hint mm-mono">
                <Sparkles size={12} /> Sonda 3D Interactiva
              </span>
            </div>

            <UltrasoundProbe3D
              accentHex={selectedEco.probeLightHex}
              examName={selectedEco.name}
              reducedMotion={reducedMotion}
            />

            <div className="mm-eco-dossier">
              <span className="mm-mono mm-eco-zone">{selectedEco.zone}</span>
              <h3 className="mm-eco-dossier-title">{selectedEco.name}</h3>
              <p className="mm-eco-dossier-sub">{selectedEco.shortDesc}</p>

              <div className="mm-prep-box">
                <div className="mm-prep-head">
                  <Info size={15} />
                  <strong>Preparação recomendada: {selectedEco.prepTag}</strong>
                </div>
                <p>{selectedEco.prepInstruction}</p>
              </div>

              <div className="mm-eco-meta-row mm-mono">
                <span>
                  <Clock size={13} /> ~{selectedEco.durationMin} min · Seg–Sáb 08h–18h
                </span>
                <span>
                  <ShieldCheck size={13} /> Confirmação via WhatsApp
                </span>
              </div>

              <div className="mm-eco-cta-row">
                <button
                  type="button"
                  className="mm-btn mm-btn--accent mm-btn--full"
                  onClick={() => onBookEco(selectedEco.name)}
                >
                  <span>Agendar {selectedEco.name}</span>
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  className="mm-link-subtle"
                  onClick={() => setDopplerModalOpen(true)}
                >
                  <HelpCircle size={14} />
                  <span>Procura ecografia Doppler ou da tiroide?</span>
                </button>
              </div>
            </div>
          </aside>

          {/* Right Filterable 10-Exam Selector + Illustrative Ambient Context */}
          <div className="mm-eco-catalog">
            <div className="mm-filter-bar" role="tablist" aria-label="Filtrar ecografias por área">
              {FILTER_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  className={`mm-filter-pill ${filter === tab.id ? 'is-active' : ''}`}
                  onClick={() => setFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mm-eco-grid" role="list">
              {visibleExams.map((exam) => {
                const isSelected = selectedEco.id === exam.id;
                return (
                  <div
                    key={exam.id}
                    role="listitem"
                    className={`mm-eco-card ${isSelected ? 'is-selected' : ''}`}
                  >
                    <button
                      type="button"
                      className="mm-eco-card-select"
                      onClick={() => setSelectedEco(exam)}
                      aria-pressed={isSelected}
                    >
                      <div className="mm-eco-card-top">
                        <strong>{exam.name}</strong>
                        <span className="mm-mono mm-eco-card-price">{exam.priceFormatted}</span>
                      </div>
                      <span className="mm-eco-card-desc">{exam.shortDesc}</span>
                      <span className="mm-mono mm-eco-card-prep">{exam.prepTag}</span>
                    </button>

                    <button
                      type="button"
                      className="mm-eco-quick-book"
                      onClick={() => onBookEco(exam.name)}
                      aria-label={`Marcar ${exam.name} por 10.000 Kz`}
                    >
                      <span>Marcar</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Editorial Suite Reference Banner (Explicitly tagged illustrative per DESIGN.md) */}
            <div className="mm-eco-suite-banner">
              <div className="mm-eco-suite-thumb">
                <picture>
                  <source
                    type="image/webp"
                    srcSet="/assets/editorial/ultrasound-suite-illustrative-640.webp"
                  />
                  <img
                    src="/assets/editorial/ultrasound-suite-illustrative.jpg"
                    alt="Ambiente sereno de diagnóstico por imagem (direcção de arte ilustrativa)"
                    loading="lazy"
                    width={640}
                    height={478}
                  />
                </picture>
              </div>
              <div className="mm-eco-suite-copy">
                <span className="mm-illustrative-badge">Direcção de arte · Ilustrativa</span>
                <strong>Atendimento em Ex-Combatentes (Seg–Sáb · 08h00 às 18h00)</strong>
                <p>
                  Todos os 10 exames são realizados exclusivamente na Unidade Ex-Combatentes. A
                  fotografia ao lado tem carácter ilustrativo de ambiente clínico.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {dopplerModalOpen && (
        <div
          className="mm-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="doppler-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDopplerModalOpen(false);
          }}
        >
          <div className="mm-modal-card">
            <div className="mm-modal-head">
              <h3 id="doppler-modal-title">Ecografia Doppler e da Tiroide</h3>
              <button
                type="button"
                className="mm-icon-btn"
                onClick={() => setDopplerModalOpen(false)}
                aria-label="Fechar esclarecimento"
              >
                <X size={18} />
              </button>
            </div>
            <p>
              Estes exames específicos não integram a lista principal dos 10 exames a{' '}
              <strong className="mm-mono">10.000 Kz</strong>. Confirme directamente a sua
              disponibilidade actual com a recepção pelo número{' '}
              <a href="tel:+244937980762" className="mm-mono mm-inline-accent">
                +244 937 980 762
              </a>
              .
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
