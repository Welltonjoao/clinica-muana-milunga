/**
 * Clínica Muana Milunga — Consultório de Medicina Natural & Ecografias (Luanda, Angola)
 * Shared Node.js Clinical & Operational Engine powering:
 *   - Vite Dev Server Middleware (vite.config.ts)
 *   - Standalone Production HTTP Server (server/index.mjs)
 *   - Vercel Node.js Serverless Functions (/api/status, /api/triage, /api/marcacao)
 *
 * Strictly preserves 100% of verified institutional facts:
 *   - Specialist: Dr. Délcio Lourenço (Naturopata · "Naturopata do Povo")
 *   - Units: Ex-Combatentes (Seg–Sáb 08h00–18h00 · Consultas + 10 Ecografias a 10.000 Kz)
 *            Viana (Seg–Sex 08h00–16h00, Sáb 08h00–12h00 · Consultas)
 *   - Phones: +244 937 980 762 (WhatsApp & Principal) · +244 942 402 781 (Secundária)
 */

export const CLINIC_META = {
  name: 'Clínica Muana Milunga',
  subtitle: 'Consultório de Medicina Natural',
  specialist: 'Dr. Délcio Lourenço',
  specialistRole: 'Naturopata · «Naturopata do Povo»',
  phonePrimary: '+244 937 980 762',
  phoneSecondary: '+244 942 402 781',
  whatsappDigits: '244937980762',
  ecografiaPriceAOA: 10000,
  ecografiaPriceFormatted: '10.000 Kz',
  mapsExCombatentes: 'https://www.google.com/maps/search/?api=1&query=57J2%2BGRW%2C+Luanda%2C+Angola',
};

export const ECOGRAFIAS_CATALOG = {
  'Ecografia pélvica': {
    category: 'feminina',
    zone: 'Pélvica & Ginecológica',
    prep: 'Bexiga cheia recomendada (ingerir 4 a 5 copos de água cerca de 1 hora antes do exame).',
    durationMin: 15,
  },
  'Ecografia abdominal': {
    category: 'geral',
    zone: 'Órgãos Abdominais Superiores',
    prep: 'Jejum recomendado de 6 a 8 horas antes do exame para melhor visualização biliar e hepática.',
    durationMin: 20,
  },
  'Ecografia prostática': {
    category: 'masculina',
    zone: 'Saúde Prostática & Vesical',
    prep: 'Bexiga moderadamente cheia (beber 3 a 4 copos de água 45 a 60 minutos antes).',
    durationMin: 15,
  },
  'Ecografia morfológica': {
    category: 'feminina',
    zone: 'Estudo Morfológico Fetal',
    prep: 'Sem jejum necessário. Trazer ecografias e cartão pré-natal anteriores, se disponíveis.',
    durationMin: 25,
  },
  'Ecografia obstétrica': {
    category: 'feminina',
    zone: 'Acompanhamento Gestacional',
    prep: 'Sem jejum necessário. Nas primeiras semanas pode ser solicitada ingestão prévia de água.',
    durationMin: 20,
  },
  'Ecografia mamária': {
    category: 'feminina',
    zone: 'Tecido Mamário & Axilar',
    prep: 'Sem preparação restritiva. Evitar aplicação de cremes ou talco na região no próprio dia.',
    durationMin: 15,
  },
  'Ecografia renal': {
    category: 'geral',
    zone: 'Rins e Vias Urinárias',
    prep: 'Hidratação prévia recomendada (beber água 45 minutos antes para avaliar bexiga e vias urinárias).',
    durationMin: 15,
  },
  'Ecografia de partes moles': {
    category: 'geral',
    zone: 'Tecidos Superficiais & Parede',
    prep: 'Sem jejum nem preparação especial necessária.',
    durationMin: 15,
  },
  'Ecografia testicular': {
    category: 'masculina',
    zone: 'Saúde Testicular & Escrotal',
    prep: 'Sem jejum necessário. Higiene habitual e trazer exames anteriores caso existam.',
    durationMin: 15,
  },
  'Ecografia endovaginal': {
    category: 'feminina',
    zone: 'Avaliação Ginecológica Interna',
    prep: 'Bexiga vazia imediatamente antes da realização do exame.',
    durationMin: 15,
  },
};

