---
version: alpha
name: Clínica Muana Milunga
description: Sistema de design editorial e clínico para a Clínica Muana Milunga (Consultório de Medicina Natural, Luanda, Angola) — identidade oficial reconstruída em vector, fotografia real do Dr. Délcio Lourenço, medicina natural e diagnóstico por ecografia.
---

# Clínica Muana Milunga — Design System (`DESIGN.md`)

## Overview

A **Clínica Muana Milunga — Consultório de Medicina Natural** (Luanda, Angola) combina medicina natural, naturopatia e diagnóstico por ecografia com proximidade comunitária, acessibilidade e responsabilidade clínica. Este sistema de design integra a **marca oficial reconstruída em vector** (coroa de 13 folhas botânicas em azul cerúleo, figura humana entrelaçada e mãos acolhedoras em âmbar vital) com uma direcção editorial quente enraizada na luz natural de Luanda, no verde botânico profundo do embondeiro e nos retratos reais do **Dr. Délcio Lourenço** — rosto público e único profissional apresentado na área de equipa.

- **Personalidade:** Acolhedora, clara, digna, próxima e eticamente responsável.
- **Público:** População de Luanda que procura acompanhamento em saúde masculina (urologia), saúde feminina (ginecologia), equilíbrio digestivo, vascular, metabólico e exames de ecografia acessíveis (`10.000 Kz` na unidade Ex-Combatentes).
- **Integridade editorial e fotográfica:** As 5 fotografias do Dr. Délcio Lourenço e o logótipo oficial são activos reais fornecidos pela clínica. Fotografias de ambientes clínicos (sala de ecografia e botânica) permanecem explicitamente sinalizadas como *direcção de arte ilustrativa* até sessão fotográfica das instalações. Dados não confirmados pela administração (unidades não validadas, preços de campanhas datadas, biografia académica não comprovada) permanecem rigorosamente ocultos.

## Colors

A paleta une as duas cores institucionais do emblema oficial (**Azul Cerúleo Oficial `#0B8AD9`** e **Âmbar Vital `#EE9E23`**) a uma arquitetura editorial de alto contraste WCAG baseada em **Linho Quente (`#F7F4EE`)**, **Verde Embondeiro (`#143A2F`)** e **Terracota Luanda (`#A9431E`)**.

- **Primary (`#143A2F` · Verde Embondeiro):** Autoridade botânica, títulos, navegação principal e faixas institucionais. Contraste superior a 11:1 sobre linho claro (WCAG AAA).
- **Secondary (`#2B6251` · Verde Folha):** Superfícies secundárias, etiquetas de confirmação clínica e ícones de apoio em fundo claro. Nunca usar como texto sobre fundo escuro.
- **Tertiary (`#A9431E` · Terracota Luanda):** Acento de acção primária (CTA de agendamento, chamada telefónica e destaque de ecografia). Contraste 6,2:1 com texto marfim (`#FFFDF9`).
- **Brand Cerulean (`#0B8AD9`) & Cerulean Deep (`#0969A8`):** Azul oficial das 13 folhas e do wordmark *Muana Milunga*. Para texto pequeno sobre fundos claros, usar a variante derivada **Cerúleo Profundo (`#0969A8`)**, que garante contraste WCAG AA (5,7:1).
- **Brand Amber (`#EE9E23` · Âmbar Vital):** Dourado-âmbar oficial das mãos acolhedoras e figura central do emblema. Sobre fundos escuros (`#143A2F` / `#0D1B17`) atinge contraste AA/AAA; sobre fundos claros é estritamente reservado ao emblema e filetes (nunca para texto corrido).
- **Neutral (`#F7F4EE` · Linho Quente):** Base editorial diurna, mais orgânica e acolhedora que branco hospitalar frio.

```yaml
colors:
  primary: "#143A2F"
  on-primary: "#FFFDF9"
  secondary: "#2B6251"
  on-secondary: "#FFFDF9"
  tertiary: "#A9431E"
  on-tertiary: "#FFFDF9"
  brand-cerulean: "#0B8AD9"
  cerulean-deep: "#0969A8"
  brand-amber: "#EE9E23"
  neutral: "#F7F4EE"
  error: "#A82920"
  on-error: "#FFFDF9"
  light:
    surface: "#F7F4EE"
    surface-container: "#FFFDF9"
    surface-container-low: "#EFEAE0"
    on-surface: "#143A2F"
    on-surface-muted: "#44534D"
    outline: "#D5CFC3"
    accent: "#A9431E"
    on-accent: "#FFFDF9"
  dark:
    surface: "#0D1B17"
    surface-container: "#152822"
    surface-container-low: "#10211C"
    on-surface: "#F2EFE7"
    on-surface-muted: "#B2C2BA"
    outline: "#274037"
    accent: "#E0865E"
    on-accent: "#0D1B17"
    error: "#F08074"
```

## Typography

