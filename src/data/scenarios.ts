import type { PresetScenario, ProductInput } from '../types/youshield';

export const PRESET_SCENARIOS: PresetScenario[] = [
  {
    id: 'low-risk',
    badge: 'Cenário 1 • Baixo Risco',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    dotColor: 'bg-emerald-500',
    productName: 'Masterclass Fotografia Mobile Pro',
    category: 'Infoproduto',
    producerName: 'Estúdio Luz Criativa',
    accountAgeMonths: 14,
    accountAgeLabel: '14 meses',
    totalSales: 1240,
    chargebackRate: 0.4,
    price: 197.0,
    isRecentCnpj: false,
    salesCopy:
      'Aprenda técnicas profissionais de iluminação, enquadramento e edição usando apenas o celular. Acesso imediato às 45 aulas gravadas e garantia legal de 7 dias.'
  },
  {
    id: 'medium-risk',
    badge: 'Cenário 2 • Risco Médio',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200',
    dotColor: 'bg-amber-500',
    productName: 'Protocolo Detox Metabólico 21D',
    category: 'Suplementos & Saúde',
    producerName: 'VitaNatural Lab',
    accountAgeMonths: 3,
    accountAgeLabel: '3 meses',
    totalSales: 85,
    chargebackRate: 4.1,
    price: 247.0,
    isRecentCnpj: false,
    salesCopy:
      'Fórmula natural exclusiva que acelera seu metabolismo. Perca até 8kg rápido e sem esforço logo nas primeiras semanas. Resultados surpreendentes!'
  },
  {
    id: 'high-risk',
    badge: 'Cenário 3 • Alto Risco',
    badgeColor: 'bg-rose-100 text-rose-800 border-rose-200',
    dotColor: 'bg-rose-500',
    productName: 'Robô Pix Automático V4 – Renda Diária',
    category: 'Finanças & Investimentos',
    producerName: 'TechGain Digital',
    accountAgeMonths: 0.1,
    accountAgeLabel: '2 dias (CNPJ recém-aberto)',
    totalSales: 0,
    chargebackRate: 0.0,
    price: 97.0,
    isRecentCnpj: true,
    salesCopy:
      'Ative nosso algoritmo secreto e tenha lucro garantido de R$ 500 por dia direto no seu Pix sem risco nenhum. Vagas limitadas!'
  }
];

export const DEFAULT_CUSTOM_SCENARIO: ProductInput = {
  productName: 'Mentoria Escala E-commerce 360',
  category: 'Infoproduto',
  producerName: 'Impulso Digital BR',
  accountAgeMonths: 5,
  accountAgeLabel: '',
  totalSales: 42,
  chargebackRate: 1.2,
  price: 497.0,
  isRecentCnpj: false,
  salesCopy:
    'Aprenda a estruturar sua operação de e-commerce com métricas reais de tráfego e conversão. Acompanhamento em grupo por 8 semanas e garantia legal de 7 dias.'
};