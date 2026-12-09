export interface LookCategory {
  id: string;
  label: string;
  whatsappMessage: string;
}

export const STORE_DATA = {
  brandName: 'SORI STORE',
  fullName: 'Sori Store Moda Praia',
  segment: 'Moda Praia & Resort',
  sloganPrimary: 'Você fica linda vestida de luz!',
  sloganSecondary: 'Seu look solar a 1 clique de você.',
  logoUrl: '/assets/aistudio/logo_store_2dbf813f.jpg',
  whatsappDisplay: '(81) 99671-9906',
  whatsappBaseUrl: 'https://wa.me/5581996719906',
  whatsappDefaultMessage:
    'Olá, Sori Store! Vim pelo link da bio e gostaria de conhecer os looks disponíveis ☀️',
  instagramHandle: '@sori.store',
  instagramFollowers: '18,1 mil seguidores',
  instagramUrl: 'https://www.instagram.com/sori.store?hvrq=NnNsNXR4aXgxMzdi',
  addressFull:
    'Rua Joaquim Tenório da Silva, 383 – Cavaleiro, Jaboatão dos Guararapes – PE, CEP 54250-310',
  addressShort: 'Cavaleiro, Jaboatão dos Guararapes – PE',
  mapsUrl: 'https://maps.app.goo.gl/rd7S8udeBThJX3CXA',
  googleRating: '5,0',
  googleReviewUrl:
    'https://search.google.com/local/writereview?placeid=ChIJD1rSdy4dqwcR6xDORTtuE6I',
} as const;

export const LOOK_CATEGORIES: LookCategory[] = [
  {
    id: 'biquinis',
    label: 'Biquínis',
    whatsappMessage:
      'Olá, Sori Store! Vim pelo link da bio e gostaria de conhecer os modelos de Biquínis disponíveis.',
  },
  {
    id: 'maios',
    label: 'Maiôs',
    whatsappMessage:
      'Olá, Sori Store! Vim pelo link da bio e gostaria de conhecer os modelos de Maiôs disponíveis.',
  },
  {
    id: 'saidas-de-praia',
    label: 'Saídas de Praia',
    whatsappMessage:
      'Olá, Sori Store! Vim pelo link da bio e gostaria de ver as Saídas de Praia disponíveis.',
  },
  {
    id: 'moda-resort',
    label: 'Moda Resort',
    whatsappMessage:
      'Olá, Sori Store! Vim pelo link da bio e gostaria de conhecer as peças de Moda Resort disponíveis.',
  },
  {
    id: 'acessorios-de-praia',
    label: 'Acessórios de Praia',
    whatsappMessage:
      'Olá, Sori Store! Vim pelo link da bio e gostaria de ver os Acessórios de Praia disponíveis.',
  },
];

export function buildWhatsAppUrl(message: string = STORE_DATA.whatsappDefaultMessage): string {
  return `${STORE_DATA.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