A estratégia tipográfica une **Fraunces** (serifa óptica suave de carácter editorial e humano) nos títulos principais, **Plus Jakarta Sans** na interface, wordmark web da marca, corpo de texto, navegação e formulários, e **JetBrains Mono** estritamente para algarismos tabulares e dados clínicos estruturados (`10.000 Kz`, horários `08h00–18h00`, códigos Plus Code e tokens técnicos).

- **Display e Títulos (`Fraunces`):** Transmite calma, sabedoria natural e autoridade humana sem frieza corporativa.
- **Corpo e Interface (`Plus Jakarta Sans`):** Leitura confortável a partir de 16 px em telemóveis e ecrãs largos, acompanhando a geometria limpa do logótipo oficial *Muana Milunga*.
- **Dados Tabulares (`JetBrains Mono`):** Uso disciplinado exclusivamente para valores numéricos, horários, telefones e documentação de tokens — nunca em parágrafos nem na navegação principal.

```yaml
typography:
  display:
    fontFamily: Fraunces
    fontSize: 64px
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Fraunces
    fontSize: 44px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: -0.025em
  headline-md:
    fontFamily: Fraunces
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Fraunces
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: -0.015em
  title-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.65
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.65
  body-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: 700
    lineHeight: 1.2
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: 0.04em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0.1em
  metric-mono:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.02em
```

## Layout

O sistema utiliza uma grelha fluida móvel de 4 colunas e uma grelha editorial de 12 colunas em desktop (largura máxima de `1240px`), apoiada por **Container Queries** nos cartões de ecografia, unidades e especialidades para que cada bloco se adapte ao seu contentor e não apenas ao viewport.

- **Ritmo espacial:** Escala estrita de múltiplos de `4px` e `8px`, com respiro generoso entre secções (`48px` a `96px`) para leitura serena em páginas de saúde.
- **Alvos tácteis:** Todo o elemento interactivo (botões, cartões seleccionáveis, selectores da galeria do Dr. Délcio, accordions e campos) garante no mínimo `48px` de altura para utilização confortável em telemóvel.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px
  container: 1240px
  sm-grid:
    gutter: 16px
    margin: 16px
    columns: 4
  lg-grid:
    gutter: 24px
    margin: 32px
    columns: 12
```

## Elevation & Depth

A hierarquia visual constrói-se através de **camadas tonais e filetes subtis de 1 px**, evitando sombras pesadas ou efeitos artificiais.

- **Nível 0 (Base):** Linho Quente (`#F7F4EE`) em modo claro ou Verde Obsidiana (`#0D1B17`) em modo escuro.
- **Nível 1 (Cartões e Painéis):** Marfim Puro (`#FFFDF9`) ou Verde Copa (`#152822`) com contorno de 1 px (`outline`).
- **Nível 2 (Faixas de Destaque / Modal):** Contraste invertido em Verde Embondeiro (`#143A2F`) para a capa editorial e secção de ecografias, e `<dialog>` nativo com `::backdrop` escurecido a 62% de opacidade.

## Shapes

A assinatura geométrica da Clínica Muana Milunga é o **canto botânico assimétrico** — um arco orgânico diagonal inspirado nas 13 folhas do emblema oficial (`24px 4px 24px 4px` em superfícies editoriais e `16px 4px 16px 4px` em cartões), equilibrado por cantos contidos (`8px`) em campos de formulário para máxima precisão clínica.

