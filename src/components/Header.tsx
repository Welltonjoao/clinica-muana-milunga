import React, { useEffect, useState } from 'react';
import { Calendar, Menu, Moon, Phone, Sparkles, Sun, X } from 'lucide-react';
import { MuanaMilungaMark } from './BrandMark';

export interface ClinicStatusTelemetry {
  luandaTime: string;
  activeCampaign: string;
  exCombatentes: {
    isOpen: boolean;
    scheduleToday: string;
    badge: string;
  };
  viana: {
    isOpen: boolean;
    scheduleToday: string;
    badge: string;
  };
}

export type ThemeMode = 'light' | 'dark';

interface HeaderProps {
  status: ClinicStatusTelemetry;
  theme: ThemeMode;
  reducedMotion: boolean;
  onToggleTheme: () => void;
  onToggleMotion: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  status,
  theme,
  reducedMotion,
  onToggleTheme,
  onToggleMotion,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#ecografias', label: 'Ecografias' },
    { href: '#especialidades', label: 'Especialidades' },
    { href: '#equipa', label: 'Dr. Délcio' },
    { href: '#unidades', label: 'Unidades' },
    { href: '#faq', label: 'Dúvidas' },
  ];

  return (
    <>
      <header className={`mm-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="mm-wrap mm-header-inner">
          <a
            href="#topo"
            className="mm-brand"
            aria-label="Clínica Muana Milunga — Consultório de Medicina Natural"
          >
            <MuanaMilungaMark size={42} variant="color" />
            <span className="mm-brand-copy">
              <span className="mm-brand-name">Muana Milunga</span>
              <span className="mm-brand-sub">Consultório de Medicina Natural</span>
            </span>
          </a>

          <nav className="mm-nav" aria-label="Navegação principal">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="mm-nav-link">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="mm-header-actions">
            <a
              href="#unidades"
              className="mm-status-pill mm-desktop-only"
              title={`Horário Ex-Combatentes hoje: ${status.exCombatentes.scheduleToday}`}
            >
              <span
                className={`mm-status-dot ${status.exCombatentes.isOpen ? 'is-open' : ''}`}
                aria-hidden="true"
              />
              <span className="mm-mono">{status.exCombatentes.badge}</span>
            </a>

            <button
              type="button"
              className="mm-icon-btn"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
              title={theme === 'dark' ? 'Modo claro (Linho Quente)' : 'Modo escuro (Verde Obsidiana)'}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <a href="#agendar" className="mm-btn mm-btn--primary mm-header-cta">
              <Calendar size={15} />
              <span>Agendar agora</span>
            </a>

            <button
              type="button"
              className="mm-icon-btn mm-mobile-only"
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={drawerOpen}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="mm-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Menu Clínica Muana Milunga"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div className="mm-drawer">
            <div className="mm-drawer-head">
              <div className="mm-brand">
                <MuanaMilungaMark size={36} variant="color" />
                <span className="mm-brand-copy">
                  <span className="mm-brand-name">Muana Milunga</span>
                  <span className="mm-brand-sub">Luanda · Angola</span>
                </span>
              </div>
              <button
                type="button"
                className="mm-icon-btn"
                onClick={() => setDrawerOpen(false)}
                aria-label="Fechar menu"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mm-drawer-telemetry mm-mono">
              <span
                className={`mm-status-dot ${status.exCombatentes.isOpen ? 'is-open' : ''}`}
              />
              <span>{status.exCombatentes.badge}</span>
            </div>

            <nav className="mm-drawer-links" aria-label="Menu móvel">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="mm-drawer-link"
                  onClick={() => setDrawerOpen(false)}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="/design-system.html"
                className="mm-drawer-link"
                onClick={() => setDrawerOpen(false)}
              >
                Design System (v2.0)
              </a>
            </nav>

            <div className="mm-drawer-prefs">
              <button
                type="button"
                className="mm-chip-btn"
                onClick={onToggleMotion}
              >
                <Sparkles size={14} />
                <span>{reducedMotion ? 'Ativar animações 3D' : 'Reduzir movimento'}</span>
              </button>
            </div>

            <div className="mm-drawer-foot">
              <a
                href="#agendar"
                className="mm-btn mm-btn--primary mm-btn--full"
                onClick={() => setDrawerOpen(false)}
              >
                Marcar consulta ou ecografia
              </a>
              <a href="tel:+244937980762" className="mm-btn mm-btn--outline mm-btn--full">
                <Phone size={15} />
                <span className="mm-mono">+244 937 980 762</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
