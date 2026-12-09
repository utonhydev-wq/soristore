import { buildWhatsAppUrl, STORE_DATA } from './storeData';
import { getStoreStatus } from './storeHours';

export interface ConciergeAction {
  label: string;
  href: string;
  variant: 'whatsapp' | 'maps' | 'instagram' | 'review';
}

export interface ConciergeReply {
  text: string;
  action?: ConciergeAction;
}

export const QUICK_REPLY_CHIPS = [
  'Está aberta agora?',
  'Endereço da loja',
  'Ver modelos no WhatsApp',
  'Instagram',
] as const;

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/**
 * 100% client-side customer service responder for SORI STORE.
 * Uses only real verified brand facts and live America/Sao_Paulo store hours.
 */
export function getConciergeReply(rawInput: string): ConciergeReply {
  const query = normalizeText(rawInput);
  const liveStatus = getStoreStatus();

  if (!query) {
    return {
      text: 'Como posso ajudar você hoje? Posso informar nosso horário ao vivo, endereço da loja em Cavaleiro, Instagram ou levar você direto para o nosso WhatsApp.',
    };
  }

  // 1. Store opening hours / live open status
  if (
    /(abert|fechad|horari|funciona|que horas|domingo|sabado|segunda|terca|quarta|quinta|sexta|hoje|agora)/.test(
      query
    )
  ) {
    const statusLine = liveStatus.isOpen
      ? `Sim, estamos abertas agora! Hoje (${liveStatus.todayLabel}) atendemos até às 18:00.`
      : `No momento estamos fechadas (${liveStatus.detailLabel}).`;

    return {
      text: `${statusLine}\n\nNosso horário de funcionamento é de segunda a sábado, das 09:00 às 18:00. Aos domingos a loja fica fechada.`,
      action: {
        label: 'Falar no WhatsApp agora',
        href: buildWhatsAppUrl(
          'Olá, Sori Store! Vi o horário pelo site da bio e gostaria de atendimento.'
        ),
        variant: 'whatsapp',
      },
    };
  }

  // 2. Physical address / location / directions
  if (
    /(enderec|localiz|onde fica|como chegar|mapa|maps|cavaleiro|jaboatao|loja fisica|visitar|rua|cep)/.test(
      query
    )
  ) {
    return {
      text: `Nossa loja física fica na ${STORE_DATA.addressFull}.\n\nFuncionamos de segunda a sábado, das 09:00 às 18:00.`,
      action: {
        label: 'Abrir rota no Google Maps',
        href: STORE_DATA.mapsUrl,
        variant: 'maps',
      },
    };
  }

  // 3. Instagram
  if (/(instagram|insta|@sori|seguidor|stories|feed|novidade)/.test(query)) {
    return {
      text: `Nosso Instagram oficial é ${STORE_DATA.instagramHandle}, já acompanhado por ${STORE_DATA.instagramFollowers} com novidades diárias da Sori Store.`,
      action: {
        label: 'Visitar @sori.store',
        href: STORE_DATA.instagramUrl,
        variant: 'instagram',
      },
    };
  }

  // 4. Google rating & reviews
  if (/(avali|nota|google|estrel|recomend|comentario)/.test(query)) {
    return {
      text: `A Sori Store tem nota ${STORE_DATA.googleRating} estrelas no Google! Se você já conhece a nossa loja, sua avaliação é muito bem-vinda.`,
      action: {
        label: 'Avaliar no Google',
        href: STORE_DATA.googleReviewUrl,
        variant: 'review',
      },
    };
  }

  // 5. Specific product categories
  if (/(biquini|biquinis)/.test(query)) {
    return {
      text: 'Temos modelos de biquínis com o visual solar da Sori Store. Para conferir as peças disponíveis, tamanhos e cores do momento, fale direto com a nossa equipe no WhatsApp.',
      action: {
        label: 'Ver biquínis no WhatsApp',
        href: buildWhatsAppUrl(
          'Olá, Sori Store! Vim pelo atendimento do site e gostaria de ver os modelos de Biquínis disponíveis.'
        ),
        variant: 'whatsapp',
      },
    };
  }

  if (/(maio|maios|body)/.test(query)) {
    return {
      text: 'Trabalhamos com maiôs femininos pensados para praia e resort. Nossa equipe envia os modelos disponíveis e ajuda você na escolha pelo WhatsApp.',
      action: {
        label: 'Ver maiôs no WhatsApp',
        href: buildWhatsAppUrl(
          'Olá, Sori Store! Vim pelo atendimento do site e gostaria de ver os modelos de Maiôs disponíveis.'
        ),
        variant: 'whatsapp',
      },
    };
  }

  if (/(saida|saidas|pareo|canga|kaftan|vestido)/.test(query)) {
    return {
      text: 'Temos saídas de praia leves e elegantes para completar o seu look solar. Fale conosco no WhatsApp para ver as opções disponíveis agora.',
      action: {
        label: 'Ver saídas de praia',
        href: buildWhatsAppUrl(
          'Olá, Sori Store! Vim pelo atendimento do site e gostaria de ver as Saídas de Praia disponíveis.'
        ),
        variant: 'whatsapp',
      },
    };
  }

  if (/(resort|acessorio|acessorios|bolsa|chapeu|viseira)/.test(query)) {
    return {
      text: 'Além de biquínis, maiôs e saídas de praia, trabalhamos com peças de Moda Resort e Acessórios de Praia. Chame nossa equipe no WhatsApp para ver o que está disponível.',
      action: {
        label: 'Ver Moda Resort e Acessórios',
        href: buildWhatsAppUrl(
          'Olá, Sori Store! Vim pelo atendimento do site e gostaria de ver peças de Moda Resort e Acessórios de Praia.'
        ),
        variant: 'whatsapp',
      },
    };
  }

  // 6. General catalog / models / WhatsApp / prices / delivery / sizes (never invent prices or policies)
  if (
    /(whatsapp|whats|zap|telefone|numero|contato|atendente|modelo|catalogo|peca|look|preco|valor|quanto|custa|entrega|frete|envio|tamanho|estoque|pix|cartao|parcel)/.test(
      query
    )
  ) {
    return {
      text: `Informações sobre modelos disponíveis, tamanhos, valores e atendimento personalizado são passadas diretamente pela nossa equipe no WhatsApp ${STORE_DATA.whatsappDisplay}.`,
      action: {
        label: 'Conversar no WhatsApp',
        href: buildWhatsAppUrl(
          `Olá, Sori Store! Vim pelo site da bio e gostaria de saber: ${rawInput.trim()}`
        ),
        variant: 'whatsapp',
      },
    };
  }

  // 7. Greetings
  if (/^(oi|ola|bom dia|boa tarde|boa noite|hey|hello|tudo bem)/.test(query)) {
    const statusHint = liveStatus.isOpen
      ? 'Estamos abertas agora até às 18:00.'
      : `No momento estamos fechadas (${liveStatus.detailLabel}).`;

    return {
      text: `Olá! Seja bem-vinda à Sori Store. ${statusHint}\n\nVocê pode perguntar sobre nosso endereço em Cavaleiro, horários, Instagram ou ir direto para o WhatsApp ver nossos looks.`,
      action: {
        label: 'Atendimento no WhatsApp',
        href: buildWhatsAppUrl(),
        variant: 'whatsapp',
      },
    };
  }

  // 8. Honest default fallback routing cleanly to WhatsApp with user's exact message
  return {
    text: `Para responder sua dúvida com toda atenção e mostrar as peças disponíveis da Sori Store, nossa equipe atende diretamente no WhatsApp ${STORE_DATA.whatsappDisplay}.`,
    action: {
      label: 'Enviar mensagem no WhatsApp',
      href: buildWhatsAppUrl(
        `Olá, Sori Store! Vim pelo site da bio: ${rawInput.trim()}`
      ),
      variant: 'whatsapp',
    },
  };
}
