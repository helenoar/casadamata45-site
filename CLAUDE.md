# Casa da Mata 45, site "experiência"

**Anfitriã:** Letícia Carneiro · **Responsável:** Heleno (helenoando@gmail.com)
**URL:** https://casadamata45.vercel.app
**Código antigo (site multipágina):** repositório helenoar/casadamata-site, projeto separado, fora do ar na Vercel.

## O que é
Página única em tela cheia: as fotos passam conforme a rolagem (fica fixa na tela, sem travar o scroll), cada tela com uma frase que só diz o que a foto mostra. Depois vêm avaliações, anfitriã, região, FAQ e a chamada final para o Airbnb. O botão do Airbnb fica sempre visível.

## Stack
Next.js (TypeScript), CSS Modules, Jost (next/font). Sem Tailwind. Deploy automático na Vercel a cada push na `main`.

## Onde editar
- Cenas, fotos e frases: `content/data/experiencia.ts`
- Estilo: `components/experiencia/experiencia.module.css`
- Avaliações, anfitriã, FAQ, distâncias: `content/data/*.ts` (fonte única: Airbnb)
- Fotos: `public/images/` (máx. 2400 px, nomes sem espaço)
- Painel de ajustes visual: abra `/?ajustes=1` (tamanhos, posição, círculo do "45"); os valores copiados vêm para o Claude.

## Regras
- Sempre escrever "Casa da Mata 45". O 45 vai no círculo do título (proporções na skill `selo-circular-proporcional`).
- Foto e frase têm que combinar. Não inventar claims. A casa NÃO tem xampu nem condicionador, só sabonete (o Airbnb/amenities antigos listam errado).
- A avaliação do Pedro (id 21) fica de fora: cita "Rodrigo", ainda não confirmado com a cliente.
- CTAs sempre apontam para o Airbnb: https://www.airbnb.com.br/h/casadamata45
- Paleta: oliva #819c5d, oliva escuro #4d5c30, terracota #8a4b2f, off #eee8dc / #f9efdc. Tipografia: Jost leve (300).
