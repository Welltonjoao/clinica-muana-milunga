import React, { useMemo, useState } from 'react';
import { ArrowRight, Clock, HelpCircle, ShieldCheck, X } from 'lucide-react';
import { ECOGRAFIAS_LIST, type EcoCategory } from '../data/clinicalCatalog';
import { EchoArcs } from './BrandMark';

interface UltrasoundStudioSectionProps {
  onBookEco: (examName: string) => void;
}

const FILTER_TABS: Array<{ id: EcoCategory; label: string }> = [
  { id: 'all', label: 'Todas' },
  { id: 'feminina', label: 'Saúde feminina' },
  { id: 'masculina', label: 'Saúde masculina' },
  { id: 'geral', label: 'Geral' },
];

export const UltrasoundStudioSection: React.FC<UltrasoundStudioSectionProps> = ({ onBookEco }) => {
  const [filter, setFilter] = useState<EcoCategory>('all');
  const [selectedId, setSelectedId] = useState(ECOGRAFIAS_LIST[0].id);
  const [dopplerOpen, setDopplerOpen] = useState(false);

  const visible = useMemo(
    () => (filter === 'all' ? ECOGRAFIAS_LIST : ECOGRAFIAS_LIST.filter((e) => e.category === filter)),
    [filter]
  );
  const selected = ECOGRAFIAS_LIST.find((e) => e.id === selectedId) ?? ECOGRAFIAS_LIST[0];
  const selectedIndex = ECOGRAFIAS_LIST.findIndex((e) => e.id === selected.id) + 1;

  return (
    <section id="ecografias" className="mm-section mm-eco">
      <div className="mm-wrap">
        <header className="mm-eco-head">
          <div>
            <span className="mm-eyebrow mm-eyebrow--light">
              Diagnóstico por imagem · só na Unidade Ex-Combatentes
            </span>
            <h2 className="mm-h2">
              Dez ecografias.
              <br />
              Um preço claro: <em className="mm-mono">10.000 Kz</em>.
            </h2>
          </div>
          <p className="mm-lead mm-lead--light">
            Escolha o exame e veja logo o preparo — jejum, bexiga cheia ou exame directo — antes de
            sair de casa.
          </p>
        </header>

        <div className="mm-eco-layout">
          <div className="mm-eco-index">
            <div className="mm-filter-bar" role="tablist" aria-label="Filtrar ecografias">
              {FILTER_TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === t.id}
                  className={`mm-filter-pill ${filter === t.id ? 'is-active' : ''}`}
                  onClick={() => setFilter(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <ul className="mm-eco-rows">
              {visible.map((e) => {
                const idx = ECOGRAFIAS_LIST.findIndex((x) => x.id === e.id) + 1;
                const active = e.id === selected.id;
                return (
                  <li key={e.id}>
                    <button
                      type="button"
                      className={`mm-eco-row ${active ? 'is-active' : ''}`}
                      aria-pressed={active}
                      onClick={() => setSelectedId(e.id)}
                    >
                      <span className="mm-eco-row-n mm-mono">{String(idx).padStart(2, '0')}</span>
                      <span className="mm-eco-row-main">
                        <strong>{e.name}</strong>
                        <small>{e.shortDesc}</small>
                      </span>
                      <span className="mm-eco-row-prep mm-mono">{e.prepTag}</span>
                      <ArrowRight size={16} className="mm-eco-row-arrow" />
                    </button>
                  </li>
                );
              })}
            </ul>

            <button type="button" className="mm-link-subtle" onClick={() => setDopplerOpen(true)}>
              <HelpCircle size={14} />
              <span>Procura Doppler ou tiroide?</span>
            </button>
          </div>

          <aside className="mm-eco-dossier" aria-live="polite">
            <EchoArcs className="mm-eco-arcs" />
            <span className="mm-eco-dossier-n mm-mono">
              {String(selectedIndex).padStart(2, '0')} / 10
            </span>
            <span className="mm-eco-zone mm-mono">{selected.zone}</span>
            <h3>{selected.name}</h3>
            <p className="mm-eco-dossier-sub">{selected.shortDesc}</p>

            <div className="mm-prep-box">
              <strong>Preparo · {selected.prepTag}</strong>
              <p>{selected.prepInstruction}</p>
            </div>

            <ul className="mm-eco-meta mm-mono">
              <li>
                <Clock size={13} /> ~{selected.durationMin} min
              </li>
              <li>
                <ShieldCheck size={13} /> Confirmação por WhatsApp
              </li>
            </ul>

            <div className="mm-eco-price">
              <span className="mm-mono">{selected.priceFormatted}</span>
              <button
                type="button"
                className="mm-btn mm-btn--accent"
                onClick={() => onBookEco(selected.name)}
              >
                <span>Agendar este exame</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </aside>
        </div>
      </div>

      {dopplerOpen && (
        <div
          className="mm-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="doppler-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDopplerOpen(false);
          }}
        >
          <div className="mm-modal-card">
            <div className="mm-modal-head">
              <h3 id="doppler-title">Doppler e tiroide</h3>
              <button
                type="button"
                className="mm-icon-btn"
                onClick={() => setDopplerOpen(false)}
                aria-label="Fechar"
              >
                <X size={18} />
              </button>
            </div>
            <p>
              Estes exames não integram os 10 a <strong className="mm-mono">10.000 Kz</strong>.
              Confirme a disponibilidade com a recepção:{' '}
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
