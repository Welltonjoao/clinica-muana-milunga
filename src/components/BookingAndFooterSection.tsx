import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { ECOGRAFIAS_LIST, FAQ_ITEMS, SPECIALTIES_LIST } from '../data/clinicalCatalog';
import { BrandMark } from './BrandMark';

export interface BookingDraft {
  consulta: string;
  ecografia: string;
  unidade: 'Unidade Ex-Combatentes' | 'Unidade Viana';
}

interface BookingAndFooterSectionProps {
  draft: BookingDraft;
  onDraftChange: React.Dispatch<React.SetStateAction<BookingDraft>>;
}

interface ProtocolConfirmation {
  protocolo: string;
  unidadeFinal: string;
  aviso?: string;
  whatsappUrl: string;
}

export const BookingAndFooterSection: React.FC<BookingAndFooterSectionProps> = ({
  draft,
  onDraftChange,
}) => {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [periodo, setPeriodo] = useState('Manhã (08h00 – 12h00)');
  const [notas, setNotas] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<ProtocolConfirmation | null>(null);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const hasEco = draft.ecografia !== 'Nenhuma';
  const vianaConflict = draft.unidade === 'Unidade Viana' && hasEco;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome.trim() || !telefone.trim()) return;
    setSubmitting(true);

    const effectiveUnit = hasEco ? 'Unidade Ex-Combatentes' : draft.unidade;
    const payload = {
      nome: nome.trim(),
      telefone: telefone.trim(),
      consulta: draft.consulta,
      ecografia: draft.ecografia,
      unidade: effectiveUnit,
      periodo,
      notas: notas.trim(),
    };

    try {
      const res = await fetch('/api/marcacao', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.ok) {
          setConfirmation({
            protocolo: data.protocolo,
            unidadeFinal: data.unidade || effectiveUnit,
            aviso: data.aviso,
            whatsappUrl: data.whatsappUrl,
          });
          setSubmitting(false);
          return;
        }
      }
    } catch {
      // fallback determinístico
    }

    const code = `MM-${Math.floor(1000 + Math.random() * 9000)}`;
    const text = [
      `Olá Clínica Muana Milunga! Gostaria de confirmar a minha marcação (${code}).`,
      `Nome: ${payload.nome}`,
      `Telefone: ${payload.telefone}`,
      `Atendimento: ${payload.consulta}`,
      hasEco ? `Ecografia: ${payload.ecografia} (10.000 Kz)` : null,
      `Unidade: ${effectiveUnit}`,
      `Período preferido: ${payload.periodo}`,
      payload.notas ? `Observações: ${payload.notas}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setConfirmation({
      protocolo: code,
      unidadeFinal: effectiveUnit,
      aviso: vianaConflict
        ? 'Ajustámos automaticamente para a Unidade Ex-Combatentes, onde as ecografias são realizadas.'
        : undefined,
      whatsappUrl: `https://wa.me/244937980762?text=${encodeURIComponent(text)}`,
    });
    setSubmitting(false);
  };

  return (
    <>
      <section id="agendar" className="mm-section">
        <div className="mm-wrap">
          <div className="mm-booking-grid">
            <div className="mm-form-card mm-reveal">
              <span className="mm-eyebrow">Marcação directa</span>
              <h2 className="mm-h2">
                Reserve a sua vaga em menos de <em>um minuto</em>.
              </h2>
              <p className="mm-lead">
                Geramos o seu protocolo MM-XXXX e abrimos o WhatsApp oficial com tudo preenchido
                para confirmação humana imediata.
              </p>

              <form onSubmit={handleSubmit}>
                <div className="mm-form-grid">
                  <div className="mm-field">
                    <label htmlFor="mm-nome">Nome completo</label>
                    <input
                      id="mm-nome"
                      type="text"
                      required
                      placeholder="Ex.: Ana Paula Manuel"
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                    />
                  </div>

                  <div className="mm-field">
                    <label htmlFor="mm-tel">Telemóvel / WhatsApp</label>
                    <input
                      id="mm-tel"
                      type="tel"
                      required
                      placeholder="+244 9XX XXX XXX"
                      value={telefone}
                      onChange={(e) => setTelefone(e.target.value)}
                    />
                  </div>

                  <div className="mm-field">
                    <label htmlFor="mm-consulta">Tipo de consulta</label>
                    <select
                      id="mm-consulta"
                      value={draft.consulta}
                      onChange={(e) =>
                        onDraftChange((prev) => ({ ...prev, consulta: e.target.value }))
                      }
                    >
                      <option value="Apenas Ecografia">Apenas Ecografia (10.000 Kz)</option>
                      {SPECIALTIES_LIST.map((s) => (
                        <option key={s.id} value={s.bookingValue}>
                          {s.bookingValue}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mm-field">
                    <label htmlFor="mm-eco">Ecografia (10.000 Kz)</label>
                    <select
                      id="mm-eco"
                      value={draft.ecografia}
                      onChange={(e) => {
                        const val = e.target.value;
                        onDraftChange((prev) => ({
                          ...prev,
                          ecografia: val,
                          unidade: val !== 'Nenhuma' ? 'Unidade Ex-Combatentes' : prev.unidade,
                        }));
                      }}
                    >
                      <option value="Nenhuma">Nenhuma ecografia</option>
                      {ECOGRAFIAS_LIST.map((e) => (
                        <option key={e.id} value={e.name}>
                          {e.name} — 10.000 Kz
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mm-field">
                    <label htmlFor="mm-unidade">Unidade preferida</label>
                    <select
                      id="mm-unidade"
                      value={draft.unidade}
                      onChange={(e) =>
                        onDraftChange((prev) => ({
                          ...prev,
                          unidade: e.target.value as 'Unidade Ex-Combatentes' | 'Unidade Viana',
                        }))
                      }
                    >
                      <option value="Unidade Ex-Combatentes">
                        Unidade Ex-Combatentes (Consultas + Ecografias)
                      </option>
                      <option value="Unidade Viana">Unidade Viana (Apenas Consultas)</option>
                    </select>
                  </div>

                  <div className="mm-field">
                    <label htmlFor="mm-periodo">Período preferido</label>
                    <select
                      id="mm-periodo"
                      value={periodo}
                      onChange={(e) => setPeriodo(e.target.value)}
                    >
                      <option value="Manhã (08h00 – 12h00)">Manhã (08h00 – 12h00)</option>
                      <option value="Tarde (12h00 – 16h00)">Tarde (12h00 – 16h00)</option>
                      <option value="Fim de tarde (16h00 – 18h00 · Ex-Combatentes)">
                        Fim de tarde (16h00 – 18h00 · Ex-Combatentes)
                      </option>
                    </select>
                  </div>

                  <div className="mm-field is-full">
                    <label htmlFor="mm-notas">Observações opcionais</label>
                    <textarea
                      id="mm-notas"
                      rows={3}
                      placeholder="Indique sintomas breves ou preferência de dia..."
                      value={notas}
                      onChange={(e) => setNotas(e.target.value)}
                    />
                  </div>
                </div>

                {vianaConflict && (
                  <div className="mm-guard-alert" role="alert">
                    <AlertCircle size={18} color="#B85A34" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>
                      As ecografias realizam-se exclusivamente na{' '}
                      <strong>Unidade Ex-Combatentes</strong>. Ao confirmar, ajustaremos a unidade
                      automaticamente para si.
                    </span>
                  </div>
                )}

                <div style={{ marginTop: 22 }}>
                  <button
                    type="submit"
                    className="mm-btn mm-btn-primary"
                    style={{ width: '100%', padding: '15px 24px' }}
                    disabled={submitting}
                  >
                    <span>
                      {submitting ? 'A gerar protocolo...' : 'Gerar protocolo e confirmar no WhatsApp'}
                    </span>
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>
                </div>
              </form>

              {confirmation && (
                <div className="mm-protocol-box" role="status" aria-live="polite">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5 }}>
                    <CheckCircle2 size={17} color="#82E3B1" />
                    <span>Pré-marcação pronta · {confirmation.unidadeFinal}</span>
                  </div>
                  <div className="mm-protocol-code">{confirmation.protocolo}</div>
                  {confirmation.aviso && (
                    <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-on-forest-soft)' }}>
                      {confirmation.aviso}
                    </p>
                  )}
                  <a
                    href={confirmation.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mm-btn mm-btn-primary"
                  >
                    <MessageCircle size={17} aria-hidden="true" />
                    <span>Enviar agora para o WhatsApp (+244 937 980 762)</span>
                  </a>
                </div>
              )}
            </div>

            <div className="mm-booking-side mm-reveal">
              <div className="mm-direct-card">
                <h3>Prefere falar directamente com a recepção?</h3>
                <p style={{ margin: 0, fontSize: 15, color: 'var(--ink-secondary)' }}>
                  A nossa equipa confirma vagas, valores de consulta e pontos de referência das
                  unidades em Luanda.
                </p>
                <div className="mm-direct-phones">
                  <a href="tel:+244937980762">
                    <Phone size={16} color="#B85A34" />
                    <span>+244 937 980 762 (WhatsApp & Principal)</span>
                  </a>
                  <a href="tel:+244942402781">
                    <Phone size={16} color="#B85A34" />
                    <span>+244 942 402 781 (Linha secundária)</span>
                  </a>
                </div>
                <div style={{ paddingTop: 4 }}>
                  <a
                    href="https://wa.me/244937980762?text=Ol%C3%A1%20Cl%C3%ADnica%20Muana%20Milunga!%20Gostaria%20de%20marcar%20atendimento."
                    target="_blank"
                    rel="noreferrer"
                    className="mm-btn mm-btn-forest mm-btn-sm"
                  >
                    <MessageCircle size={15} />
                    <span>Abrir WhatsApp oficial</span>
                  </a>
                </div>
              </div>

              <div>
                <span className="mm-eyebrow">Perguntas frequentes</span>
                <div className="mm-faq-list">
                  {FAQ_ITEMS.map((item, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={item.q} className="mm-faq-item">
                        <button
                          type="button"
                          className="mm-faq-q"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        >
                          <span>{item.q}</span>
                          <ChevronDown
                            size={17}
                            style={{
                              flexShrink: 0,
                              transform: isOpen ? 'rotate(180deg)' : 'none',
                              transition: 'transform 0.25s ease',
                            }}
                          />
                        </button>
                        {isOpen && <p className="mm-faq-a">{item.a}</p>}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="mm-footer">
        <div className="mm-wrap">
          <div className="mm-footer-grid">
            <div>
              <span className="mm-brand">
                <span className="mm-brand-mark">
                  <BrandMark size={26} />
                </span>
                <span className="mm-brand-text">
                  <span className="mm-brand-name">Clínica Muana Milunga</span>
                  <span className="mm-brand-sub">Consultório de Medicina Natural · Luanda</span>
                </span>
              </span>
              <p className="mm-footer-bio">
                Acompanhamento naturopático com o Dr. Délcio Lourenço em Ex-Combatentes e Viana, e
                ecografias acessíveis a 10.000 Kz na Unidade Ex-Combatentes.
              </p>
            </div>

            <div className="mm-footer-col">
              <h4>Navegação</h4>
              <ul>
                <li>
                  <a href="#ecografias">Ecografias (10.000 Kz)</a>
                </li>
                <li>
                  <a href="#especialidades">Especialidades</a>
                </li>
                <li>
                  <a href="#dr-delcio">Dr. Délcio Lourenço</a>
                </li>
                <li>
                  <a href="#unidades">Unidades</a>
                </li>
                <li>
                  <a href="#agendar">Marcar consulta</a>
                </li>
              </ul>
            </div>

            <div className="mm-footer-col">
              <h4>Unidades</h4>
              <ul>
                <li>Ex-Combatentes · Seg–Sáb 08h–18h</li>
                <li>Plus Code: 57J2+GRW, Luanda</li>
                <li>Viana · Seg–Sex 08h–16h · Sáb 08h–12h</li>
              </ul>
            </div>

            <div className="mm-footer-col">
              <h4>Contactos oficiais</h4>
              <ul>
                <li>
                  <a href="tel:+244937980762">+244 937 980 762 (WhatsApp)</a>
                </li>
                <li>
                  <a href="tel:+244942402781">+244 942 402 781</a>
                </li>
                <li>Luanda, Angola</li>
              </ul>
            </div>
          </div>

          <div className="mm-footer-bottom">
            <span>
              © {new Date().getFullYear()} Clínica Muana Milunga. Cuidado complementar que não
              substitui emergências hospitalares.
            </span>
            <a
              href="https://www.organicmidia.art/"
              target="_blank"
              rel="noreferrer"
              className="mm-organic-seal"
            >
              <span>engineered by</span>
              <strong>Organic</strong>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};
