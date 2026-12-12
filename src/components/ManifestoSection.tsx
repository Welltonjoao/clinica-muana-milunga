import React from 'react';

const STEPS = [
  {
    n: '01',
    t: 'Escolha o cuidado',
    d: 'Uma das cinco áreas de acompanhamento ou um dos 10 exames de ecografia.',
  },
  {
    n: '02',
    t: 'Gere o seu protocolo',
    d: 'O site prepara o resumo MM-XXXX e abre o WhatsApp oficial da clínica.',
  },
  {
    n: '03',
    t: 'Confirmamos consigo',
    d: 'A recepção confirma vaga, preparo do exame e ponto de referência da unidade.',
  },
];

export const ManifestoSection: React.FC = () => (
  <>
    <section className="mm-manifesto" aria-label="Manifesto">
      <div className="mm-manifesto-bg" aria-hidden="true" />
      <div className="mm-wrap mm-manifesto-inner">
        <span className="mm-eyebrow mm-eyebrow--light">A nossa forma de cuidar</span>
        <p className="mm-manifesto-text">
          Medicina natural não é pressa nem promessa. É <em>escuta</em>, é <em>clareza</em> no
          preço e no preparo, é um acompanhamento que respeita a história de cada organismo.
        </p>
        <p className="mm-manifesto-note">
          Nenhum atendimento substitui urgência hospitalar. Cada paciente é avaliado
          individualmente em consulta.
        </p>
      </div>
    </section>

    <section className="mm-section mm-process" aria-label="Como funciona">
      <div className="mm-wrap">
        <div className="mm-process-head">
          <span className="mm-eyebrow">Marcação simples</span>
          <h2 className="mm-h2">Três passos, sem burocracia.</h2>
        </div>
        <ol className="mm-process-list">
          {STEPS.map((s) => (
            <li key={s.n}>
              <span className="mm-process-n mm-mono">{s.n}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  </>
);
