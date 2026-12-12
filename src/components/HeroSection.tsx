import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ECOGRAFIAS_LIST, SPECIALTIES_LIST } from '../data/clinicalCatalog';
import type { ClinicStatusTelemetry } from './Header';

interface HeroSectionProps {
  status: ClinicStatusTelemetry;
  onStartBooking: (selection: {
    consulta: string;
    ecografia: string;
    unidade: 'Unidade Ex-Combatentes' | 'Unidade Viana';
  }) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ status, onStartBooking }) => {
  const [mode, setMode] = useState<'ecografia' | 'consulta'>('ecografia');
  const [selectedEco, setSelectedEco] = useState<string>(ECOGRAFIAS_LIST[0].name);
  const [selectedArea, setSelectedArea] = useState<string>(SPECIALTIES_LIST[0].bookingValue);
  const [selectedUnit, setSelectedUnit] = useState<'Unidade Ex-Combatentes' | 'Unidade Viana'>(
    'Unidade Ex-Combatentes'
  );

  const anyOpen = status.exCombatentes.isOpen || status.viana.isOpen;

  const handleDockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'ecografia') {
      onStartBooking({
        consulta: 'Apenas Ecografia',
        ecografia: selectedEco,
        unidade: 'Unidade Ex-Combatentes',
      });
    } else {
      onStartBooking({
        consulta: selectedArea,
        ecografia: 'Nenhuma',
        unidade: selectedUnit,
      });
    }
  };

  return (
    <section id="inicio" className="mm-hero">
      <div className="mm-hero-media" aria-hidden="true">
        <img
          src="/assets/editorial/hero-sanctuary.jpg"
          alt=""
          width={1920}
          height={1080}
          fetchPriority="high"
        />
        <div className="mm-hero-scrim" />
      </div>

      <div className="mm-wrap mm-hero-content">
        <div className="mm-hero-upper">
          <div className="mm-hero-copy">
            <div className="mm-hero-location">
              <span className={`mm-live-dot ${anyOpen ? '' : 'is-closed'}`} aria-hidden="true" />
              <span>
                {anyOpen
                  ? `Atendimento aberto em Luanda · ${status.luandaTime}`
                  : `Ex-Combatentes & Viana · Luanda (${status.luandaTime})`}
              </span>
            </div>

            <h1 className="mm-hero-title">
              Cuidar do seu corpo com <em>escuta</em>, natureza e precisão.
            </h1>

            <p className="mm-hero-lead">
              Consultas de medicina natural com o Dr. Délcio Lourenço em Ex-Combatentes e Viana, e
              10 tipos de ecografia a 10.000 Kz com acompanhamento humano no mesmo dia.
            </p>
          </div>

          <a href="#dr-delcio" className="mm-hero-doctor-card">
            <picture>
              <source srcSet="/assets/team/dr-delcio-01-480.webp" type="image/webp" />
              <img
                src="/assets/team/dr-delcio-01.jpg"
                alt="Dr. Délcio Lourenço"
                className="mm-hero-doctor-avatar"
                width={58}
                height={58}
              />
            </picture>
            <div className="mm-hero-doctor-meta">
              <span className="mm-hero-doctor-name">Dr. Délcio Lourenço</span>
              <span className="mm-hero-doctor-role">Naturopata · Clínica Muana Milunga</span>
              <span className="mm-hero-doctor-price">Ecografias a 10.000 Kz · Ex-Combatentes</span>
            </div>
          </a>
        </div>

        <form className="mm-booking-dock" onSubmit={handleDockSubmit} aria-label="Marcação rápida">
          <div className="mm-dock-top">
            <div className="mm-dock-tabs" role="tablist" aria-label="Tipo de atendimento">
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'ecografia'}
                className={`mm-dock-tab ${mode === 'ecografia' ? 'is-active' : ''}`}
                onClick={() => {
                  setMode('ecografia');
                  setSelectedUnit('Unidade Ex-Combatentes');
                }}
              >
                Ecografia · 10.000 Kz
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'consulta'}
                className={`mm-dock-tab ${mode === 'consulta' ? 'is-active' : ''}`}
                onClick={() => setMode('consulta')}
              >
                Consulta com Dr. Délcio
              </button>
            </div>

            <div className="mm-dock-note">
              <CheckCircle2 size={15} color="#236B4E" aria-hidden="true" />
              <span>
                Confirmação rápida por <strong>WhatsApp</strong> com protocolo imediato
              </span>
            </div>
          </div>

          <div className="mm-dock-grid">
            {mode === 'ecografia' ? (
              <div className="mm-dock-field">
                <label htmlFor="hero-eco-select">Qual ecografia precisa realizar?</label>
                <select
                  id="hero-eco-select"
                  value={selectedEco}
                  onChange={(e) => setSelectedEco(e.target.value)}
                >
                  {ECOGRAFIAS_LIST.map((eco) => (
                    <option key={eco.id} value={eco.name}>
                      {eco.name} — {eco.priceFormatted}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="mm-dock-field">
                <label htmlFor="hero-area-select">Área de acompanhamento</label>
                <select
                  id="hero-area-select"
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                >
                  {SPECIALTIES_LIST.map((spec) => (
                    <option key={spec.id} value={spec.bookingValue}>
                      {spec.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="mm-dock-field">
              <label htmlFor="hero-unit-select">Unidade em Luanda</label>
              <select
                id="hero-unit-select"
                value={mode === 'ecografia' ? 'Unidade Ex-Combatentes' : selectedUnit}
                disabled={mode === 'ecografia'}
                onChange={(e) =>
                  setSelectedUnit(e.target.value as 'Unidade Ex-Combatentes' | 'Unidade Viana')
                }
              >
                <option value="Unidade Ex-Combatentes">
                  Ex-Combatentes (Seg–Sáb 08h–18h)
                </option>
                {mode === 'consulta' && (
                  <option value="Unidade Viana">Viana (Seg–Sex 08h–16h · Sáb 08h–12h)</option>
                )}
              </select>
            </div>

            <button type="submit" className="mm-btn mm-btn-primary mm-dock-submit">
              <span>Reservar vaga</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
