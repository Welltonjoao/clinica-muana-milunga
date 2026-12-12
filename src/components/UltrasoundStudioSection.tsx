import React, { useMemo, useState } from 'react';
import { ArrowRight, Clock, Info, MapPin } from 'lucide-react';
import { ECOGRAFIAS_LIST, type EcoCategory } from '../data/clinicalCatalog';

interface UltrasoundStudioSectionProps {
  onBookEco: (examName: string) => void;
}

const CATEGORY_TABS: { id: EcoCategory; label: string }[] = [
  { id: 'all', label: 'Todas (10)' },
  { id: 'feminina', label: 'Saúde Feminina' },
  { id: 'masculina', label: 'Saúde Masculina' },
  { id: 'geral', label: 'Geral & Abdominal' },
];

export const UltrasoundStudioSection: React.FC<UltrasoundStudioSectionProps> = ({ onBookEco }) => {
  const [category, setCategory] = useState<EcoCategory>('all');
  const [selectedId, setSelectedId] = useState<string>(ECOGRAFIAS_LIST[0].id);

  const visibleExams = useMemo(() => {
    if (category === 'all') return ECOGRAFIAS_LIST;
    return ECOGRAFIAS_LIST.filter((e) => e.category === category);
  }, [category]);

  const activeExam = useMemo(() => {
    return (
      visibleExams.find((e) => e.id === selectedId) ||
      ECOGRAFIAS_LIST.find((e) => e.id === selectedId) ||
      ECOGRAFIAS_LIST[0]
    );
  }, [visibleExams, selectedId]);

  const handleCategoryChange = (next: EcoCategory) => {
    setCategory(next);
    const list = next === 'all' ? ECOGRAFIAS_LIST : ECOGRAFIAS_LIST.filter((e) => e.category === next);
    if (list.length > 0 && !list.some((e) => e.id === selectedId)) {
      setSelectedId(list[0].id);
    }
  };

  return (
    <section id="ecografias" className="mm-section mm-section-forest">
      <div className="mm-wrap">
        <div className="mm-eco-head mm-reveal">
          <div>
            <span className="mm-eyebrow">Diagnóstico por imagem</span>
            <h2 className="mm-h2">
              Dez ecografias essenciais, com <em>clareza</em> e preço único.
            </h2>
            <p className="mm-lead">
              Realizadas exclusivamente na Unidade Ex-Combatentes de segunda a sábado, das 08h00 às
              18h00. Escolha o exame para ver o preparo exacto antes de marcar.
            </p>
          </div>

          <div className="mm-eco-price-callout" aria-label="Preço único de 10.000 Kz por exame">
            <span className="mm-eco-price-value">10.000 Kz</span>
            <span className="mm-eco-price-unit">por exame · Ex-Combatentes</span>
          </div>
        </div>

        <div className="mm-filter-bar" role="tablist" aria-label="Filtrar ecografias por área">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={category === tab.id}
              className={`mm-filter-pill ${category === tab.id ? 'is-active' : ''}`}
              onClick={() => handleCategoryChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mm-eco-grid mm-reveal">
          <div className="mm-eco-list" role="listbox" aria-label="Lista de ecografias disponíveis">
            {visibleExams.map((exam) => {
              const isSelected = activeExam.id === exam.id;
              return (
                <button
                  key={exam.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`mm-eco-item ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setSelectedId(exam.id)}
                >
                  <span className="mm-eco-item-name">{exam.name}</span>
                  <span className="mm-eco-item-desc">{exam.shortDesc}</span>
                </button>
              );
            })}
          </div>

          <aside className="mm-eco-detail" aria-live="polite">
            <span className="mm-eco-detail-zone">{activeExam.zone}</span>
            <h3 className="mm-eco-detail-title">{activeExam.name}</h3>
            <p className="mm-eco-detail-summary">{activeExam.shortDesc}.</p>

            <div className="mm-eco-specs">
              <div className="mm-eco-spec-box">
                <span className="mm-eco-spec-label">Tarifa oficial</span>
                <span className="mm-eco-spec-val">{activeExam.priceFormatted}</span>
              </div>
              <div className="mm-eco-spec-box">
                <span className="mm-eco-spec-label">Duração estimada</span>
                <span className="mm-eco-spec-val">
                  <Clock size={13} style={{ display: 'inline', marginRight: 6 }} aria-hidden="true" />
                  ~{activeExam.durationMin} min
                </span>
              </div>
            </div>

            <div className="mm-eco-prep">
              <div className="mm-eco-prep-title">
                <Info size={15} aria-hidden="true" />
                <span>Preparo recomendado: {activeExam.prepTag}</span>
              </div>
              <p>{activeExam.prepInstruction}</p>
            </div>

            <button
              type="button"
              className="mm-btn mm-btn-primary"
              onClick={() => onBookEco(activeExam.name)}
            >
              <span>Agendar {activeExam.name.toLowerCase()}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>

            <p className="mm-eco-footnote">
              <MapPin size={13} style={{ display: 'inline', marginRight: 5 }} aria-hidden="true" />
              Exclusivo na Unidade Ex-Combatentes. Para Doppler ou tiroide, confirme disponibilidade
              directamente pelo +244 937 980 762.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
};
