export type EcoCategory = 'all' | 'feminina' | 'masculina' | 'geral';

export interface EcografiaSpec {
  id: string;
  name: string;
  shortDesc: string;
  category: Exclude<EcoCategory, 'all'>;
  zone: string;
  prepInstruction: string;
  prepTag: string;
  durationMin: number;
  priceFormatted: string;
  probeLightHex: string;
}

export const ECOGRAFIAS_LIST: EcografiaSpec[] = [
  {
    id: 'pelvica',
    name: 'Ecografia pélvica',
    shortDesc: 'Avaliação uterina, ovariana e pélvica',
    category: 'feminina',
    zone: 'Saúde Feminina · Pélvica',
    prepTag: 'Bexiga cheia (1h antes)',
    prepInstruction:
      'Ingerir 4 a 5 copos de água cerca de 1 hora antes do exame e não urinar até à avaliação.',
    durationMin: 15,
    priceFormatted: '10.000 Kz',
    probeLightHex: '#E0865E',
  },
  {
    id: 'abdominal',
    name: 'Ecografia abdominal',
    shortDesc: 'Fígado, vesícula, pâncreas e baço',
    category: 'geral',
    zone: 'Geral · Órgãos Abdominais',
    prepTag: 'Jejum de 6 a 8 horas',
    prepInstruction:
      'Recomenda-se jejum alimentar de 6 a 8 horas antes do exame para visualização nítida da vesícula e vias biliares.',
    durationMin: 20,
    priceFormatted: '10.000 Kz',
    probeLightHex: '#0B8AD9',
  },
  {
    id: 'prostatica',
    name: 'Ecografia prostática',
    shortDesc: 'Volume prostático e resíduo vesical',
    category: 'masculina',
    zone: 'Saúde Masculina · Próstata',
    prepTag: 'Bexiga cheia (45 min antes)',
    prepInstruction:
      'Beber 3 a 4 copos de água 45 a 60 minutos antes do exame para adequada janela acústica vesical.',
    durationMin: 15,
    priceFormatted: '10.000 Kz',
    probeLightHex: '#EE9E23',
  },
  {
    id: 'morfologica',
    name: 'Ecografia morfológica',
    shortDesc: 'Estudo anatómico detalhado fetal',
    category: 'feminina',
    zone: 'Gestação · Estudo Morfológico',
    prepTag: 'Sem jejum · Trazer exames',
    prepInstruction:
      'Não exige jejum. Trazer cartão de gestante e ecografias anteriores para comparação evolutiva.',
    durationMin: 25,
    priceFormatted: '10.000 Kz',
    probeLightHex: '#E0865E',
  },
  {
    id: 'obstetrica',
    name: 'Ecografia obstétrica',
    shortDesc: 'Vitalidade, biometria e bem-estar fetal',
    category: 'feminina',
    zone: 'Gestação · Obstétrica',
    prepTag: 'Sem jejum necessário',
    prepInstruction:
      'Sem jejum. No primeiro trimestre pode ser útil hidratação ligeira antes do atendimento.',
    durationMin: 20,
    priceFormatted: '10.000 Kz',
    probeLightHex: '#E0865E',
  },
  {
    id: 'mamaria',
    name: 'Ecografia mamária',
    shortDesc: 'Rastreio de tecido mamário e axilar',
    category: 'feminina',
    zone: 'Saúde Feminina · Mamária',
    prepTag: 'Sem jejum · Pele limpa',
    prepInstruction:
      'Não requer jejum. Evitar aplicação de cremes, óleos ou talco na região mamária e axilar no dia do exame.',
    durationMin: 15,
    priceFormatted: '10.000 Kz',
    probeLightHex: '#E0865E',
  },
  {
    id: 'renal',
    name: 'Ecografia renal',
    shortDesc: 'Rins, ureteres e vias urinárias',
    category: 'geral',
    zone: 'Geral · Aparelho Urinário',
    prepTag: 'Hidratação prévia leve',
    prepInstruction:
      'Ingerir água 45 minutos antes do exame para facilitar a avaliação conjunta das vias urinárias e bexiga.',
    durationMin: 15,
    priceFormatted: '10.000 Kz',
    probeLightHex: '#0B8AD9',
  },
  {
    id: 'partes-moles',
    name: 'Ecografia de partes moles',
    shortDesc: 'Parede abdominal, hérnias e tecidos superficiais',
    category: 'geral',
    zone: 'Geral · Tecidos Superficiais',
    prepTag: 'Sem preparação prévia',
    prepInstruction:
      'Exame directo sem necessidade de jejum ou retenção urinária.',
    durationMin: 15,
    priceFormatted: '10.000 Kz',
    probeLightHex: '#0B8AD9',
  },
  {
    id: 'testicular',
    name: 'Ecografia testicular',
    shortDesc: 'Bolsa escrotal, varicocele e epidídimo',
    category: 'masculina',
    zone: 'Saúde Masculina · Testicular',
    prepTag: 'Sem jejum necessário',
    prepInstruction:
      'Não requer jejum nem bexiga cheia. Trazer exames urológicos anteriores caso possua.',
    durationMin: 15,
    priceFormatted: '10.000 Kz',
    probeLightHex: '#EE9E23',
  },
  {
    id: 'endovaginal',
    name: 'Ecografia endovaginal',
    shortDesc: 'Estudo ginecológico interno de alta definição',
    category: 'feminina',
    zone: 'Saúde Feminina · Endovaginal',
    prepTag: 'Bexiga vazia no momento',
    prepInstruction:
      'Não requer jejum; esvaziar a bexiga imediatamente antes de entrar para a sala de exame.',
    durationMin: 15,
    priceFormatted: '10.000 Kz',
    probeLightHex: '#E0865E',
  },
];