```yaml
rounded:
  none: 0px
  sm: 4px
  md: 8px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

O movimento segue um ritmo calmo e respiratório: rápido no feedback imediato, sereno na entrada de superfícies e mais célere na saída. Nunca se animam propriedades de layout (`width`, `height`, `top`, `left`), recorrendo apenas a `transform` e `opacity`.

- **Micro-interacções (hover, foco, selecção):** `140ms` com curva `cubic-bezier(0.2, 0, 0, 1)`.
- **Entrada de `<dialog>` e `[popover]`:** `260ms` com `@starting-style` e `transition-behavior: allow-discrete`.
- **Saída de sobreposições:** `180ms` (`ease-in`) — saída sempre mais rápida que a entrada.
- **Revelação em scroll:** `animation-timeline: view()` protegida por `@supports ((animation-timeline: view()) and (animation-range: entry))` e desactivada sob `prefers-reduced-motion: reduce`.

```css
/* Tokens normativos de movimento em tokens.css */
--dur-fast: 140ms;    /* cubic-bezier(0.2, 0, 0, 1) */
--dur-enter: 260ms;   /* cubic-bezier(0.2, 0, 0, 1) */
--dur-exit: 180ms;    /* cubic-bezier(0.3, 0, 1, 1) */
--dur-reveal: 480ms;  /* cubic-bezier(0.2, 0.7, 0.2, 1) */
```

## Voice & Content Strategy

- **Tom de voz:** Próximo, claro e eticamente responsável. Fala directamente à população de Luanda com calor humano, sem jargão hermético e sem promessas absolutas de cura.
- **Capitalização:** Frase normal (*sentence case*) em títulos, botões, rótulos e navegação. Nomes próprios (Ex-Combatentes, Viana, Dr. Délcio Lourenço, Luanda, Muana Milunga) mantêm iniciais maiúsculas.
- **Terminologia:** Usar «Unidade» (Ex-Combatentes, Viana), «Ecografia» (nunca «ultra-som» como termo principal), «Consultório de Medicina Natural», «Acompanhamento naturopático» ou «Consulta» (nunca «cura garantida»).
- **Rótulos de acção:** Verbos concretos orientados ao passo seguinte («Marcar consulta ou ecografia», «Enviar pelo WhatsApp», «Ligar para a clínica»), nunca rótulos vagos como «Enviar» ou «OK».
- **Estados vazios, de erro e de validação:** Erros de formulário aparecem apenas após interacção (`:user-invalid`), indicam claramente o motivo e como corrigir. Quando o utilizador escolhe ecografia na unidade Viana, o sistema alerta de imediato que as ecografias são exclusivas da unidade Ex-Combatentes.
- **Números, datas e unidades:** Valores em Kwanzas com separador de milhar por ponto e espaço antes da sigla (`10.000 Kz`). Horários no formato angolano/português `08h00 às 18h00`. Telefones com indicativo internacional `+244 937 980 762`.

## Components

Os componentes base partilham tokens únicos em `tokens.css` e cobrem os cinco estados interactivos (`default`, `hover`, `focus-visible`, `active`, `disabled`) mais estados de erro e vazio.

- **Botões:** Primário (`button-primary` em Terracota com texto marfim), Secundário (`button-secondary` em Verde Embondeiro ou contorno), e Ligação directa. Altura mínima `48px`.
- **Cartão de Ecografia (`card-exam`):** Seleccionável por clique ou teclado, filtrável por categoria clínica, apresenta o nome do exame, o valor confirmado (`10.000 Kz`) e a unidade exclusiva (`Ex-Combatentes`).
- **Galeria do Profissional (`dr-delcio-showcase`):** Apresenta exclusivamente o **Dr. Délcio Lourenço** através das suas 5 fotografias reais optimizadas em WebP responsivo, com enquadramento facial preservado (`object-position: center 15%`) e troca interactiva de fotografia em destaque.
- **Campos de Formulário (`input-field`):** Rótulos visíveis acima do campo, dicas de formato antes do controlo e validação após interacção com sincronização `aria-invalid` e `aria-describedby`.
- **Modais e Popovers:** `<dialog>` nativo com `overscroll-behavior: contain`, `closedby="any"` e `[popover]` para esclarecimentos rápidos.

```yaml
components:
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.lg}"
    padding: 16px
    height: 48px
  button-secondary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.lg}"
    padding: 16px
    height: 48px
  button-dark-primary:
    backgroundColor: "{colors.dark.accent}"
    textColor: "{colors.dark.on-accent}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.lg}"
    padding: 16px
    height: 48px
  badge-verified:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 8px
  brand-wordmark-light:
    backgroundColor: "{colors.light.surface-container}"
    textColor: "{colors.cerulean-deep}"
    typography: "{typography.title-md}"
  brand-highlight-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.brand-amber}"
    typography: "{typography.label-md}"
  card-surface:
    backgroundColor: "{colors.light.surface-container}"
    textColor: "{colors.light.on-surface}"
    rounded: "{rounded.xl}"
    padding: 24px
  card-surface-dark:
    backgroundColor: "{colors.dark.surface-container}"
    textColor: "{colors.dark.on-surface}"
    rounded: "{rounded.xl}"
    padding: 24px
  input-field:
    backgroundColor: "{colors.light.surface-container}"
    textColor: "{colors.light.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 16px
  alert-error:
    backgroundColor: "{colors.error}"
    textColor: "{colors.on-error}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.md}"
    padding: 12px
```

## Do's and Don'ts

- Do usar exclusivamente o emblema oficial reconstruído em vector (`assets/logo/*.svg` / `#mm-mark`) mantendo íntegra a geometria das 13 folhas, figura central e mãos acolhedoras.
- Do apresentar **apenas o Dr. Délcio Lourenço** na área de profissionais, utilizando as suas 5 fotografias reais optimizadas em WebP (`assets/team/dr-delcio-01..05.webp`).
- Do sinalizar explicitamente imagens de ambientes (sala de ecografia, mesa botânica) como *direcção de arte ilustrativa* até substituição por fotografia real das instalações.
- Do manter o preço de `10.000 Kz` exclusivamente associado às 10 ecografias confirmadas na unidade Ex-Combatentes.
- Do exibir apenas as duas unidades confirmadas (Ex-Combatentes e Viana) até validação administrativa das restantes.
- Don't inventar outros profissionais, biografia académica, universidades, números de ordem, anos de fundação, testemunhos ou avaliações com estrelas.
- Don't usar Âmbar Vital (`#EE9E23`) para texto corrido sobre fundo claro nem Verde Folha (`#2B6251`) para texto sobre fundo escuro.
- Don't publicar preços de campanhas passadas (`4.000 Kz` ou `5.000 Kz`) como tabela fixa actual nem prometer cura absoluta de patologias.
