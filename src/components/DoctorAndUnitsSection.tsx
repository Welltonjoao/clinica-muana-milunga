import React, { useState } from 'react';
import { ArrowRight, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { DR_DELCIO_PHOTOS } from '../data/clinicalCatalog';
import type { ClinicStatusTelemetry } from './Header';

interface DoctorAndUnitsSectionProps {
  status: ClinicStatusTelemetry;
  onSelectUnit: (unit: 'Unidade Ex-Combatentes' | 'Unidade Viana') => void;
}

export const DoctorAndUnitsSection: React.FC<DoctorAndUnitsSectionProps> = ({
  status,
  onSelectUnit,
}) => {
  const [photoIdx, setPhotoIdx] = useState<number>(0);
  const currentPhoto = DR_DELCIO_PHOTOS[photoIdx] || DR_DELCIO_PHOTOS[0];

  return (
    <>
      <section id="dr-delcio" className="mm-section mm-section-ivory">
        <div className="mm-wrap">
          <div className="mm-doctor-grid mm-reveal">
            <div className="mm-doctor-stage">
              <div className="mm-doctor-portrait">
                <picture>
                  <source srcSet={currentPhoto.webp} type="image/webp" />
                  <img
                    src={currentPhoto.jpg}
                    alt={currentPhoto.alt}
                    width={960}
                    height={1152}
                    loading="lazy"
                  />
                </picture>
                <div className="mm-doctor-caption">
                  <strong>{currentPhoto.title}</strong>
                  <span>{currentPhoto.contextTag}</span>
                </div>
              </div>

              <div className="mm-doctor-thumbs" role="tablist" aria-label="Fotografias oficiais do Dr. Délcio Lourenço">
                {DR_DELCIO_PHOTOS.map((photo) => (
                  <button
                    key={photo.idx}
                    type="button"
                    role="tab"
                    aria-selected={photoIdx === photo.idx}
                    aria-label={photo.title}
                    className={`mm-doctor-thumb ${photoIdx === photo.idx ? 'is-active' : ''}`}
                    onClick={() => setPhotoIdx(photo.idx)}
                  >
                    <picture>
                      <source srcSet={photo.thumb} type="image/webp" />
                      <img src={photo.jpg} alt={photo.alt} width={160} height={160} loading="lazy" />
                    </picture>
                  </button>
                ))}
              </div>
            </div>

            <div className="mm-doctor-story">
              <div>
                <span className="mm-eyebrow">Direcção Clínica</span>
                <h2 className="mm-h2">
                  Dr. Délcio Lourenço, o <em>Naturopata do Povo</em>.
                </h2>
              </div>

              <p className="mm-lead">
                Conhecido pela proximidade com os pacientes em Luanda, o Dr. Délcio Lourenço conduz
                consultas presenciais sem pressa, unindo fitoterapia aplicada, escuta humana e
                acompanhamento preventivo acessível.
              </p>

              <blockquote className="mm-doctor-quote">
                “Antes de prescrever qualquer cuidado natural, é preciso escutar a pessoa por
                inteiro e dar-lhe clareza sobre o que o corpo está a pedir.”
              </blockquote>

              <p style={{ margin: 0, color: 'var(--ink-secondary)', fontSize: 15 }}>
                O acompanhamento naturopático da Clínica Muana Milunga é ético, transparente e
                complementar, sem promessas milagrosas e nunca substituindo atendimentos de
                emergência hospitalar.
              </p>

              <div className="mm-campaigns" aria-label="Campanhas sazonais de sensibilização">
                <span className="mm-campaign-pill">Setembro Amarelo · Escuta & Bem-Estar</span>
                <span className="mm-campaign-pill">Outubro Rosa · Saúde Feminina</span>
                <span className="mm-campaign-pill">Novembro Azul · Saúde Masculina</span>
              </div>

              <div style={{ paddingTop: 6 }}>
                <button
                  type="button"
                  className="mm-btn mm-btn-primary"
                  onClick={() => onSelectUnit('Unidade Ex-Combatentes')}
                >
                  <span>Agendar consulta com o Dr. Délcio</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="unidades" className="mm-section mm-section-warm">
        <div className="mm-wrap">
          <div className="mm-units-head mm-reveal">
            <div>
              <span className="mm-eyebrow">Onde estamos em Luanda</span>
              <h2 className="mm-h2">
                Duas unidades confirmadas para o seu <em>conforto</em>.
              </h2>
            </div>
            <div className="mm-wat-clock">
              Hora local de Luanda: {status.luandaTime} WAT
            </div>
          </div>

          <div className="mm-units-grid mm-reveal">
            <article className="mm-unit-card is-flagship">
              <div>
                <div className="mm-unit-top">
                  <span className="mm-status-pill">
                    <span
                      className={`mm-live-dot ${status.exCombatentes.isOpen ? '' : 'is-closed'}`}
                      aria-hidden="true"
                    />
                    {status.exCombatentes.isOpen ? 'Aberta agora' : 'Consulte horário'}
                  </span>
                  <span style={{ fontSize: 12.5, color: 'var(--accent-gold-bright)', fontWeight: 600 }}>
                    Consultas + Ecografias
                  </span>
                </div>

                <h3 className="mm-unit-name">Unidade Ex-Combatentes</h3>
                <p className="mm-unit-desc">
                  Sede principal em Luanda equipada para consultas de medicina natural e todos os 10
                  exames de ecografia a 10.000 Kz.
                </p>

                <div className="mm-unit-facts">
                  <div className="mm-unit-fact">
                    <Clock size={16} color="#E0AD5C" aria-hidden="true" />
                    <span>Segunda a Sábado: 08h00 às 18h00</span>
                  </div>
                  <div className="mm-unit-fact">
                    <MapPin size={16} color="#E0AD5C" aria-hidden="true" />
                    <span>Plus Code: 57J2+GRW, Luanda, Angola</span>
                  </div>
                  <div className="mm-unit-fact">
                    <ShieldCheck size={16} color="#E0AD5C" aria-hidden="true" />
                    <span>Exclusiva para realização de ecografias (10.000 Kz)</span>
                  </div>
                </div>
              </div>

              <div className="mm-unit-actions">
                <button
                  type="button"
                  className="mm-btn mm-btn-primary"
                  onClick={() => onSelectUnit('Unidade Ex-Combatentes')}
                >
                  <span>Marcar em Ex-Combatentes</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=57J2%2BGRW+Luanda+Angola"
                  target="_blank"
                  rel="noreferrer"
                  className="mm-btn mm-btn-ghost-light"
                >
                  Abrir no mapa
                </a>
              </div>
            </article>

            <article className="mm-unit-card">
              <div>
                <div className="mm-unit-top">
                  <span className="mm-status-pill">
                    <span
                      className={`mm-live-dot ${status.viana.isOpen ? '' : 'is-closed'}`}
                      aria-hidden="true"
                    />
                    {status.viana.isOpen ? 'Aberta agora' : 'Consulte horário'}
                  </span>
                  <span style={{ fontSize: 12.5, color: 'var(--ink-secondary)', fontWeight: 600 }}>
                    Apenas Consultas
                  </span>
                </div>

                <h3 className="mm-unit-name">Unidade Viana</h3>
                <p className="mm-unit-desc">
                  Posto de atendimento focado em consultas presenciais de medicina natural e
                  acompanhamento contínuo na zona de Viana.
                </p>

                <div className="mm-unit-facts">
                  <div className="mm-unit-fact">
                    <Clock size={16} color="#B85A34" aria-hidden="true" />
                    <span>Segunda a Sexta: 08h00 às 16h00 · Sábado: 08h00 às 12h00</span>
                  </div>
                  <div className="mm-unit-fact">
                    <MapPin size={16} color="#B85A34" aria-hidden="true" />
                    <span>Viana, Luanda · Confirmação de referência no WhatsApp</span>
                  </div>
                  <div className="mm-unit-fact">
                    <ShieldCheck size={16} color="#B85A34" aria-hidden="true" />
                    <span>Não realiza ecografias (exames encaminhados a Ex-Combatentes)</span>
                  </div>
                </div>
              </div>

              <div className="mm-unit-actions">
                <button
                  type="button"
                  className="mm-btn mm-btn-forest"
                  onClick={() => onSelectUnit('Unidade Viana')}
                >
                  <span>Marcar consulta em Viana</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
};
