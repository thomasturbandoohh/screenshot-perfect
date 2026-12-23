/**
 * Conteúdo editável do site: contactos, navegação, serviços, galeria e testemunhos.
 * Para actualizar o site, basta alterar os dados deste ficheiro.
 */
import glamSmall from "@/assets/maquilhagem-glam-retrato-640.webp.asset.json";
import glam from "@/assets/maquilhagem-glam-retrato.webp.asset.json";
import yellowSmall from "@/assets/maquilhagem-evento-capulana-amarela-640.webp.asset.json";
import yellow from "@/assets/maquilhagem-evento-capulana-amarela.webp.asset.json";
import orangeSmall from "@/assets/maquilhagem-evento-capulana-laranja-640.webp.asset.json";
import orange from "@/assets/maquilhagem-evento-capulana-laranja.webp.asset.json";
import wavySmall from "@/assets/maquilhagem-rosa-cabelo-ondulado-640.webp.asset.json";
import wavy from "@/assets/maquilhagem-rosa-cabelo-ondulado.webp.asset.json";
import traditionalSmall from "@/assets/noiva-tradicional-leque-640.webp.asset.json";
import traditional from "@/assets/noiva-tradicional-leque.webp.asset.json";
import brideSmall from "@/assets/noiva-vestido-branco-640.webp.asset.json";
import bride from "@/assets/noiva-vestido-branco.webp.asset.json";

export const brand = {
  name: "Catarina Make-Up & Hair",
  wordmark: "Catarina",
  tagline: "Make-Up & Hair",
  description:
    "Maquilhagem e penteados para noivas, cerimónias e ocasiões especiais em Luanda, com arte, elegância e dedicação.",
} as const;

export const contact = {
  /** Número oficial, só com algarismos, usado em todas as ligações de WhatsApp. */
  whatsappNumber: "244942975659",
  whatsappDisplay: "+244 942 975 659",
  instagramHandle: "@catarinasapalo",
  instagramUrl: "https://www.instagram.com/catarinasapalo/",
  facebookName: "Catarina Make-Up e Hair",
  /** Sem a ligação directa da página, abre-se a pesquisa pelo nome no Facebook. */
  facebookUrl: "https://www.facebook.com/search/top?q=Catarina%20Make-Up%20e%20Hair",
  location: "Viana, Luanda, Angola",
} as const;

export const navigation = [
  { label: "Início", to: "/" },
  { label: "Sobre", to: "/sobre" },
  { label: "Serviços", to: "/servicos" },
  { label: "Noivas", to: "/noivas" },
  { label: "Galeria", to: "/galeria" },
  { label: "Contactos", to: "/contactos" },
] as const;

