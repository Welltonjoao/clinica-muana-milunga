import React, { useCallback, useEffect, useState } from 'react';
import { Header, type ClinicStatusTelemetry } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { UltrasoundStudioSection } from './components/UltrasoundStudioSection';
import { SpecialtiesSection } from './components/SpecialtiesSection';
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
  const [status, setStatus] = useState<ClinicStatusTelemetry>(() => computeClientStatusFallback());
  const [bookingDraft, setBookingDraft] = useState<BookingDraft>({
    consulta: 'Apenas Ecografia',
    ecografia: 'Ecografia pélvica',
    unidade: 'Unidade Ex-Combatentes',
  });

  useEffect(() => {
    let active = true;
    fetch('/api/status')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (active && d?.ok) {
          setStatus({
            luandaTime: d.luandaTime,
            activeCampaign: d.activeCampaign,
            exCombatentes: d.exCombatentes,
            viana: d.viana,
          });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      document.querySelectorAll('.mm-reveal').forEach((el) => el.classList.add('is-in'));
      return;
    }
    const els = document.querySelectorAll<HTMLElement>('.mm-reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const scrollToBooking = useCallback(() => {
    document.getElementById('agendar')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleStartBooking = useCallback(
    (selection: BookingDraft) => {
      setBookingDraft(selection);
      scrollToBooking();
    },
    [scrollToBooking]
  );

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
    (p: { consulta: string; ecografia: string; unidade: string }) => {
      setBookingDraft({
        consulta: p.consulta,
        ecografia: p.ecografia,
        unidade: p.unidade === 'Unidade Viana' ? 'Unidade Viana' : 'Unidade Ex-Combatentes',
      });
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleSelectUnit = useCallback(
    (unit: 'Unidade Ex-Combatentes' | 'Unidade Viana') => {
      setBookingDraft((prev) => ({
        ...prev,
        unidade: unit,
        ecografia: unit === 'Unidade Viana' ? 'Nenhuma' : prev.ecografia,
        consulta:
          unit === 'Unidade Viana' && prev.consulta.includes('Ecografia')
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

      <Header onQuickBook={scrollToBooking} />

      <main id="conteudo">
        <HeroSection status={status} onStartBooking={handleStartBooking} />
        <UltrasoundStudioSection onBookEco={handleBookEco} />
        <SpecialtiesSection onApplyClinicalPath={handleApplyClinicalPath} />
        <DoctorAndUnitsSection status={status} onSelectUnit={handleSelectUnit} />
        <BookingAndFooterSection draft={bookingDraft} onDraftChange={setBookingDraft} />
      </main>
    </div>
  );
};

export default App;
