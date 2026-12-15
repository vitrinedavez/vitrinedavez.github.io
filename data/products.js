/**
 * Configuração da vitrine e catálogo de produtos.
 *
 * Como editar:
 * 1. Preencha `affiliateTag` com seu ID de Associado da Amazon Brasil (ex.: "seucanal-20"),
 *    caso divulgue links da Amazon. Deixe vazio ("") se não utilizar.
 * 2. Edite ou adicione objetos no array `PRODUCTS_CATALOG`.
 * 3. Em `source`, informe a loja de origem do produto (ex.: "Amazon", "Shopee",
 *    "Shein", "Mercado Livre", "AliExpress").
 * 4. Em `url`, informe o link direto do produto na respectiva loja.
 */

window.STORE_CONFIG = {
  storeName: "Vitrine da Vez",
  tagline: "Curadoria de ofertas na Amazon, Shopee, Shein, Mercado Livre e AliExpress",
  heroTitle: "Ofertas e Achadinhos Selecionados",
  heroSubtitle:
    "Produtos testados e bem avaliados das principais lojas online. Clique para conferir o preço atualizado e disponibilidade direto na loja oficial.",
  affiliateTag: "",
  showAffiliateNotice: true,
  currencyLocale: "pt-BR",
  currencyCode: "BRL",
};

window.PRODUCTS_CATALOG = [
  {
    id: "kindle-11",
    title: "Kindle 16 GB (Geração mais recente) – Tela antirreflexo 6\"",
    category: "Tecnologia",
    source: "Amazon",
    featured: true,
    price: 499.0,
    oldPrice: 599.0,
    rating: 4.9,
    reviewCount: 4820,
    image: "assets/images/kindle.svg",
    shortDescription:
      "Leve, compacto e com bateria que dura semanas. Ideal para ler em qualquer lugar sem cansar a vista.",
    highlights: [
      "Tela de 6\" com 300 ppi e iluminação embutida ajustável",
      "16 GB de armazenamento para milhares de eBooks",
      "Carregamento via USB-C e bateria de longa duração",
    ],
    url: "https://www.amazon.com.br/s?k=Kindle+16GB",
  },
  {
    id: "air-fryer-inox",
    title: "Fritadeira Elétrica Air Fryer 5L Inox Painel Digital",
    category: "Casa & Cozinha",
    source: "Mercado Livre",
    featured: true,
    price: 349.9,
    oldPrice: 489.9,
    rating: 4.8,
    reviewCount: 2310,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTD4xleHG9KFP1t0LfmFnq8Y2WJzfnJ3pu3s1-AGOFmvQySUmhH_wmDlv0&s=10",
    shortDescription:
      "Cesto antiaderente removível de 5 litros, timer sonoro e controle de temperatura até 200°C.",
    highlights: [
      "Capacidade família de 5 litros com cesto quadrado",
      "8 receitas pré-programadas no painel touch",
      "Grelha removível fácil de limpar",
    ],
    url: "https://lista.mercadolivre.com.br/air-fryer-5l-inox",
  },
  {
    id: "echo-pop",
    title: "Echo Pop Smart Speaker compacto com Alexa",
    category: "Tecnologia",
    source: "Amazon",
    featured: true,
    price: 249.0,
    oldPrice: 349.0,
    rating: 4.8,
    reviewCount: 6150,
    image: "assets/images/echopop.svg",
    shortDescription:
      "Controle músicas, alarmes e dispositivos de casa inteligente apenas com comandos de voz.",
    highlights: [
      "Som direcional nítido para quartos e escritórios",
      "Compatível com lâmpadas e tomadas inteligentes Wi-Fi",
      "Botão físico para desligar o microfone",
    ],
    url: "https://www.amazon.com.br/s?k=Echo+Pop+Alexa",
  },
  {
    id: "mouse-ergonomico",
    title: "Mouse Sem Fio Ergonômico Silencioso Multi-Dispositivo",
    category: "Escritório",
    source: "AliExpress",
    featured: false,
    price: 129.9,
    oldPrice: 169.9,
    rating: 4.7,
    reviewCount: 940,
    image: "assets/images/mouse.svg",
    shortDescription:
      "Cliques silenciosos, conexão Bluetooth + receptor USB e alternância rápida entre notebook e tablet.",
    highlights: [
      "Conexão dupla Bluetooth e 2.4 GHz",
      "DPI ajustável para produtividade e precisão",
      "Design ergonômico para longas horas de trabalho",
    ],
    url: "https://pt.aliexpress.com/wholesale?SearchText=mouse+sem+fio+ergonomico",
  },
  {
    id: "garrafa-termica",
    title: "Garrafa Térmica Inox Parede Dupla 750ml",
    category: "Casa & Cozinha",
    source: "Shopee",
    featured: false,
    price: 79.9,
    oldPrice: 109.9,
    rating: 4.8,
    reviewCount: 1580,
    image: "assets/images/garrafa.svg",
    shortDescription:
      "Mantém bebidas geladas por até 24h e quentes por até 12h sem suar por fora.",
    highlights: [
      "Aço inoxidável 304 livre de BPA",
      "Vedação antivazamento para mochila e academia",
      "Pintura texturizada resistente a riscos",
    ],
    url: "https://shopee.com.br/search?keyword=garrafa+termica+inox+750ml",
  },
  {
    id: "livro-habitos-atomicos",
    title: "Hábitos Atômicos – Um método fácil e comprovado (Capa comum)",
    category: "Livros",
    source: "Amazon",
    featured: true,
    price: 44.9,
    oldPrice: 64.9,
    rating: 4.9,
    reviewCount: 11200,
    image: "assets/images/livro.svg",
    shortDescription:
      "Best-seller de James Clear sobre como pequenas mudanças diárias geram resultados extraordinários.",
    highlights: [
      "Leitura prática com exemplos aplicáveis à rotina",
      "Um dos livros de produtividade mais bem avaliados",
      "Edição em português com entrega rápida",
    ],
    url: "https://www.amazon.com.br/s?k=Habitos+Atomicos+James+Clear",
  },
  {
    id: "luminaria-led",
    title: "Luminária de Mesa LED Articulada com Carregador USB",
    category: "Escritório",
    source: "Shopee",
    featured: false,
    price: 114.9,
    oldPrice: null,
    rating: 4.6,
    reviewCount: 410,
    image: "assets/images/luminaria.svg",
    shortDescription:
      "3 temperaturas de cor e controle de brilho touch para leitura, estudo e chamadas de vídeo.",
    highlights: [
      "Luz branca fria, neutra ou quente sem cintilação",
      "Haste flexível para direcionar o foco",
      "Alimentação USB prática para usar no PC ou tomada",
    ],
    url: "https://shopee.com.br/search?keyword=luminaria+mesa+led+articulada",
  },
  {
    id: "kit-skincare",
    title: "Sérum Facial Vitamina C + Ácido Hialurônico 30ml",
    category: "Beleza & Cuidado",
    source: "Shein",
    featured: false,
    price: 59.9,
    oldPrice: 84.9,
    rating: 4.7,
    reviewCount: 3290,
    image: "assets/images/serum.svg",
    shortDescription:
      "Textura leve de rápida absorção para hidratação diária e uniformização do tom da pele.",
    highlights: [
      "Fórmula leve ideal para pele mista e oleosa",
      "Uso diurno e noturno antes do protetor solar",
      "Frasco conta-gotas de vidro âmbar",
    ],
    url: "https://br.shein.com/pdsearch/serum%20vitamina%20c/",
  },
];