export type Photo = {
  id: string;
  src: string;
  srcSmall: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

/** Fotografias reais de trabalhos da Catarina, nas proporções originais. */
export const photos = {
  traditional: {
    id: "noiva-tradicional",
    src: traditional.url,
    srcSmall: traditionalSmall.url,
    width: 1080,
    height: 1438,
    alt: "Noiva com maquilhagem em tons rosa e dourado, cabelo em caracóis e toucado branco com aplicação dourada, a segurar um leque de plumas",
    caption: "Noiva · Maquilhagem e penteado",
  },
  bride: {
    id: "noiva-vestido-branco",
    src: bride.url,
    srcSmall: brideSmall.url,
    width: 1080,
    height: 1366,
    alt: "Noiva de vestido branco bordado, com maquilhagem luminosa, lábios rosa e cabelo em ondas, a segurar o bouquet",
    caption: "Noiva · Maquilhagem e penteado",
  },
  glam: {
    id: "maquilhagem-glam",
    src: glam.url,
    srcSmall: glamSmall.url,
    width: 1080,
    height: 1434,
    alt: "Retrato de cliente a sorrir, com sombra rosa esfumada, delineado azul e lábios em tom vinho",
    caption: "Maquilhagem · Evento",
  },
  orange: {
    id: "evento-capulana-laranja",
    src: orange.url,
    srcSmall: orangeSmall.url,
    width: 1080,
    height: 1440,
    alt: "Cliente com vestido de pano africano laranja e azul, maquilhagem com lábios lilás e cabelo comprido ondulado apanhado de lado",
    caption: "Maquilhagem e penteado · Ocasião especial",
  },
  yellow: {
    id: "evento-capulana-amarela",
    src: yellow.url,
    srcSmall: yellowSmall.url,
    width: 1080,
    height: 1429,
    alt: "Cliente com blusa de pano africano amarelo, maquilhagem em tons neutros com brilho e cabelo liso pelos ombros",
    caption: "Maquilhagem · Evento",
  },
  wavy: {
    id: "maquilhagem-rosa",
    src: wavy.url,
    srcSmall: wavySmall.url,
    width: 1080,
    height: 1437,
    alt: "Cliente de olhos fechados a mostrar sombra rosa e lábios rosa, com cabelo curto ondulado",
    caption: "Maquilhagem e penteado",
  },
} satisfies Record<string, Photo>;

export const gallery: Photo[] = [
  photos.traditional,
  photos.bride,
  photos.glam,
  photos.orange,
  photos.wavy,
  photos.yellow,
];

export type Service = {
  id: string;
  name: string;
  description: string;
  photo: Photo;
  /** Aparece na página dedicada às noivas. */
  bridal: boolean;
};

/** Serviços confirmados pela marca. Editar aqui nomes, descrições e fotografias dos cards. */
export const services: Service[] = [
  {
    id: "maquilhagem-noivas",
    name: "Maquilhagem de Noivas",
    description:
      "Maquilhagem pensada para o teu grande dia, em harmonia com o teu vestido, o teu estilo e a tua personalidade.",
    photo: photos.bride,
    bridal: true,
  },
  {
    id: "penteados-noivas",
    name: "Penteados de Noivas",
    description:
      "Penteados elegantes que completam o teu visual de noiva, pensados em conjunto com a maquilhagem e os acessórios.",
    photo: photos.traditional,
    bridal: true,
  },
  {
    id: "maquilhagem-eventos",
    name: "Maquilhagem para Eventos",
    description:
      "Para casamentos, cerimónias e festas: um visual cuidado, à altura da ocasião.",
    photo: photos.glam,
    bridal: false,
  },
  {
    id: "penteados-ocasioes",
    name: "Penteados para Ocasiões Especiais",
    description:
      "Penteados para os momentos em que queres sentir-te ainda mais bonita e confiante.",
    photo: photos.orange,
    bridal: false,
  },
  {
    id: "provas-maquilhagem",
    name: "Provas de Maquilhagem",
    description:
      "Um momento antes do evento para experimentar e definir, contigo, o visual ideal.",
    photo: photos.wavy,
    bridal: true,
  },
  {
    id: "pacotes-beleza",
    name: "Pacotes de Beleza",
    description:
      "Maquilhagem e penteado combinados num só serviço. Fala connosco para conhecer as opções.",
    photo: photos.yellow,
    bridal: false,
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  /** Ocasião do serviço, por exemplo "Noiva" ou "Madrinha". */
  occasion?: string;
};

/**
 * Testemunhos reais, publicados apenas com autorização das clientes.
 * Enquanto a lista estiver vazia, a secção mostra uma mensagem discreta em vez de avaliações.
 */
export const testimonials: Testimonial[] = [];

export const bookingSteps = [
  {
    title: "Envia o teu pedido",
    description: "Conta-nos o serviço, a data e o local do evento, pelo formulário ou directamente no WhatsApp.",
  },
  {
    title: "Analisamos a disponibilidade",
    description: "A equipa verifica a agenda para a data que indicaste antes de qualquer confirmação.",
  },
  {
    title: "Confirmamos contigo",
    description: "Recebes a resposta pelo WhatsApp e combinamos os detalhes do teu dia.",
  },
] as const;
