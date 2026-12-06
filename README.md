# Clínica Muana Milunga — Consultório de Medicina Natural & Ecografias (`v2.0`)

Evolução completa (`v1.0 Estático` → `v2.0 Full-Stack Node.js + React + Three.js / WebGL + Blender 5.3 PBR`) do portal oficial da **Clínica Muana Milunga**, em Luanda, Angola.

- **Repositório GitHub:** `https://github.com/Welltonjoao/clinica-muana-milunga`
- **Produção Vercel:** `https://clinica-muana-milunga.vercel.app`
- **Profissional Oficial:** **Dr. Délcio Lourenço** (*Naturopata · «Naturopata do Povo»*)
- **Unidades Confirmadas:**
  - **Unidade Ex-Combatentes:** `Seg–Sáb 08h00–18h00` · Consultas + **10 tipos de Ecografia a `10.000 Kz`** (`57J2+GRW, Luanda`)
  - **Unidade Viana:** `Seg–Sex 08h00–16h00` · `Sáb 08h00–12h00` · Consultas de Medicina Natural
- **Contactos Oficiais:** `+244 937 980 762` (WhatsApp & Principal) · `+244 942 402 781`

---

## Evolução Técnica `v1.0` → `v2.0`

1. **Ativos 3D PBR Autorais em Blender 5.3 (`scripts/build-milunga-3d.py`):**
   - `public/models/ultrasound-probe.glb` (`79.9 KB`): Transdutor ecográfico médico convexo 3D com lente acústica cerúlea e anéis de pulso no **Estúdio Interactivo de Ecografias (`10.000 Kz`)**.
   - `public/models/apothecary-dropper.glb` (`56.1 KB`), `stone-mortar.glb` (`98.6 KB`) e `botanical-leaf.glb` (`10.6 KB`): Frasco conta-gotas âmbar com rótulo dinâmico `CanvasTexture` + almofariz em basalto e ervas frescas para explorar em `360°` as **5 Especialidades Clínicas**.
2. **Motor Clínico Backend Node.js (`server/clinicalEngine.mjs`, `server/index.mjs`, `api/*.js`):**
   - `GET /api/status`: Estado em tempo real (`Africa/Luanda` WAT) das unidades **Ex-Combatentes** e **Viana** + campanha sazonal activa.
   - `POST /api/triage`: **Orientador Clínico** que cruza a área de acompanhamento com o exame complementar e o guia prático de preparação (*jejum*, *bexiga cheia* ou *exame directo*).
   - `POST /api/marcacao`: Emissor validado do **Protocolo `MM-XXXX`** com bloqueio inteligente de conflito Viana vs Ex-Combatentes para ecografias e envio directo para o WhatsApp `+244 937 980 762`.
3. **UX Tátil Móvel & Acessibilidade:**
   - Controlo 3D direcional (`touch-action: pan-y`) que permite rodar os elementos 3D na horizontal sem bloquear o scroll vertical no telemóvel, modo Claro/Escuro nativo e zero fugas de memória WebGL.

---

engineered by **Organic** (`https://www.organicmidia.art/`)
