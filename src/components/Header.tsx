import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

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

interface HeaderProps {
  onQuickBook: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onQuickBook }) => {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      <header className={`mm-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="mm-wrap mm-header-inner">
          <a href="#inicio" className="mm-brand" aria-label="Clínica Muana Milunga — Início">
            <span className="mm-brand-mark">
              <BrandMark size={26} />
            </span>
            <span className="mm-brand-text">
              <span className="mm-brand-name">Muana Milunga</span>
              <span className="mm-brand-sub">Medicina Natural · Luanda</span>
            </span>
          </a>

          <nav className="mm-nav" aria-label="Navegação principal">
            <a href="#ecografias">Ecografias</a>
            <a href="#especialidades">Especialidades</a>
            <a href="#dr-delcio">Dr. Délcio</a>
            <a href="#unidades">Unidades</a>
          </nav>

          <div className="mm-header-actions">
            <a href="tel:+244937980762" className="mm-header-phone">
              <Phone size={14} aria-hidden="true" />
              <span>937 980 762</span>
            </a>

            <button
              type="button"
              className="mm-btn mm-btn-primary mm-btn-sm"
              onClick={onQuickBook}
            >
              Marcar agora
            </button>

            <button
              type="button"
              className="mm-menu-btn"
              aria-label="Abrir menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="mm-drawer" role="dialog" aria-modal="true" aria-label="Menu de navegação">
          <div className="mm-drawer-top">
            <span className="mm-brand">
              <span className="mm-brand-mark">
                <BrandMark size={26} />
              </span>
              <span className="mm-brand-text">
                <span className="mm-brand-name">Muana Milunga</span>
                <span className="mm-brand-sub">Medicina Natural · Luanda</span>
              </span>
            </span>
            <button
              type="button"
              className="mm-drawer-close"
              aria-label="Fechar menu"
              onClick={() => setDrawerOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          <nav className="mm-drawer-links">
            <a href="#ecografias" onClick={() => setDrawerOpen(false)}>
              Ecografias (10.000 Kz)
            </a>
            <a href="#especialidades" onClick={() => setDrawerOpen(false)}>
              Especialidades
            </a>
            <a href="#dr-delcio" onClick={() => setDrawerOpen(false)}>
              Dr. Délcio Lourenço
            </a>
            <a href="#unidades" onClick={() => setDrawerOpen(false)}>
              Unidades em Luanda
            </a>
          </nav>

          <div className="mm-drawer-foot">
            <button
              type="button"
              className="mm-btn mm-btn-primary"
              onClick={() => {
                setDrawerOpen(false);
                onQuickBook();
              }}
            >
              Reservar vaga agora
            </button>
            <a href="tel:+244937980762" className="mm-btn mm-btn-ghost-light">
              <Phone size={15} />
              <span>Ligar: +244 937 980 762</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};