export type SpecialtyId = 'urologia' | 'ginecologia' | 'intestinal' | 'vascular' | 'metabolica';

export interface SpecialtySpec {
  id: SpecialtyId;
  code: string;
  title: string;
  bookingValue: string;
  triageKey: 'masculina' | 'feminina' | 'digestiva' | 'vascular';
  summary: string;
  conditions: string[];
  pairedEcoName: string;
  elixirHex: string;
  rimHex: string;
  labelTitle: string;
  labelSub: string;
}

export const SPECIALTIES_LIST: SpecialtySpec[] = [
  {
    id: 'urologia',
    code: 'ÁREA 01 · SAÚDE DO HOMEM',
    title: 'Urologia e Saúde Masculina',
    bookingValue: 'Consulta de Urologia',
    triageKey: 'masculina',
    summary:
      'Acompanhamento discreto, humano e individualizado para a saúde urinária, prostática, reprodutiva e íntima masculina.',
    conditions: [
      'Infertilidade',
      'Infecções urinárias',
      'Impotência sexual',
      'Ejaculação precoce',
      'Hérnias',
      'Varicoceles',
      'Falta de apetite sexual',
      'Prostatite',
    ],
    pairedEcoName: 'Ecografia prostática',
    elixirHex: '#EE9E23',
    rimHex: '#F5B44B',
    labelTitle: 'VITALIDADE MASCULINA',
    labelSub: 'Urologia & Equilíbrio Prostático',
  },
  {
    id: 'ginecologia',
    code: 'ÁREA 02 · SAÚDE DA MULHER',
    title: 'Ginecologia e Saúde Feminina',
    bookingValue: 'Consulta de Ginecologia',
    triageKey: 'feminina',
    summary:
      'Cuidado acolhedor voltado à regularidade do ciclo menstrual, conforto pélvico, saúde íntima e fertilidade feminina.',
    conditions: [
      'Infertilidade',
      'Infecções urinárias',
      'Menstruação irregular',
      'Ausência de menstruação',
      'Quistos e miomas uterinos',
      'Inflamação pélvica',
      'Falta de apetite sexual',
      'Corrimentos',
    ],
    pairedEcoName: 'Ecografia pélvica',
    elixirHex: '#D96B43',
    rimHex: '#F09A78',
    labelTitle: 'EQUILÍBRIO FEMININO',
    labelSub: 'Ginecologia & Fertilidade Natural',
  },
  {
    id: 'intestinal',
    code: 'ÁREA 03 · APARELHO DIGESTIVO',
    title: 'Problemas Intestinais',
    bookingValue: 'Problemas Intestinais',
    triageKey: 'digestiva',
    summary:
      'Orientação naturopática e alimentar para restaurar o conforto gástrico, a microbiota e o funcionamento intestinal.',
    conditions: ['Prisão de ventre', 'Gastrite', 'Tifoides', 'Hemorróidas'],
    pairedEcoName: 'Ecografia abdominal',
    elixirHex: '#2B8A66',
    rimHex: '#6CC4A1',
    labelTitle: 'HARMONIA DIGESTIVA',
    labelSub: 'Fitoterapia & Conforto Intestinal',
  },
  {
    id: 'vascular',
    code: 'ÁREA 04 · CIRCULAÇÃO & TENSÃO',
    title: 'Problemas Vasculares',
    bookingValue: 'Problemas Vasculares',
    triageKey: 'vascular',
    summary:
      'Acompanhamento focado na estabilidade da pressão arterial, retorno venoso e vitalidade circulatória.',
    conditions: ['Hipertensão', 'Hipotensão', 'Má circulação sanguínea'],
    pairedEcoName: 'Ecografia renal',
    elixirHex: '#0B8AD9',
    rimHex: '#58B9F2',
    labelTitle: 'EQUILÍBRIO VASCULAR',
    labelSub: 'Tensão Arterial & Circulação',
  },
  {
    id: 'metabolica',
    code: 'ÁREA 05 · METABOLISMO & FUNÇÃO',
    title: 'Saúde Metabólica e Mobilidade',
    bookingValue: 'Outros Problemas',
    triageKey: 'vascular',
    summary:
      'Apoio complementar contínuo na regulação glicémica e na recuperação funcional associada a lesões reversíveis.',
    conditions: ['Diabetes', 'Mobilidade parcial associada a lesões reversíveis'],
    pairedEcoName: 'Ecografia de partes moles',
    elixirHex: '#C9933B',
    rimHex: '#F2C572',
    labelTitle: 'METABOLISMO & VIGOR',
    labelSub: 'Controlo Glicémico & Mobilidade',
  },
];