export function computeClinicStatus(now = new Date()) {
  // Africa/Luanda is permanently UTC+1 (no DST)
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60_000;
  const luanda = new Date(utcMs + 3600_000);
  const day = luanda.getDay(); // 0=Sun, 1=Mon .. 6=Sat
  const month = luanda.getMonth() + 1;
  const hours = luanda.getHours();
  const minutes = luanda.getMinutes();
  const totalMin = hours * 60 + minutes;

  const hh = String(hours).padStart(2, '0');
  const mm = String(minutes).padStart(2, '0');

  // Ex-Combatentes: Mon–Sat 08:00–18:00
  const exOpen = day >= 1 && day <= 6 && totalMin >= 8 * 60 && totalMin < 18 * 60;

  // Viana: Mon–Fri 08:00–16:00, Sat 08:00–12:00
  const vianaCloseMin = day === 6 ? 12 * 60 : 16 * 60;
  const vianaOpen = day >= 1 && day <= 6 && totalMin >= 8 * 60 && totalMin < vianaCloseMin;

  let activeCampaign = 'Prevenção & Rastreio Ecográfico Acessível';
  if (month === 9) activeCampaign = 'Setembro Amarelo · Bem-Estar & Escuta';
  else if (month === 10) activeCampaign = 'Outubro Rosa · Rastreio Mamário & Saúde Feminina';
  else if (month === 11) activeCampaign = 'Novembro Azul · Saúde Masculina & Prostática';

  return {
    ok: true,
    luandaTime: `${hh}:${mm}`,
    timezone: 'Africa/Luanda (WAT)',
    activeCampaign,
    exCombatentes: {
      name: 'Unidade Ex-Combatentes',
      isOpen: exOpen,
      scheduleToday: day === 0 ? 'Encerrada ao domingo' : '08h00 às 18h00',
      badge: exOpen ? 'Ex-Combatentes · Aberta' : 'Ex-Combatentes · Seg–Sáb 08h–18h',
      hasUltrasound: true,
    },
    viana: {
      name: 'Unidade Viana',
      isOpen: vianaOpen,
      scheduleToday:
        day === 0 ? 'Encerrada ao domingo' : day === 6 ? '08h00 às 12h00' : '08h00 às 16h00',
      badge: vianaOpen
        ? `Viana · Aberta até ${day === 6 ? '12h00' : '16h00'}`
        : 'Viana · Abre Seg–Sáb 08h00',
      hasUltrasound: false,
    },
  };
}

const TRIAGE_PROFILES = {
  masculina: {
    title: 'Urologia, Próstata & Vitalidade Masculina',
    consultation: 'Consulta de Urologia',
    suggestedEco: 'Ecografia prostática',
    altEco: 'Ecografia testicular',
    clinicalNote:
      'Indicada para acompanhamento discreto em prostatite, infecções urinárias, varicoceles, hérnias, fertilidade e vitalidade masculina com o Dr. Délcio Lourenço.',
  },
  feminina: {
    title: 'Ginecologia, Ciclo Menstrual & Fertilidade',
    consultation: 'Consulta de Ginecologia',
    suggestedEco: 'Ecografia pélvica',
    altEco: 'Ecografia endovaginal',
    clinicalNote:
      'Indicada para ciclo irregular, quistos ou miomas uterinos, inflamação pélvica, infecções urinárias e acompanhamento da fertilidade feminina.',
  },
  gestacao: {
    title: 'Acompanhamento Gestacional & Mamário',
    consultation: 'Apenas Ecografia',
    suggestedEco: 'Ecografia obstétrica',
    altEco: 'Ecografia morfológica',
    clinicalNote:
      'Realização de ecografia obstétrica, morfológica ou mamária a 10.000 Kz exclusivamente na Unidade Ex-Combatentes.',
  },
  digestiva: {
    title: 'Equilíbrio Intestinal, Renal & Abdominal',
    consultation: 'Problemas Intestinais',
    suggestedEco: 'Ecografia abdominal',
    altEco: 'Ecografia renal',
    clinicalNote:
      'Orientação natural para gastrite, prisão de ventre, tifoides e hemorróidas, podendo complementar-se com ecografia abdominal ou renal.',
  },
  vascular: {
    title: 'Circulação, Tensão Arterial & Metabolismo',
    consultation: 'Problemas Vasculares',
    suggestedEco: 'Ecografia renal',
    altEco: 'Nenhuma',
    clinicalNote:
      'Acompanhamento naturopático em hipertensão, hipotensão, má circulação sanguínea, diabetes e recuperação funcional.',
  },
};

