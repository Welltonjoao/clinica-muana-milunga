import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { TopoLines } from './BrandMark';
import { SPECIALTIES_LIST } from '../data/clinicalCatalog';
import type { ClinicStatusTelemetry } from './Header';

interface HeroSectionProps {
  status: ClinicStatusTelemetry;
}

const MARQUEE = SPECIALTIES_LIST.flatMap((s) => s.conditions).slice(0, 18);

export const HeroSection: React.FC<HeroSectionProps> = ({ status }) => {
  return (
    <section id="topo" className="mm-hero" aria-label="Clínica Muana Milunga">
      <TopoLines className="mm-hero-topo" />

      <div className="mm-wrap mm-hero-grid">
        <div className="mm-hero-copy">
          <p className="mm-hero-kicker">
            <span className="mm-kicker-line" />
            Consultório de Medicina Natural · Luanda
          </p>

          <h1 className="mm-hero-title">
            Cuidar com <em>raiz</em>,<br />
            escutar com <em>tempo</em>.
          </h1>

          <p className="mm-hero-lead">
            Acompanhamento naturopático com o <strong>Dr. Délcio Lourenço</strong> e ecografias a{' '}
            <strong className="mm-mono">10.000 Kz</strong> — nas unidades Ex-Combatentes e Viana.
          </p>

          <div className="mm-hero-actions">
            <a href="#agendar" className="mm-btn mm-btn--accent mm-btn--lg">
              <span>Marcar consulta ou ecografia</span>
              <ArrowRight size={17} />
            </a>
            <a href="#ecografias" className="mm-link-arrow">
              <span>Ver as 10 ecografias</span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          <dl className="mm-hero-facts">
            <div>
              <dt>Ex-Combatentes</dt>
              <dd className="mm-mono">
                <span className={`mm-status-dot ${status.exCombatentes.isOpen ? 'is-open' : ''}`} />
                Seg–Sáb · 08h–18h
              </dd>
            </div>
            <div>
              <dt>Viana</dt>
              <dd className="mm-mono">
                <span className={`mm-status-dot ${status.viana.isOpen ? 'is-open' : ''}`} />
                Seg–Sex 08h–16h · Sáb 08h–12h
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd className="mm-mono">+244 937 980 762</dd>
            </div>
          </dl>
        </div>

        <figure className="mm-hero-visual">
          <div className="mm-hero-leaf" aria-hidden="true" />
          <div className="mm-hero-arch">
            <picture>
              <source
                type="image/webp"
                srcSet="/assets/team/dr-delcio-01-480.webp 480w, /assets/team/dr-delcio-01.webp 900w"
                sizes="(max-width: 920px) 86vw, 440px"
              />
              <img
                src="/assets/team/dr-delcio-01.jpg"
                alt="Dr. Délcio Lourenço em bata branca oficial bordada da Clínica Muana Milunga"
                fetchPriority="high"
                width={900}
                height={1468}
              />
            </picture>
          </div>

          <svg className="mm-hero-seal" viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <path id="mm-seal-path" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
            </defs>
            <text>
              <textPath href="#mm-seal-path" startOffset="0">
                ECOGRAFIA · 10.000 KZ · EX-COMBATENTES ·
              </textPath>
            </text>
            <circle cx="60" cy="60" r="26" />
            <text className="mm-seal-core" x="60" y="58" textAnchor="middle">
              10
            </text>
            <text className="mm-seal-sub" x="60" y="72" textAnchor="middle">
              mil Kz
            </text>
          </svg>

          <figcaption className="mm-hero-nameplate">
            <strong>Dr. Délcio Lourenço</strong>
            <span>Naturopata · «Naturopata do Povo»</span>
          </figcaption>
        </figure>
      </div>

      <div className="mm-marquee" aria-hidden="true">
        <div className="mm-marquee-track">
          {[...MARQUEE, ...MARQUEE].map((c, i) => (
            <span key={i} className="mm-marquee-item">
              {c}
              <i />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
