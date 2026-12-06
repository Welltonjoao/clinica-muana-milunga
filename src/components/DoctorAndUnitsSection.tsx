import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  HeartHandshake,
  MapPin,
  Phone,
  Stethoscope,
} from 'lucide-react';
import { DR_DELCIO_PHOTOS } from '../data/clinicalCatalog';
import type { ClinicStatusTelemetry } from './Header';

interface DoctorAndUnitsSectionProps {
  status: ClinicStatusTelemetry;
  onSelectUnit: (unitName: 'Unidade Ex-Combatentes' | 'Unidade Viana') => void;
}

export const DoctorAndUnitsSection: React.FC<DoctorAndUnitsSectionProps> = ({
  status,
  onSelectUnit,
}) => {
  const [photoIdx, setPhotoIdx] = useState<number>(1);
  const currentPhoto = DR_DELCIO_PHOTOS[photoIdx] || DR_DELCIO_PHOTOS[0];

  return (
    <>
      {/* 03 · O PROFISSIONAL: DR. DÉLCIO LOURENÇO (5 REAL OFFICIAL PHOTOS) */}
      <section id="equipa" className="mm-section mm-section--tinted">
        <div className="mm-wrap">
          <div className="mm-doctor-grid">
            <div className="mm-doctor-gallery">
              <figure className="mm-doctor-stage">
                <div className="mm-doctor-frame">
                  <img
                    key={currentPhoto.webp}
                    src={currentPhoto.webp}
                    alt={currentPhoto.alt}
                    loading="lazy"
                    width={900}
                    height={1351}
                    className="mm-doctor-img"
                  />
                  <span className="mm-real-photo-pill">
                    <CheckCircle2 size={13} /> Fotografia real · Registo {currentPhoto.num}/05
                  </span>
                </div>
                <figcaption className="mm-doctor-caption">
                  <span className="mm-mono mm-doctor-ctx">{currentPhoto.contextTag}</span>
                  <strong>{currentPhoto.title}</strong>
                  <p>{currentPhoto.description}</p>
                </figcaption>
              </figure>

              <div
                className="mm-doctor-thumbs"
                role="group"
                aria-label="5 fotografias reais oficiais do Dr. Délcio Lourenço"
              >
                {DR_DELCIO_PHOTOS.map((p) => (
                  <button
                    key={p.idx}
                    type="button"
                    className={`mm-thumb-btn ${photoIdx === p.idx ? 'is-active' : ''}`}
                    aria-pressed={photoIdx === p.idx}
                    aria-label={`Ver registo ${p.num}: ${p.title}`}
                    onClick={() => setPhotoIdx(p.idx)}
                  >
                    <img src={p.thumb} alt={p.alt} loading="lazy" />
                    <span className="mm-mono mm-thumb-num">{p.num}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mm-doctor-bio">
              <span className="mm-eyebrow">Profissional em Destaque · Rosto Oficial</span>
              <h2 className="mm-h2 mm-doctor-name">Dr. Délcio Lourenço</h2>
              <p className="mm-doctor-role">
                Naturopata · Conhecido publicamente como «Naturopata do Povo»
              </p>

              <p className="mm-body-copy">
                Referência central da{' '}
                <strong>Clínica Muana Milunga — Consultório de Medicina Natural</strong>, o Dr.
                Délcio Lourenço constrói em Luanda uma prática clínica assente na escuta paciente, na
                linguagem acessível e no acompanhamento próximo em saúde masculina, feminina,
                digestiva, vascular e metabólica.
              </p>

              <p className="mm-body-copy">
                Na galeria interactiva ao lado encontra os{' '}
                <strong>5 registos fotográficos reais oficiais</strong> do Dr. Délcio Lourenço —
                único profissional apresentado nesta secção, mantendo total rigor editorial sem
                rostos fictícios nem membros inventados.
              </p>

              <p className="mm-rigor-note">
                Nota de rigor institucional: títulos académicos detalhados ou números de cédula
                apenas são publicados mediante validação documental directa pela administração.
              </p>

              <div className="mm-pillars-grid">
                <div className="mm-pillar-card">
                  <strong>Proximidade</strong>
                  <span>Escuta sem pressa e diálogo claro com cada família em Luanda.</span>
                </div>
                <div className="mm-pillar-card">
                  <strong>Clareza</strong>
                  <span>Ecografias com valor explícito de 10.000 Kz e confirmação prévia.</span>
                </div>
                <div className="mm-pillar-card">
                  <strong>Prevenção</strong>
                  <span>Acções educativas contínuas em saúde íntima, metabólica e emocional.</span>
                </div>
              </div>

              <div className="mm-hero-actions">
                <a href="#agendar" className="mm-btn mm-btn--primary">
                  <span>Agendar acompanhamento</span>
                  <ArrowRight size={16} />
                </a>
                <a href="tel:+244937980762" className="mm-btn mm-btn--outline">
                  <Phone size={15} />
                  <span className="mm-mono">+244 937 980 762</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 · UNIDADES CONFIRMADAS EM LUANDA & CAMPANHAS SAZONAIS */}
      <section id="unidades" className="mm-section">
        <div className="mm-wrap">
          <div className="mm-section-head mm-split-head">
            <div>
              <span className="mm-eyebrow">Localizações &amp; Horários Confirmados</span>
              <h2 className="mm-h2">Duas unidades em Luanda ao seu dispor.</h2>
            </div>
            <p className="mm-lead">
              Publicamos exclusivamente as unidades e horários validados no canal oficial da
              clínica. Verifique o estado em tempo real abaixo antes da sua deslocação.
            </p>
          </div>

          <div className="mm-units-grid">
            {/* UNIDADE EX-COMBATENTES */}
            <article className="mm-unit-card mm-unit-card--primary">
              <div className="mm-unit-top">
                <div className="mm-unit-badges">
                  <span className="mm-unit-tag mm-unit-tag--eco">
                    Consultas + Ecografias (10.000 Kz)
                  </span>
                  <span className="mm-unit-live mm-mono">
                    <span
                      className={`mm-status-dot ${status.exCombatentes.isOpen ? 'is-open' : ''}`}
                    />
                    {status.exCombatentes.isOpen ? 'Aberta agora' : 'Encerrada agora'}
                  </span>
                </div>

                <h3>Unidade Ex-Combatentes</h3>

                <ul className="mm-unit-facts">
                  <li>
                    <Clock size={17} />
                    <div>
                      <strong>Horário confirmado</strong>
                      <span className="mm-mono">Segunda-feira a sábado · 08h00 às 18h00</span>
                    </div>
                  </li>
                  <li>
                    <Stethoscope size={17} />
                    <div>
                      <strong>Exclusividade de ecografia</strong>
                      <span>
                        Única unidade confirmada para realização dos 10 exames de ecografia a
                        10.000 Kz.
                      </span>
                    </div>
                  </li>
                  <li>
                    <MapPin size={17} />
                    <div>
                      <strong>Referência Google Maps</strong>
                      <span>
                        <code className="mm-mono">57J2+GRW, Luanda, Angola</code> (Clínica Muana
                        Milunga Naturo · indicações exactas enviadas na confirmação).
                      </span>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mm-unit-actions">
                <button
                  type="button"
                  className="mm-btn mm-btn--accent"
                  onClick={() => onSelectUnit('Unidade Ex-Combatentes')}
                >
                  <span>Agendar em Ex-Combatentes</span>
                  <ArrowRight size={15} />
                </button>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=57J2%2BGRW%2C+Luanda%2C+Angola"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mm-btn mm-btn--outline"
                >
                  <span>Google Maps</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </article>

            {/* UNIDADE VIANA */}
            <article className="mm-unit-card">
              <div className="mm-unit-top">
                <div className="mm-unit-badges">
                  <span className="mm-unit-tag">Consultas &amp; Acompanhamento</span>
                  <span className="mm-unit-live mm-mono">
                    <span className={`mm-status-dot ${status.viana.isOpen ? 'is-open' : ''}`} />
                    {status.viana.isOpen ? 'Aberta agora' : 'Encerrada agora'}
                  </span>
                </div>

                <h3>Unidade Viana</h3>

                <ul className="mm-unit-facts">
                  <li>
                    <Clock size={17} />
                    <div>
                      <strong>Horário confirmado</strong>
                      <span className="mm-mono">
                        Segunda a sexta · 08h00 às 16h00 | Sábado · 08h00 às 12h00
                      </span>
                    </div>
                  </li>
                  <li>
                    <HeartHandshake size={17} />
                    <div>
                      <strong>Atendimento disponível</strong>
                      <span>
                        Consultas de medicina natural e naturopatia. Para realizar ecografia,
                        seleccione a Unidade Ex-Combatentes.
                      </span>
                    </div>
                  </li>
                  <li>
                    <MapPin size={17} />
                    <div>
                      <strong>Localização em Viana</strong>
                      <span>
                        Viana, Luanda · ponto de referência exacto confirmado pela equipa na
                        marcação por telefone ou WhatsApp.
                      </span>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mm-unit-actions">
                <button
                  type="button"
                  className="mm-btn mm-btn--primary"
                  onClick={() => onSelectUnit('Unidade Viana')}
                >
                  <span>Agendar em Viana</span>
                  <ArrowRight size={15} />
                </button>
                <a href="tel:+244937980762" className="mm-btn mm-btn--outline">
                  <Phone size={14} />
                  <span>Confirmar morada</span>
                </a>
              </div>
            </article>
          </div>

          {/* Seasonal Awareness Strip */}
          <div className="mm-campaigns-bar" aria-label="Campanhas sazonais de prevenção">
            <div>
              <strong>Acções sazonais de sensibilização comunitária em Luanda</strong>
              <span>
                A Clínica Muana Milunga promove iniciativas educativas ao longo do ano; confirme
                campanhas vigentes directamente com a recepção.
              </span>
            </div>
            <div className="mm-campaign-chips">
              <span className="mm-camp-chip mm-camp-chip--yellow">Setembro Amarelo</span>
              <span className="mm-camp-chip mm-camp-chip--pink">Outubro Rosa</span>
              <span className="mm-camp-chip mm-camp-chip--blue">Novembro Azul</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