export function recommendClinicalPath({ focus = 'feminina', includeEco = true } = {}) {
  const key = Object.prototype.hasOwnProperty.call(TRIAGE_PROFILES, focus) ? focus : 'feminina';
  const base = TRIAGE_PROFILES[key];
  const ecoName = includeEco ? base.suggestedEco : 'Nenhuma';
  const ecoInfo = ecoName !== 'Nenhuma' ? ECOGRAFIAS_CATALOG[ecoName] : null;

  return {
    ok: true,
    focus: key,
    title: base.title,
    consultation: includeEco && base.consultation !== 'Apenas Ecografia' ? 'Consulta + Ecografia' : base.consultation,
    ecografia: ecoName,
    ecografiaPriceFormatted: ecoInfo ? CLINIC_META.ecografiaPriceFormatted : null,
    prepGuide: ecoInfo
      ? ecoInfo.prep
      : 'Leve análises ou exames recentes caso os possua para enriquecer a escuta clínica.',
    recommendedUnit: ecoInfo ? 'Unidade Ex-Combatentes' : 'Unidade Ex-Combatentes',
    canChooseViana: !ecoInfo,
    clinicalNote: base.clinicalNote,
  };
}

export function generateAppointmentPass(payload = {}) {
  const nome = String(payload.nome || '').trim().slice(0, 90);
  const idadeNum = Number(payload.idade);
  const whatsapp = String(payload.whatsapp || '').trim().slice(0, 30);
  const consulta = String(payload.consulta || 'Consulta de Medicina Natural').trim();
  const ecografia = String(payload.ecografia || 'Nenhuma').trim();
  const data = String(payload.data || '').trim();
  let unidade = String(payload.unidade || 'Unidade Ex-Combatentes').trim();

  const wantsEco = ecografia !== 'Nenhuma' || consulta.includes('Ecografia');
  let unitAutoAdjusted = false;
  if (wantsEco && unidade === 'Unidade Viana') {
    unidade = 'Unidade Ex-Combatentes';
    unitAutoAdjusted = true;
  }

  const ecoMeta = ECOGRAFIAS_CATALOG[ecografia] || null;
  const seed = Math.floor(1000 + ((Date.now() % 8999) + nome.length * 41) % 9000);
  const protocolCode = `MM-${seed}`;

  const ecoLine =
    ecografia === 'Nenhuma' ? 'Não solicitada' : `${ecografia} (${CLINIC_META.ecografiaPriceFormatted})`;

  const summaryRows = [
    ['Protocolo', protocolCode],
    ['Paciente', `${nome}${idadeNum > 0 ? ` (${idadeNum} anos)` : ''}`],
    ['Contacto WhatsApp', whatsapp],
    ['Atendimento', consulta],
    ['Ecografia', ecoLine],
    ['Data pretendida', data],
    ['Unidade', unidade],
  ];

  const plainText = [
    `Olá Clínica Muana Milunga! Gostaria de confirmar o pedido *${protocolCode}*:`,
    ...summaryRows.slice(1).map(([k, v]) => `• ${k}: ${v}`),
    ecoMeta ? `• Nota de preparo: ${ecoMeta.prep}` : null,
    '',
    'Aguardo confirmação da disponibilidade pela equipa.',
  ]
    .filter(Boolean)
    .join('\n');

  return {
    ok: true,
    protocolCode,
    unitAutoAdjusted,
    unidade,
    wantsEco,
    ecografiaPriceFormatted: wantsEco ? CLINIC_META.ecografiaPriceFormatted : null,
    prepInstruction: ecoMeta
      ? ecoMeta.prep
      : 'A recepção confirmará o horário disponível e o ponto exacto da unidade.',
    summaryRows,
    plainText,
    whatsappUrl: `https://wa.me/${CLINIC_META.whatsappDigits}?text=${encodeURIComponent(plainText)}`,
    createdAtIso: new Date().toISOString(),
  };
}
