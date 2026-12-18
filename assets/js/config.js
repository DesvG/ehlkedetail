/**
 * Ehlke Detail — Configuração Centralizada de Dados, Contato e Mídia
 */
export const SITE_CONFIG = {
  brand: 'Ehlke Detail',
  phoneDisplay: '(41) 9 8891-4268',
  phoneRaw: '+5541988914268',
  whatsappBase:
    'https://api.whatsapp.com/send/?phone=%2B5541988914268&text=',
  whatsappTail: '&type=phone_number&app_absent=0&utm_source=ig',
  instagram: '@ehlkedetail',
  instagramUrl: 'https://www.instagram.com/ehlkedetail',
  address: {
    street: 'Rua Primeiro Ministro Brochado da Rocha, n 3',
    city: 'Curitiba',
    state: 'PR',
    zip: '82120-100',
    neighborhood: 'Pilarzinho',
  },
  services: [
    'Lataria e Pintura',
    'Martelinho de Ouro',
    'Polimento e Vitrificação',
    'Lavagem Completa',
    'Revitalização de Faróis',
  ],
};

/**
 * Mídia do Portfólio: 10 fotos + 3 vídeos
 * Categorias: pintura | lavagem | classicos | videos
 */
export const PORTFOLIO_MEDIA = [
  {
    id: 'foto-01',
    type: 'image',
    src: 'assets/img/foto-01.jpg',
    title: 'Dodge Royal Clássico — Lateral Espelhada',
    category: 'classicos',
    categoryLabel: 'Clássicos',
    alt: 'Dodge Royal preto clássico com roda faixa branca e pintura espelhada',
  },
  {
    id: 'foto-02',
    type: 'image',
    src: 'assets/img/foto-02.jpg',
    title: 'Dodge Clássico — Pintura e Cromados Impecáveis',
    category: 'classicos',
    categoryLabel: 'Clássicos',
    alt: 'Dodge preto clássico com portas abertas e interior branco',
  },
  {
    id: 'foto-03',
    type: 'image',
    src: 'assets/img/foto-03.jpg',
    title: 'Fusca Preto — Capô Espelhado',
    category: 'pintura',
    categoryLabel: 'Pintura & Vitrificação',
    alt: 'Fusca preto com capô espelhado refletindo o ambiente',
  },
  {
    id: 'foto-04',
    type: 'image',
    src: 'assets/img/foto-04.jpg',
    title: 'Emblema 1300 — Acabamento Técnico',
    category: 'pintura',
    categoryLabel: 'Pintura & Vitrificação',
    alt: 'Detalhe do emblema 1300 em pintura cinza metálica polida',
  },
  {
    id: 'foto-05',
    type: 'image',
    src: 'assets/img/foto-05.jpg',
    title: 'Interior Clássico — Volante e Painel',
    category: 'classicos',
    categoryLabel: 'Clássicos',
    alt: 'Interior de Fusca com volante cromado e painel preservado',
  },
  {
    id: 'foto-06',
    type: 'image',
    src: 'assets/img/foto-06.jpg',
    title: 'Detalhe de Roda e Pneu — Brilho Profundo',
    category: 'pintura',
    categoryLabel: 'Pintura & Vitrificação',
    alt: 'Roda aro 15 com acabamento preto e prata e pneu detalhado',
  },
  {
    id: 'foto-07',
    type: 'image',
    src: 'assets/img/foto-07.jpg',
    title: 'Fusca Lateral — Estúdio Ehlke Detail',
    category: 'classicos',
    categoryLabel: 'Clássicos',
    alt: 'Fusca prata lateral com bandeira do Brasil e muro Ehlke Detail ao fundo',
  },
  {
    id: 'foto-08',
    type: 'image',
    src: 'assets/img/foto-08.jpg',
    title: 'Revitalização de Farol — Antes e Depois (R$100 / R$150)',
    category: 'lavagem',
    categoryLabel: 'Lavagem & Faróis',
    alt: 'Poster de revitalização de faróis com antes e depois e valores R$100 e R$150',
  },
  {
    id: 'foto-09',
    type: 'image',
    src: 'assets/img/foto-09.jpg',
    title: 'Tabela de Lavagens — Ducha Molhada a Completa + Cera',
    category: 'lavagem',
    categoryLabel: 'Lavagem & Faróis',
    alt: 'Tabela de pacotes de lavagem Ehlke Detail a partir de R$45',
  },

      {
    id: 'video-01',
    type: 'video',
    src: 'assets/video/video-01.mp4',
    poster: 'assets/img/poster-01.jpg',
    title: 'Vídeo 01 — Espelhamento e Pintura Automotiva',
    category: 'videos',
    categoryLabel: 'Vídeo',
    alt: 'Demonstração em vídeo de espelhamento e pintura automotiva',
  },
  {
    id: 'video-02',
    type: 'video',
    src: 'assets/video/video-02.mp4',
    poster: 'assets/img/poster-02.jpg',
    title: 'Vídeo 02 — Lavagem Completa Profissional',
    category: 'videos',
    categoryLabel: 'Vídeo',
    alt: 'Demonstração em vídeo de lavagem completa profissional',
  },
];