export interface DoctorPhotoSpec {
  idx: number;
  num: string;
  webp: string;
  thumb: string;
  jpg: string;
  title: string;
  contextTag: string;
  description: string;
  alt: string;
}

export const DR_DELCIO_PHOTOS: DoctorPhotoSpec[] = [
  {
    idx: 0,
    num: '01',
    webp: '/assets/team/dr-delcio-01.webp',
    thumb: '/assets/team/dr-delcio-01-480.webp',
    jpg: '/assets/team/dr-delcio-01.jpg',
    title: 'Acolhimento e proximidade humana',
    contextTag: 'Retrato Oficial · Bata Bordada Muana Milunga',
    description:
      'Dr. Délcio Lourenço em bata branca oficial bordada da Clínica Muana Milunga — símbolo de confiança e escuta aberta.',
    alt: 'Dr. Délcio Lourenço sorridente em bata branca oficial bordada da Clínica Muana Milunga',
  },
  {
    idx: 1,
    num: '02',
    webp: '/assets/team/dr-delcio-02.webp',
    thumb: '/assets/team/dr-delcio-02-480.webp',
    jpg: '/assets/team/dr-delcio-02.jpg',
    title: 'Análise clínica com atenção ao detalhe',
    contextTag: 'Avaliação Individual · Prontuário',
    description:
      'Cada paciente é acompanhado de forma individualizada pelo «Naturopata Délcio Lourenço», respeitando a história de cada organismo.',
    alt: 'Dr. Délcio Lourenço em bata oficial bordada a analisar ficha clínica em prancheta',
  },
  {
    idx: 2,
    num: '03',
    webp: '/assets/team/dr-delcio-03.webp',
    thumb: '/assets/team/dr-delcio-03-480.webp',
    jpg: '/assets/team/dr-delcio-03.jpg',
    title: 'Medicina natural e fitoterapia aplicada',
    contextTag: 'Contexto Botânico & Avaliação',
    description:
      'Integração entre sabedoria fitoterápica e escuta clínica em ambiente botânico real.',
    alt: 'Dr. Délcio Lourenço com estetoscópio em ambiente de plantas medicinais e naturopatia',
  },
  {
    idx: 3,
    num: '04',
    webp: '/assets/team/dr-delcio-04.webp',
    thumb: '/assets/team/dr-delcio-04-480.webp',
    jpg: '/assets/team/dr-delcio-04.jpg',
    title: 'Escuta activa em gabinete de consulta',
    contextTag: 'Atendimento Directo · Luanda',
    description:
      'Registo real em gabinete durante acompanhamento presencial nas unidades da clínica em Luanda.',
    alt: 'Dr. Délcio Lourenço sentado à secretária durante atendimento clínico em gabinete',
  },
  {
    idx: 4,
    num: '05',
    webp: '/assets/team/dr-delcio-05.webp',
    thumb: '/assets/team/dr-delcio-05-480.webp',
    jpg: '/assets/team/dr-delcio-05.jpg',
    title: 'Rastreio preventivo e monitorização',
    contextTag: 'Prevenção & Controlo Metabólico',
    description:
      'Foco contínuo na verificação preventiva e acompanhamento claro de indicadores de saúde.',
    alt: 'Dr. Délcio Lourenço em bata branca bordada a apresentar dispositivo portátil de rastreio',
  },
];

