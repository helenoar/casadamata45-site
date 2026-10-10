// Cenas da página /experiencia (história de fotos que passam conforme a rolagem).
// Regra: cada frase só diz o que a foto mostra, e cada fato vem dos dados da casa
// (property.ts, amenities.ts, location-facts.ts). Não inventar claims.
//
// ATENÇÃO — banheiro: amenities.ts lista "Xampu" e "Condicionador", mas a casa só
// oferece sabonete (confirmado pela equipe em 2026-10-09). Por isso nenhuma cena
// abaixo cita xampu ou condicionador.

export type SceneFact = { value: string; label: string };

export type ExperienciaScene = {
  /** Caminho em /public/images (com espaços, quando o arquivo tem). */
  src: string;
  alt: string;
  eyebrow: string;
  title: string;
  sub?: string;
  chips?: string[];
  facts?: SceneFact[];
};

export const experienciaScenes: ExperienciaScene[] = [
  {
    src: "/images/casa-container.jpg",
    alt: "Casa contêiner verde com varanda de madeira entre as árvores",
    eyebrow: "Nova Lima · Minas Gerais",
    title: "Casa da Mata",
    sub: "Conforto e elegância no meio da Mata Atlântica.",
    chips: ["★ 5,0 · 21 avaliações", "Superhost", "Preferido dos hóspedes"],
  },
  {
    src: "/images/varanda-rede.jpg",
    alt: "Rede na varanda de madeira com mesa e taças, com a mata ao fundo",
    eyebrow: "A varanda",
    title: "Uma rede, uma mesa e a mata na frente",
    sub: "Descanso, conforto e inspiração.",
  },
  {
    src: "/images/quarto.jpg",
    alt: "Quarto com cama de casal e janelas grandes para a varanda",
    eyebrow: "O quarto",
    title: "Acorde com a mata na janela",
    chips: ["Cortinas blackout", "Roupa de cama de algodão Buddemeyer"],
  },
  {
    src: "/images/ambiente-integrado.jpg",
    alt: "Ambiente integrado com cama, cozinha, mesa de jantar e closet",
    eyebrow: "Por dentro",
    title: "Cama, cozinha e closet num só espaço",
    sub: "Com ar-condicionado e aquecedor.",
    facts: [
      { value: "2", label: "hóspedes" },
      { value: "1", label: "quarto" },
      { value: "1", label: "banheiro" },
    ],
  },
  {
    src: "/images/cozinha.jpg",
    alt: "Cozinha com fogão, geladeira, forno e liquidificador",
    eyebrow: "A cozinha",
    title: "Cozinha completa",
    chips: ["Fogão a gás", "Forno", "Geladeira", "Cafeteira", "Liquidificador"],
  },
  {
    src: "/images/banheiro.jpg",
    alt: "Banheiro com azulejos brancos, pia de madeira e box de vidro",
    eyebrow: "O banheiro",
    title: "Banheiro com água quente",
    sub: "Box de vidro, pia de madeira e tudo à mão.",
    chips: ["Água quente", "Secador de cabelo"],
  },
  {
    src: "/images/toalhas.jpg",
    alt: "Toalhas brancas em uma cesta e conchas sobre uma prateleira de madeira",
    eyebrow: "Os detalhes",
    title: "Toalhas macias e sabonete",
    sub: "Itens básicos de banho e sabonete para o corpo.",
  },
  {
    src: "/images/quintal-chuveiro.jpg",
    alt: "Quintal gramado com chuveiro externo de madeira e mesa ao fundo",
    eyebrow: "Lá fora",
    title: "1.000 m² só seus",
    sub: "Quintal gramado e cercado, no meio da mata.",
    chips: ["Chuveiro externo", "Mesa ao ar livre"],
  },
  {
    src: "/images/fogo-de-chao.jpg",
    alt: "Fogo de chão circular de pedra entre as árvores",
    eyebrow: "Fogo de chão",
    title: "Uma fogueira entre as árvores",
    sub: "Para as noites sob céu estrelado.",
  },
  {
    src: "/images/redes.jpg",
    alt: "Duas redes penduradas entre as árvores do quintal",
    eyebrow: "Redes",
    title: "Balançar sem pressa",
    sub: "Um redário entre as árvores do quintal.",
  },
  {
    src: "/images/jantar-externo.jpg",
    alt: "Mesa de madeira posta com pratos e taças, com a floresta ao fundo",
    eyebrow: "Jantar",
    title: "Mesa posta na mata",
    sub: "Área de jantar externa, com a floresta ao fundo.",
  },
  {
    src: "/images/varanda-noite.jpg",
    alt: "Varanda da casa iluminada à noite, com a rede e a mata ao redor",
    eyebrow: "À noite",
    title: "A varanda acesa",
    sub: "Silêncio, mata ao redor e a rede esperando.",
  },
  {
    src: "/images/regiao-macacos.jpg",
    alt: "Capela branca e azul em São Sebastião das Águas Claras",
    eyebrow: "Perto",
    title: "A vila de Macacos",
    sub: "São Sebastião das Águas Claras.",
    facts: [{ value: "3 km", label: "da casa" }],
  },
  {
    src: "/images/regiao-vale-do-sol.jpg",
    alt: "Vista das montanhas do Vale do Sol",
    eyebrow: "Perto",
    title: "Vale do Sol",
    sub: "Trilha fácil com vistas panorâmicas.",
    facts: [{ value: "6 km", label: "da casa" }],
  },
  {
    src: "/images/regiao-trilhas.jpg",
    alt: "Piscina natural de águas claras entre pedras",
    eyebrow: "Natureza",
    title: "Trilhas e cachoeiras",
    sub: "Ribeirão dos Macacos a 2 km. Cachoeira Marumbé a 10 km.",
  },
];

/** Foto de fundo da chamada final (última cena). */
export const experienciaFinalPhoto = {
  src: "/images/deck-rede.jpg",
  alt: "Casa contêiner com deck e rede entre as árvores",
};
