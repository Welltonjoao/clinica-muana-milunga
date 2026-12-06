import React, { useCallback, useEffect, useState } from 'react';
import { BotanicalPreloader } from './components/BrandMark';
import { Header, type ClinicStatusTelemetry, type ThemeMode } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { UltrasoundStudioSection } from './components/UltrasoundStudioSection';
import { Specialties3DSection } from './components/Specialties3DSection';
import { DoctorAndUnitsSection } from './components/DoctorAndUnitsSection';
import { BookingAndFooterSection, type BookingDraft } from './components/BookingAndFooterSection';

function computeClientStatusFallback(): ClinicStatusTelemetry {
  const now = new Date();
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60_000;
  const luanda = new Date(utcMs + 3600_000);
  const day = luanda.getDay();
  const month = luanda.getMonth() + 1;
  const mins = luanda.getHours() * 60 + luanda.getMinutes();

  const exOpen = day >= 1 && day <= 6 && mins >= 480 && mins < 1080;
  const vianaClose = day === 6 ? 720 : 960;
  const vianaOpen = day >= 1 && day <= 6 && mins >= 480 && mins < vianaClose;

  let activeCampaign = 'Prevenção & Rastreio Ecográfico Acessível';
  if (month === 9) activeCampaign = 'Setembro Amarelo · Bem-Estar & Escuta';
  else if (month === 10) activeCampaign = 'Outubro Rosa · Saúde Feminina';
  else if (month === 11) activeCampaign = 'Novembro Azul · Saúde Masculina';

  return {
    luandaTime: `${String(luanda.getHours()).padStart(2, '0')}:${String(luanda.getMinutes()).padStart(2, '0')}`,
    activeCampaign,
    exCombatentes: {
      isOpen: exOpen,
      scheduleToday: day === 0 ? 'Encerrada ao domingo' : '08h00 às 18h00',
      badge: exOpen ? 'Ex-Combatentes · Aberta' : 'Ex-Combatentes · Seg–Sáb 08h–18h',
    },
    viana: {
      isOpen: vianaOpen,
      scheduleToday:
        day === 0 ? 'Encerrada ao domingo' : day === 6 ? '08h00 às 12h00' : '08h00 às 16h00',
      badge: vianaOpen ? 'Viana · Aberta agora' : 'Viana · Seg–Sáb',
    },
  };
}

export const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = window.localStorage.getItem('mm-color-scheme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const [reducedMotion, setReducedMotion] = useState<boolean>(
    () => window.localStorage.getItem('mm-motion') === 'reduced'
  );
  const [preloaderVisible, setPreloaderVisible] = useState<boolean>(true);
  const [status, setStatus] = useState<ClinicStatusTelemetry>(() => computeClientStatusFallback());

  const [bookingDraft, setBookingDraft] = useState<BookingDraft>({
    consulta: 'Apenas Ecografia',
    ecografia: 'Ecografia pélvica',
    unidade: 'Unidade Ex-Combatentes',
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('mm-color-scheme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-motion', reducedMotion ? 'reduced' : 'full');
    window.localStorage.setItem('mm-motion', reducedMotion ? 'reduced' : 'full');
  }, [reducedMotion]);

  useEffect(() => {
    let active = true;
    fetch('/api/status')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data?.ok) {
          setStatus({
            luandaTime: data.luandaTime,
            activeCampaign: data.activeCampaign,
            exCombatentes: data.exCombatentes,
            viana: data.viana,
          });
        }
      })
      .catch(() => {
        /* local WAT fallback stays active */
      });
    return () => {
      active = false;
    };
  }, []);

  const scrollToBooking = useCallback(() => {
    document
      .getElementById('agendar')
      ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [reducedMotion]);

  const handleBookEco = useCallback(
    (examName: string) => {
      setBookingDraft({
        consulta: 'Apenas Ecografia',
        ecografia: examName,
        unidade: 'Unidade Ex-Combatentes',
      });
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleApplyClinicalPath = useCallback(
    (payload: { consulta: string; ecografia: string; unidade: string }) => {
      setBookingDraft({
        consulta: payload.consulta,
        ecografia: payload.ecografia,
        unidade:
          payload.unidade === 'Unidade Viana' ? 'Unidade Viana' : 'Unidade Ex-Combatentes',
      });
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleSelectUnit = useCallback(
    (unitName: 'Unidade Ex-Combatentes' | 'Unidade Viana') => {
      setBookingDraft((prev) => ({
        ...prev,
        unidade: unitName,
        ecografia: unitName === 'Unidade Viana' ? 'Nenhuma' : prev.ecografia,
        consulta:
          unitName === 'Unidade Viana' && prev.consulta.includes('Ecografia')
            ? 'Consulta de Urologia'
            : prev.consulta,
      }));
      scrollToBooking();
    },
    [scrollToBooking]
  );

  return (
    <div className="mm-app">
      <a href="#conteudo" className="mm-skip-link">
        Saltar para o conteúdo principal
      </a>

      <BotanicalPreloader
        visible={preloaderVisible}
        reducedMotion={reducedMotion}
        onComplete={() => setPreloaderVisible(false)}
      />

      <Header
        status={status}
        theme={theme}
        reducedMotion={reducedMotion}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onToggleMotion={() => setReducedMotion((m) => !m)}
      />

      <main id="conteudo">
        <HeroSection status={status} onQuickSelectEco={handleBookEco} />

        <UltrasoundStudioSection reducedMotion={reducedMotion} onBookEco={handleBookEco} />

        <Specialties3DSection
          reducedMotion={reducedMotion}
          onApplyClinicalPath={handleApplyClinicalPath}
        />

        <DoctorAndUnitsSection status={status} onSelectUnit={handleSelectUnit} />

        <BookingAndFooterSection
          draft={bookingDraft}
          reducedMotion={reducedMotion}
          onDraftChange={setBookingDraft}
          onToggleMotion={() => setReducedMotion((m) => !m)}
          onReplayIntro={() => {
            window.scrollTo({ top: 0, behavior: 'auto' });
            setPreloaderVisible(true);
          }}
        />
      </main>
    </div>
  );
};

export default App;