export const FAQ_ITEMS = [
  {
    q: 'Qual é o preço da ecografia e em que unidade é realizada?',
    a: 'O valor confirmado no canal oficial é de 10.000 Kz por exame, abrangendo os 10 tipos de ecografia listados acima. As ecografias realizam-se exclusivamente na Unidade Ex-Combatentes, de segunda-feira a sábado, das 08h00 às 18h00.',
  },
  {
    q: 'Qual é o valor de uma consulta de medicina natural com o Dr. Délcio Lourenço?',
    a: 'O site oficial apresenta preço fixo publicado apenas para as ecografias (10.000 Kz). Como as campanhas sazonais e modalidades de consulta podem variar ao longo do ano, o valor vigente da consulta é informado com total clareza no contacto directo pelo +244 937 980 762 ou +244 942 402 781.',
  },
  {
    q: 'Preciso de jejum ou bexiga cheia para fazer ecografia?',
    a: 'Depende do exame: a ecografia abdominal recomenda jejum de 6 a 8 horas; a pélvica e a prostática pedem ingestão prévia de água (bexiga cheia); já a obstétrica, morfológica, mamária, testicular e partes moles não exigem jejum. Ao seleccionar qualquer exame no nosso estúdio interactivo acima, vê de imediato a orientação respectiva, sempre reconfirmada pela recepção no WhatsApp.',
  },
  {
    q: 'Como funciona o protocolo MM-XXXX gerado na marcação?',
    a: 'Ao preencher os seus dados, o sistema valida automaticamente a unidade correcta (garantindo Ex-Combatentes sempre que houver ecografia), gera o seu código de atendimento MM-XXXX com lembrete de preparo e abre o WhatsApp oficial (+244 937 980 762) pronto para confirmação humana da vaga.',
  },
  {
    q: 'Existem outras unidades além de Ex-Combatentes e Viana?',
    a: 'Publicamos rigorosamente apenas as duas unidades confirmadas: Ex-Combatentes (Seg–Sáb 08h00–18h00, consultas e ecografias) e Viana (Seg–Sex 08h00–16h00 e Sáb 08h00–12h00, consultas). Para confirmar pontos de referência exactos antes de sair de casa, contacte as nossas linhas oficiais.',
  },
];
