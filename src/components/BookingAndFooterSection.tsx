import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Check,
  Copy,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { ECOGRAFIAS_LIST, FAQ_ITEMS } from '../data/clinicalCatalog';
import { MuanaMilungaMark } from './BrandMark';

export interface BookingDraft {
  consulta: string;
  ecografia: string;
  unidade: 'Unidade Ex-Combatentes' | 'Unidade Viana';
}

interface AppointmentPassData {
  protocolCode: string;
  unitAutoAdjusted: boolean;
  unidade: string;
  wantsEco: boolean;
  ecografiaPriceFormatted: string | null;
  prepInstruction: string;
  summaryRows: Array<[string, string]>;
  plainText: string;
  whatsappUrl: string;
}

interface BookingAndFooterSectionProps {
  draft: BookingDraft;
  reducedMotion: boolean;
  onDraftChange: (next: BookingDraft) => void;
  onToggleMotion: () => void;
  onReplayIntro: () => void;
}

const CONSULTATION_OPTIONS = [
  { value: 'Apenas Ecografia', label: 'Apenas Ecografia (10.000 Kz · Ex-Combatentes)' },
  { value: 'Consulta + Ecografia', label: 'Consulta + Ecografia (Ex-Combatentes)' },
  { value: 'Consulta de Urologia', label: 'Consulta de Urologia e Saúde Masculina' },
  { value: 'Consulta de Ginecologia', label: 'Consulta de Ginecologia e Saúde Feminina' },
  { value: 'Problemas Intestinais', label: 'Problemas Intestinais e Digestivos' },
  { value: 'Problemas Vasculares', label: 'Problemas Vasculares e Tensão' },
  { value: 'Outros Problemas', label: 'Outros Problemas (Diabetes / Mobilidade)' },
];

