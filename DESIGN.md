# DESIGN.md — Clínica Muana Milunga (`v4.0 · Casa Botânica de Cuidado`)

> **Documento interno de engenharia e direcção de arte.** Este ficheiro guia todas as decisões visuais, tipográficas, cromáticas e de conversão do site oficial da Clínica Muana Milunga e não é exposto aos visitantes.

## 1. Direcção Criativa & Tese Visual

- **Conceito:** *Casa Botânica de Cuidado* — uma clínica editorial de medicina natural e diagnóstico ecográfico em Luanda que transmite calor humano, serenidade arquitectónica e desejo imediato de marcação no primeiro segundo de abertura.
- **Referências Awwwards estudadas:** *Calmlyss — Health & Wellness* (herói fotográfico full-bleed com barra flutuante e tipografia serifada editorial), *MOOI Cosmetic Clinic* (enquadramento limpo sem ruído), *Clínica Dental Dr. M. Esteve* (autoridade clínica acolhedora).
- **Regras Anti-Clichê (Obrigatórias):**
  - **Paleta única e definitiva** (sem botão de modo claro/escuro).
  - **Zero traços decorativos antes de textos** (`—`, linhas de eyebrow, numerações artificiais `01 / 02 / 03`).
  - **Zero 3D gratuito e zero preloader** — a fotografia real e a tipografia abrem instantaneamente.
  - **Zero links públicos para Design System ou 404**.

## 2. Paleta Cromática Única (Terra Angolana & Botânica Profunda)

| Token | Hex | Aplicação |
|---|---|---|
| `--bg-canvas` | `#F6F1E9` | Fundo principal cal/linho aquecido ao sol |
| `--bg-surface` | `#FFFFFF` | Cartões clínicos elevados, barra de reserva e formulários |
| `--bg-warm` | `#EDE5D8` | Travertino suave para separações tácteis e pílulas neutras |
| `--bg-forest` | `#0F261D` | Floresta botânica profunda (Hero atmosférico, Estúdio de Ecografias, Rodapé) |
| `--bg-forest-2` | `#173529` | Superfície elevada dentro das faixas botânicas |
| `--ink-primary` | `#14231C` | Texto principal de alto contraste (AAA sobre `#F6F1E9` e `#FFFFFF`) |
| `--ink-secondary` | `#4A5B52` | Parágrafos e legendas |
| `--ink-muted` | `#74837B` | Metadados subtis |
| `--accent-clay` | `#B85A34` | Terracota angolana — CTA primário de marcação e desejo |
| `--accent-clay-hover` | `#9C4826` | Hover do CTA primário |
| `--accent-gold` | `#C89242` | Ocre solar — destaques serifados em itálico e tarifa `10.000 Kz` |
| `--accent-leaf` | `#236B4E` | Verde botânico vivo — estado "Aberta agora" |

## 3. Tipografia

- **Display / Editorial:** `Cormorant Garamond` (500, 600, 700 + Itálico 500/600) — elegância orgânica, autoridade humana e calor editorial.
- **Interface & Leitura:** `Plus Jakarta Sans` (400, 500, 600, 700) — legibilidade impecável em desktop e telemóvel.
- **Dados Clínicos & Códigos:** `JetBrains Mono` (500, 600) — preços (`10.000 Kz`), horários WAT e protocolos (`MM-XXXX`).

## 4. Movimento & Transições

- Curva principal: `cubic-bezier(0.22, 1, 0.36, 1)` (`280ms`–`480ms`).
- Revelação suave por `IntersectionObserver` em blocos de conteúdo (`translateY(14px)` → `0`), respeitando automaticamente `@media (prefers-reduced-motion: reduce)`.
- Micro-interacções tácteis nos botões de marcação (`translateY(-1px)` e sombra quente) e troca fluida de fotografias na galeria real do Dr. Délcio Lourenço.

## 5. Arquitectura de Conversão

1. **Hero Full-Bleed Cinematográfico + Barra de Marcação Imediata:** O visitante escolhe *Ecografia (10.000 Kz)* ou *Consulta de Medicina Natural*, selecciona o exame/área e unidade e reserva logo acima da dobra.
2. **Estúdio de Ecografias (`10.000 Kz` · Ex-Combatentes):** Filtro limpo por categoria, os 10 exames confirmados, preparo imediato e agendamento em 1 toque.
3. **Especialidades de Medicina Natural + Orientador Clínico (`/api/triage`):** Fotografia botânica real de estúdio (`ervas-linho.jpg`) + triagem inteligente + 5 áreas clínicas confirmadas.
4. **Dr. Délcio Lourenço:** Galeria editorial interactiva com as 5 fotografias reais oficiais + campanhas sazonais.
5. **Unidades Ex-Combatentes & Viana (`/api/status`):** Estado ao vivo em hora de Luanda (WAT) + validação de exclusividade de ecografias.
6. **Concierge de Marcação (`/api/marcacao`) + FAQ + Rodapé Editorial (`engineered by Organic`).**
