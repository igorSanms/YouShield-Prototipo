export interface RiskPatternRule {
  regex: RegExp;
  weight: number;
  clause: string;
  reason: string;
}

export interface PositivePatternRule {
  regex: RegExp;
  label: string;
}

export const CRITICAL_PATTERNS: RiskPatternRule[] = [
  {
    regex: /lucro garantido[^.!?\n]*/gi,
    weight: 34,
    clause: 'Cláusula 7.3 — Proibição de Renda Garantida e Promessas Financeiras',
    reason: 'Promessa explícita de retorno financeiro garantido sem comprovação regulatória.'
  },
  {
    regex: /sem risco nenhum|sem risco|risco zero/gi,
    weight: 24,
    clause: 'Cláusula 4.2 — Promessas Enganosas e Omissão de Riscos',
    reason: 'Alegação absoluta de inexistência de risco em operação financeira ou comercial.'
  },
  {
    regex: /algoritmo secreto|método secreto|fórmula secreta/gi,
    weight: 18,
    clause: 'Cláusula 4.2 — Promessas Enganosas e Falta de Transparência',
    reason: 'Apelo a mecanismo oculto/milagroso sem descrição clara do entregável.'
  },
  {
    regex: /direto no seu pix|pix automático|ganhe por dia/gi,
    weight: 20,
    clause: 'Cláusula 7.3 — Indícios de Esquema de Ganho Fácil',
    reason: 'Associação típica de golpes financeiros de retorno instantâneo.'
  },
  {
    regex: /cura garantida|cura definitiva|100% eficaz/gi,
    weight: 32,
    clause: 'Cláusula 6.1 — Alegações Médicas e de Saúde Não Comprovadas',
    reason: 'Promessa de cura ou eficácia absoluta vedada por normas sanitárias e de compliance.'
  }
];

export const MODERATE_PATTERNS: RiskPatternRule[] = [
  {
    regex: /perca até \d+\s?kg[^.!?\n]*/gi,
    weight: 14,
    clause: 'Cláusula 6.1 — Alegações de Emagrecimento Acelerado',
    reason: 'Promessa quantitativa de perda de peso em curto prazo sem ressalva individual.'
  },
  {
    regex: /emagrec\w*\s+sozinho|só tomar e (esperar )?emagrecer|emagrec\w*\s+em \d+\s?(dias|semanas)/gi,
    weight: 18,
    clause: 'Cláusula 6.1 — Promessa de Emagrecimento Passivo / Milagroso',
    reason: 'Alegação de perda de peso automática ou em prazo fixo sem acompanhamento profissional.'
  },
  {
    regex: /acelera seu metabolismo|queima gordura rápido|chá (para emagrecer|emagrecedor|seca)/gi,
    weight: 8,
    clause: 'Cláusula 6.1 — Alegações Fisiológicas sem Lastro Técnico',
    reason: 'Termo de impacto metabólico/emagrecedor que exige validação de registro sanitário.'
  },
  {
    regex: /sem (fazer )?(esforço|exercícios?|dieta|academia|precisar fazer nada)|automático/gi,
    weight: 9,
    clause: 'Cláusula 4.2 — Exagero de Facilidade (Promessa Enganosa)',
    reason: 'Promessa de resultado relevante sem esforço ou mudança de hábito eleva risco de reembolso.'
  },
  {
    regex: /vagas limitadas|últimas horas|acaba hoje/gi,
    weight: 6,
    clause: 'Cláusula 4.5 — Escassez Artificial / Pressão Comercial',
    reason: 'Gatilho de urgência agressivo detectado na dobra principal.'
  }
];

export const POSITIVE_PATTERNS: PositivePatternRule[] = [
  {
    regex: /garantia legal de 7 dias|garantia de 7 dias|direito de arrependimento/gi,
    label: 'Menção explícita à garantia legal de 7 dias (CDC)'
  },
  {
    regex: /\d+\s?aulas gravadas|módulos|acesso imediato|suporte/gi,
    label: 'Escopo de entrega objetivo e verificável descrito na oferta'
  }
];