export const BookingAndFooterSection: React.FC<BookingAndFooterSectionProps> = ({
  draft,
  reducedMotion,
  onDraftChange,
  onToggleMotion,
  onReplayIntro,
}) => {
  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [data, setData] = useState(todayIso);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [pass, setPass] = useState<AppointmentPassData | null>(null);
  const [copied, setCopied] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const selectedEcoObj = useMemo(
    () => ECOGRAFIAS_LIST.find((e) => e.name === draft.ecografia) || null,
    [draft.ecografia]
  );

  const wantsEco = draft.ecografia !== 'Nenhuma' || draft.consulta.includes('Ecografia');
  const hasVianaConflict = wantsEco && draft.unidade === 'Unidade Viana';

  const handleFixConflict = () => {
    onDraftChange({ ...draft, unidade: 'Unidade Ex-Combatentes' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const cleanName = nome.trim();
    const ageNum = Number(idade);
    const digits = whatsapp.replace(/\D/g, '');

    if (cleanName.length < 3) {
      setFormError('Por favor indique o seu nome completo (mínimo 3 caracteres).');
      return;
    }
    if (!Number.isFinite(ageNum) || ageNum < 1 || ageNum > 120) {
      setFormError('Indique uma idade válida entre 1 e 120 anos.');
      return;
    }
    if (digits.length < 9) {
      setFormError('Indique um número de telefone ou WhatsApp válido com pelo menos 9 dígitos.');
      return;
    }
    if (!data) {
      setFormError('Seleccione a data pretendida para o atendimento.');
      return;
    }
    if (hasVianaConflict) {
      setFormError(
        'As ecografias realizam-se exclusivamente na Unidade Ex-Combatentes. Clique em «Mudar para Unidade Ex-Combatentes» abaixo.'
      );
      return;
    }

    setSubmitting(true);
    const payload = {
      nome: cleanName,
      idade: ageNum,
      whatsapp: whatsapp.trim(),
      consulta: draft.consulta,
      ecografia: draft.ecografia,
      data,
      unidade: draft.unidade,
    };

    try {
      const res = await fetch('/api/marcacao', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const json = await res.json();
        if (json?.ok) {
          setPass(json);
          setSubmitting(false);
          return;
        }
      }
      throw new Error('local fallback');
    } catch {
      const code = `MM-${Math.floor(1000 + Math.random() * 8999)}`;
      const ecoLine =
        draft.ecografia === 'Nenhuma' ? 'Não solicitada' : `${draft.ecografia} (10.000 Kz)`;
      const rows: Array<[string, string]> = [
        ['Protocolo', code],
        ['Paciente', `${cleanName} (${ageNum} anos)`],
        ['Contacto WhatsApp', whatsapp.trim()],
        ['Atendimento', draft.consulta],
        ['Ecografia', ecoLine],
        ['Data pretendida', data],
        ['Unidade', draft.unidade],
      ];
      const prepInstruction =
        selectedEcoObj?.prepInstruction ||
        'A recepção confirmará o horário disponível e o ponto de referência exacto da unidade.';
      const plainText = [
        `Olá Clínica Muana Milunga! Gostaria de confirmar o pedido *${code}*:`,
        ...rows.slice(1).map(([k, v]) => `• ${k}: ${v}`),
        selectedEcoObj ? `• Nota de preparo: ${selectedEcoObj.prepInstruction}` : '',
        '',
        'Aguardo confirmação da disponibilidade pela equipa.',
      ]
        .filter(Boolean)
        .join('\n');

      setPass({
        protocolCode: code,
        unitAutoAdjusted: false,
        unidade: draft.unidade,
        wantsEco,
        ecografiaPriceFormatted: wantsEco ? '10.000 Kz' : null,
        prepInstruction,
        summaryRows: rows,
        plainText,
        whatsappUrl: `https://wa.me/244937980762?text=${encodeURIComponent(plainText)}`,
      });
      setSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!pass) return;
    try {
      await navigator.clipboard.writeText(pass.plainText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* 05 · AGENDAMENTO INTELIGENTE & PROTOCOLO MM-XXXX */}
      <section id="agendar" className="mm-section mm-section--tinted">
        <div className="mm-wrap mm-booking-grid">
          <div className="mm-booking-side">
            <span className="mm-eyebrow">Marcação Directa · Sem Burocracia</span>
            <h2 className="mm-h2">Emita o seu pedido de agendamento em menos de 1 minuto.</h2>
            <p className="mm-body-copy">
              Sem pagamentos antecipados online: preencha os seus dados para gerar o protocolo
              estruturado <code className="mm-mono">MM-XXXX</code> com lembrete de preparo e envie
              directamente para o WhatsApp oficial da Clínica Muana Milunga.
            </p>

            <div className="mm-contact-card mm-contact-card--primary">
              <span className="mm-mono mm-contact-lbl">WHATSAPP &amp; LINHA PRINCIPAL</span>
              <a href="tel:+244937980762" className="mm-contact-phone mm-mono">
                +244 937 980 762
              </a>
              <a
                href="https://wa.me/244937980762?text=Ol%C3%A1%20Cl%C3%ADnica%20Muana%20Milunga!%20Gostaria%20de%20informar-me%20sobre%20marca%C3%A7%C3%A3o%20de%20consulta%20ou%20ecografia."
                target="_blank"
                rel="noopener noreferrer"
                className="mm-btn mm-btn--accent"
              >
                <MessageCircle size={16} />
                <span>Conversar no WhatsApp</span>
              </a>
            </div>

            <div className="mm-contact-card">
              <span className="mm-mono mm-contact-lbl">LINHA TELEFÓNICA SECUNDÁRIA</span>
              <a href="tel:+244942402781" className="mm-contact-phone mm-mono">
                +244 942 402 781
              </a>
              <p>Esclarecimento de horários, unidades e confirmação do valor da consulta vigente.</p>
            </div>
          </div>

          <div className="mm-booking-panel">
            {pass ? (
              <div className="mm-pass-card" role="status">
                <div className="mm-pass-head">
                  <div className="mm-pass-brand">
                    <MuanaMilungaMark size={44} variant="color" />
                    <div>
                      <span className="mm-mono mm-pass-code">PROTOCOLO {pass.protocolCode}</span>
                      <h3>Pedido pronto para confirmação</h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="mm-link-subtle"
                    onClick={() => setPass(null)}
                  >
                    Editar dados
                  </button>
                </div>

                <dl className="mm-pass-dl">
                  {pass.summaryRows.map(([k, v]) => (
                    <div key={k} className="mm-pass-row">
                      <dt>{k}</dt>
                      <dd className={k === 'Protocolo' || k === 'Data pretendida' ? 'mm-mono' : ''}>
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mm-pass-prep">
                  <strong>Orientação de preparação:</strong>
                  <p>{pass.prepInstruction}</p>
                </div>

                <div className="mm-pass-actions">
                  <a
                    href={pass.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mm-btn mm-btn--accent mm-btn--full"
                  >
                    <MessageCircle size={17} />
                    <span>Enviar Protocolo pelo WhatsApp (+244 937 980 762)</span>
                  </a>
                  <button
                    type="button"
                    className="mm-btn mm-btn--outline mm-btn--full"
                    onClick={handleCopy}
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    <span>{copied ? 'Resumo copiado para a área de transferência' : 'Copiar resumo em texto'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <form className="mm-form" onSubmit={handleSubmit} noValidate>
                <div className="mm-form-head">
                  <h3>Dados do pedido de marcação</h3>
                  <span>Os dados ficam apenas no seu dispositivo até ao envio voluntário no WhatsApp.</span>
                </div>

                {formError && (
                  <div className="mm-alert mm-alert--error" role="alert">
                    <AlertTriangle size={16} />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="mm-form-row">
                  <div className="mm-field">
                    <label htmlFor="mm-nome">Nome completo *</label>
                    <input
                      id="mm-nome"
                      type="text"
                      required
                      minLength={3}
                      placeholder="Ex.: João Manuel António"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                    />
                  </div>
                  <div className="mm-field">
                    <label htmlFor="mm-idade">Idade (anos) *</label>
                    <input
                      id="mm-idade"
                      type="number"
                      required
                      min={1}
                      max={120}
                      inputMode="numeric"
                      placeholder="Ex.: 34"
                      value={idade}
                      onChange={(e) => setIdade(e.target.value)}
                    />
                  </div>
                </div>

                <div className="mm-form-row">
                  <div className="mm-field">
                    <label htmlFor="mm-wa">Telefone / WhatsApp *</label>
                    <input
                      id="mm-wa"
                      type="tel"
                      required
                      placeholder="+244 937 000 000"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                    />
                  </div>
                  <div className="mm-field">
                    <label htmlFor="mm-data">Data pretendida (Seg–Sáb) *</label>
                    <input
                      id="mm-data"
                      type="date"
                      required
                      min={todayIso}
                      value={data}
                      onChange={(e) => setData(e.target.value)}
                    />
                  </div>
                </div>

                <div className="mm-form-row">
                  <div className="mm-field">
                    <label htmlFor="mm-consulta">Tipo de atendimento *</label>
                    <select
                      id="mm-consulta"
                      value={draft.consulta}
                      onChange={(e) => onDraftChange({ ...draft, consulta: e.target.value })}
                    >
                      {CONSULTATION_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mm-field">
                    <label htmlFor="mm-eco">Exame de ecografia (10.000 Kz)</label>
                    <select
                      id="mm-eco"
                      value={draft.ecografia}
                      onChange={(e) => {
                        const val = e.target.value;
                        onDraftChange({
                          ...draft,
                          ecografia: val,
                          consulta:
                            val !== 'Nenhuma' && draft.consulta === 'Consulta de Medicina Natural'
                              ? 'Apenas Ecografia'
                              : draft.consulta,
                        });
                      }}
                    >
                      <option value="Nenhuma">Não pretendo ecografia</option>
                      {ECOGRAFIAS_LIST.map((eco) => (
                        <option key={eco.id} value={eco.name}>
                          {eco.name} (10.000 Kz)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mm-field">
                  <label htmlFor="mm-unidade">Consultório / Unidade *</label>
                  <select
                    id="mm-unidade"
                    value={draft.unidade}
                    onChange={(e) =>
                      onDraftChange({
                        ...draft,
                        unidade: e.target.value as BookingDraft['unidade'],
                      })
                    }
                  >
                    <option value="Unidade Ex-Combatentes">
                      Unidade Ex-Combatentes (Seg–Sáb 08h–18h · Consultas + Ecografias)
                    </option>
                    <option value="Unidade Viana">
                      Unidade Viana (Seg–Sex 08h–16h, Sáb 08h–12h · Apenas Consultas)
                    </option>
                  </select>
                </div>

                {selectedEcoObj && !hasVianaConflict && (
                  <div className="mm-prep-inline">
                    <ShieldCheck size={15} />
                    <span>
                      <strong>{selectedEcoObj.name} (10.000 Kz):</strong> {selectedEcoObj.prepTag} —{' '}
                      {selectedEcoObj.prepInstruction}
                    </span>
                  </div>
                )}

                {hasVianaConflict && (
                  <div className="mm-alert mm-alert--conflict" role="alert">
                    <div>
                      <strong>Atenção à unidade seleccionada:</strong> Os 10 exames de ecografia são
                      realizados exclusivamente na <strong>Unidade Ex-Combatentes</strong>.
                    </div>
                    <button
                      type="button"
                      className="mm-btn mm-btn--primary"
                      onClick={handleFixConflict}
                    >
                      Mudar para Unidade Ex-Combatentes
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  className="mm-btn mm-btn--accent mm-btn--lg mm-btn--full"
                  disabled={submitting}
                >
                  <Calendar size={17} />
                  <span>
                    {submitting ? 'A gerar protocolo...' : 'Gerar Protocolo e Rever Pedido'}
                  </span>
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 06 · PERGUNTAS FREQUENTES */}
      <section id="faq" className="mm-section">
        <div className="mm-wrap mm-faq-wrap">
          <div className="mm-section-head">
            <span className="mm-eyebrow">Esclarecimentos Directos</span>
            <h2 className="mm-h2">Perguntas frequentes</h2>
            <p className="mm-lead">
              Respostas claras baseadas exclusivamente nos dados confirmados da Clínica Muana
              Milunga.
            </p>
          </div>

          <div className="mm-faq-list">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q} className="mm-acc">
                <summary>{item.q}</summary>
                <div className="mm-acc-body">{item.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* MONUMENTAL EDITORIAL FOOTER + MANDATORY ORGANIC SEAL */}
      <footer className="mm-footer">
        <div className="mm-wrap">
          <div className="mm-footer-monument" aria-hidden="true">
            MUANA MILUNGA
          </div>

          <div className="mm-footer-cols">
            <div className="mm-footer-brand-col">
              <div className="mm-brand">
                <MuanaMilungaMark size={42} variant="light" />
                <span className="mm-brand-copy">
                  <span className="mm-brand-name mm-brand-name--light">Muana Milunga</span>
                  <span className="mm-brand-sub mm-brand-sub--light">
                    Consultório de Medicina Natural
                  </span>
                </span>
              </div>
              <p>
                Acompanhamento naturopático com o Dr. Délcio Lourenço e diagnóstico por ecografia a
                10.000 Kz em Ex-Combatentes. Luanda, Angola.
              </p>
            </div>

            <div>
              <strong>Unidades Confirmadas</strong>
              <ul>
                <li>Ex-Combatentes · Seg–Sáb 08h00–18h00 (Consultas + Ecografias)</li>
                <li>Viana · Seg–Sex 08h00–16h00 · Sáb 08h00–12h00 (Consultas)</li>
              </ul>
            </div>

            <div>
              <strong>Contactos Oficiais</strong>
              <ul className="mm-mono">
                <li>
                  <a href="tel:+244937980762">+244 937 980 762 (WhatsApp)</a>
                </li>
                <li>
                  <a href="tel:+244942402781">+244 942 402 781</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mm-footer-bottom">
            <div className="mm-footer-utils">
              <button
                type="button"
                className="mm-footer-pill"
                onClick={() => setPrivacyOpen(true)}
              >
                Privacidade
              </button>
              <button type="button" className="mm-footer-pill" onClick={onToggleMotion}>
                {reducedMotion ? 'Ativar 3D' : 'Reduzir movimento'}
              </button>
              <button type="button" className="mm-footer-pill" onClick={onReplayIntro}>
                Rever abertura
              </button>
              <a href="/design-system.html" className="mm-footer-pill">
                Design System
              </a>
              <a href="/404.html" className="mm-footer-pill">
                404
              </a>
            </div>

            <a
              href="https://www.organicmidia.art/"
              target="_blank"
              rel="noopener noreferrer"
              className="mm-organic-seal"
            >
              engineered by <strong>Organic</strong>
            </a>
          </div>
        </div>
      </footer>

      {/* MOBILE STICKY QUICK ACTION BAR */}
      <nav className="mm-mobile-dock" aria-label="Acções rápidas móveis">
        <a href="tel:+244937980762" className="mm-dock-btn mm-dock-btn--outline">
          <Phone size={15} />
          <span>Ligar</span>
        </a>
        <a
          href="https://wa.me/244937980762?text=Ol%C3%A1%20Cl%C3%ADnica%20Muana%20Milunga!%20Gostaria%20de%20marcar%20consulta%20ou%20ecografia."
          target="_blank"
          rel="noopener noreferrer"
          className="mm-dock-btn mm-dock-btn--wa"
        >
          <MessageCircle size={15} />
          <span>WhatsApp</span>
        </a>
        <a href="#agendar" className="mm-dock-btn mm-dock-btn--primary">
          <Calendar size={15} />
          <span>Agendar</span>
        </a>
      </nav>

      {privacyOpen && (
        <div
          className="mm-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPrivacyOpen(false);
          }}
        >
          <div className="mm-modal-card">
            <div className="mm-modal-head">
              <h3 id="privacy-modal-title">Política de Privacidade</h3>
              <button
                type="button"
                className="mm-icon-btn"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Fechar política de privacidade"
              >
                <X size={18} />
              </button>
            </div>
            <p>
              Os dados inseridos no formulário de marcação (nome, idade, WhatsApp, consulta,
              ecografia, data e unidade) servem apenas para compor o seu resumo de atendimento e só
              são transmitidos quando clica voluntariamente para enviar no WhatsApp oficial (
              <span className="mm-mono">+244 937 980 762</span>).
            </p>
            <p style={{ marginTop: '0.75rem' }}>
              Não utilizamos cookies de rastreio publicitário nem vendemos dados clínicos a
              terceiros. Apenas as preferências visuais (modo claro/escuro e movimento) são
              guardadas localmente no seu navegador.
            </p>
          </div>
        </div>
      )}
    </>
  );
};
