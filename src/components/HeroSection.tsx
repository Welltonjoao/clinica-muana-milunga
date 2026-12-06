import React from 'react';
import { ArrowRight, CheckCircle2, MapPin, PhoneCall, Stethoscope } from 'lucide-react';
import { MuanaMilungaMark } from './BrandMark';
import type { ClinicStatusTelemetry } from './Header';

interface HeroSectionProps {
  status: ClinicStatusTelemetry;
  onQuickSelectEco: (examName: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ status, onQuickSelectEco }) => {
  return (
    <section id="topo" className="mm-hero" aria-label="Apresentação Clínica Muana Milunga">
      {/* Subtle Architectural Botanical Watermark */}
      <div className="mm-hero-watermark" aria-hidden="true">
        <MuanaMilungaMark size={540} variant="light" />
      </div>

      <div className="mm-wrap mm-hero-inner">
        <div className="mm-hero-grid">
          <div className="mm-hero-copy">
            <div className="mm-hero-badges">
              <span className="mm-eyebrow-pill">
                <Stethoscope size={13} />
                <span>Luanda, Angola · Medicina Natural &amp; Diagnóstico</span>
              </span>
              <span className="mm-campaign-tag mm-mono">{status.activeCampaign}</span>
            </div>

            <h1 className="mm-hero-title">
              Cuidado natural próximo e <em>ecografia acessível</em> perto de si.
            </h1>

            <p className="mm-hero-lead">
              Acompanhamento individualizado em medicina natural e naturopatia com o{' '}
              <strong>Dr. Délcio Lourenço</strong> nas unidades <strong>Ex-Combatentes</strong> e{' '}
              <strong>Viana</strong> — com 10 exames de ecografia a{' '}
              <strong className="mm-mono">10.000 Kz</strong> na unidade Ex-Combatentes.
            </p>

            <div className="mm-hero-actions">
              <a href="#agendar" className="mm-btn mm-btn--accent mm-btn--lg">
                <span>Marcar consulta ou ecografia</span>
                <ArrowRight size={17} />
              </a>
              <button
                type="button"
                className="mm-btn mm-btn--hero-ghost mm-btn--lg"
                onClick={() => onQuickSelectEco('Ecografia pélvica')}
              >
                <span>Ecografias · 10.000 Kz</span>
              </button>
            </div>

            {/* Live Real-Time Unit Status Strip */}
            <div className="mm-hero-live-units" aria-label="Estado actual das duas unidades em Luanda">
              <div className="mm-live-unit-chip">
                <span
                  className={`mm-status-dot ${status.exCombatentes.isOpen ? 'is-open' : ''}`}
                  aria-hidden="true"
                />
                <div>
                  <strong>Ex-Combatentes</strong>
                  <span className="mm-mono">
                    {status.exCombatentes.scheduleToday} · Consultas + Ecografias
                  </span>
                </div>
              </div>
              <div className="mm-live-unit-chip">
                <span
                  className={`mm-status-dot ${status.viana.isOpen ? 'is-open' : ''}`}
                  aria-hidden="true"
                />
                <div>
                  <strong>Unidade Viana</strong>
                  <span className="mm-mono">
                    {status.viana.scheduleToday} · Consultas Naturais
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Official Real Portrait of Dr. Délcio Lourenço in Asymmetric Leaf Arch */}
          <figure className="mm-hero-portrait">
            <div className="mm-portrait-frame">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/assets/team/dr-delcio-01-480.webp 480w, /assets/team/dr-delcio-01.webp 900w"
                  sizes="(max-width: 920px) 92vw, 430px"
                />
                <img
                  src="/assets/team/dr-delcio-01.jpg"
                  alt="Dr. Délcio Lourenço em bata branca oficial bordada da Clínica Muana Milunga"
                  fetchPriority="high"
                  width={900}
                  height={1468}
                />
              </picture>
              <div className="mm-portrait-badge">
                <CheckCircle2 size={13} />
                <span>Fotografia real · Oficial</span>
              </div>
            </div>

            <figcaption className="mm-portrait-caption">
              <div>
                <strong>Dr. Délcio Lourenço</strong>
                <span>Naturopata · Rosto oficial da Clínica Muana Milunga</span>
              </div>
              <span className="mm-mono mm-portrait-tag">LUANDA</span>
            </figcaption>
          </figure>
        </div>

        {/* Confirmed Key Institutional Facts */}
        <div className="mm-hero-kpis" aria-label="Informações confirmadas da clínica">
          <div className="mm-kpi-card">
            <strong className="mm-mono">10.000 Kz</strong>
            <span>Preço confirmado por exame · 10 tipos de ecografia em Ex-Combatentes</span>
          </div>
          <div className="mm-kpi-card">
            <strong>
              <MapPin size={16} /> 2 Unidades Confirmadas
            </strong>
            <span>Ex-Combatentes (Seg–Sáb 08h–18h) e Viana (Seg–Sex 08h–16h, Sáb 08h–12h)</span>
          </div>
          <div className="mm-kpi-card">
            <a href="tel:+244937980762" className="mm-kpi-phone mm-mono">
              <PhoneCall size={16} /> +244 937 980 762
            </a>
            <span>Atendimento telefónico directo, WhatsApp e linha +244 942 402 781</span>
          </div>
        </div>
      </div>
    </section>
  );
};
