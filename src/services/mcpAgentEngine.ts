import type {
  AnalysisResult,
  DecisionTier,
  FlaggedPhrase,
  McpStep,
  ProductInput
} from '../types/youshield';
import {
  CRITICAL_PATTERNS,
  MODERATE_PATTERNS,
  POSITIVE_PATTERNS
} from '../data/complianceRules';

export function runYouShieldAnalysis(input: ProductInput): AnalysisResult {
  const flaggedPhrases: FlaggedPhrase[] = [];
  const positiveSignals: string[] = [];
  const violatedClauses: string[] = [];
  let riskScore = 8;

  // Análise de Histórico do Produtor (mcp://youshop-core/get_producer_history)
  const age = Number(input.accountAgeMonths) || 0;
  const sales = Number(input.totalSales) || 0;
  const cbRate = Number(input.chargebackRate) || 0;

  const producerRiskNotes: string[] = [];
  let kycStatus = 'VERIFIED_TIER_1';

  if (age >= 12 && cbRate <= 1.0) {
    riskScore -= 4;
    producerRiskNotes.push(
      `Produtor consolidado (${input.accountAgeLabel || `${age} meses`}) com baixa taxa de estorno (${cbRate}%).`
    );
  } else if (age < 1) {
    // Calibração anti-viés: conta nova sozinha soma apenas +12 pts
    riskScore += 12;
    kycStatus = input.isRecentCnpj ? 'BASIC_KYC_RECENT_CNPJ' : 'BASIC_KYC_NEW_ACCOUNT';
    producerRiskNotes.push(
      'Conta recém-criada (< 30 dias) sem histórico consolidado — aplicada calibração anti-viés (+12 pts base).'
    );
  } else if (age < 6) {
    riskScore += 5;
    kycStatus = 'VERIFIED_TIER_2';
    producerRiskNotes.push(`Conta em fase de maturação (${age} meses de operação).`);
  }

  if (cbRate >= 3.5) {
    riskScore += 22;
    producerRiskNotes.push(
      `Taxa histórica de reembolso/chargeback elevada (${cbRate}% — acima do limite saudável de 2,5%).`
    );
  } else if (cbRate > 1.5) {
    riskScore += 10;
    producerRiskNotes.push(`Taxa de estorno moderada (${cbRate}%) requer atenção preventiva.`);
  }

  // Inspeção da Página de Vendas (mcp://vision-scraper/inspect_sales_page)
  CRITICAL_PATTERNS.forEach((rule) => {
    const matches = input.salesCopy.match(rule.regex);
    if (matches) {
      matches.forEach((m) => {
        flaggedPhrases.push({
          text: m.trim(),
          severity: 'high',
          clause: rule.clause,
          reason: rule.reason
        });
      });
      riskScore += rule.weight;
      if (!violatedClauses.includes(rule.clause)) {
        violatedClauses.push(rule.clause);
      }
    }
  });

  MODERATE_PATTERNS.forEach((rule) => {
    const matches = input.salesCopy.match(rule.regex);
    if (matches) {
      matches.forEach((m) => {
        flaggedPhrases.push({
          text: m.trim(),
          severity: 'medium',
          clause: rule.clause,
          reason: rule.reason
        });
      });
      riskScore += rule.weight;
      if (!violatedClauses.includes(rule.clause)) {
        violatedClauses.push(rule.clause);
      }
    }
  });

  POSITIVE_PATTERNS.forEach((rule) => {
    if (rule.regex.test(input.salesCopy)) {
      positiveSignals.push(rule.label);
      riskScore -= 3;
    }
  });

  // Penalidade combinada: categoria sensível + conta nova + promessa crítica
  if (
    (input.category === 'Finanças & Investimentos' || input.category === 'Suplementos & Saúde') &&
    age < 1 &&
    flaggedPhrases.some((f) => f.severity === 'high')
  ) {
    riskScore += 14;
  }

  riskScore = Math.max(4, Math.min(98, Math.round(riskScore)));

  // Classificação no Semáforo Human-in-the-Loop
  let tier: DecisionTier = 'GREEN';
  let tierLabel = 'APROVAÇÃO EXPRESSA';
  let tierSubtitle = 'Baixo Risco • Elegível para publicação imediata';

  if (riskScore >= 70) {
    tier = 'RED';
    tierLabel = 'RETENÇÃO PREVENTIVA';
    tierSubtitle = 'Alto Risco • Bloqueio preventivo recomendado antes da publicação';
  } else if (riskScore >= 31) {
    tier = 'YELLOW';
    tierLabel = 'REVISÃO ASSISTIDA';
    tierSubtitle = 'Risco Médio • Dossiê preparado para decisão rápida do analista';
  }

  // Geração de Mensagem Auditável ao Produtor
  let producerMessage = '';
  if (tier === 'GREEN') {
    producerMessage = `Olá, equipe ${input.producerName}!\n\nBoas notícias: o produto "${input.productName}" passou pela nossa validação de segurança e compliance da YouShop e já está aprovado para divulgação pelos creators.\n\nSucesso nas vendas!\nTime de Operações • YouShop`;
  } else if (tier === 'YELLOW') {
    const excerpts = flaggedPhrases.map((f) => `"${f.text}"`).join(', ');
    producerMessage = `Olá, equipe ${input.producerName}!\n\nAnalisamos o cadastro do produto "${input.productName}" e identificamos alguns trechos na página de vendas que precisam de ajuste para cumprir nossas diretrizes de transparência (${violatedClauses[0] || 'Cláusula 4.2'}):\n\n• Trechos sinalizados: ${excerpts || 'Alegações de resultado acelerado'}\n\nPor favor, ajuste essas expressões removendo promessas absolutas de prazo/resultado e inclua o aviso legal padrão da categoria. Assim que atualizar, reenvie para aprovação rápida!\n\nAtenciosamente,\nTime de Operações • YouShop`;
  } else {
    const excerpts = flaggedPhrases.map((f) => `"${f.text}"`).join(', ');
    producerMessage = `Olá, ${input.producerName}.\n\nInformamos que a publicação do produto "${input.productName}" foi retida preventivamente pela nossa camada de segurança e compliance da YouShop.\n\nMotivo técnico: identificamos alegações incompatíveis com nossas Políticas de Uso (${violatedClauses.join('; ') || 'Cláusula 7.3 — Promessas Financeiras'}), especificamente nos trechos: ${excerpts || 'promessa de retorno garantido'}.\n\nCaso considere que houve equívoco ou queira adequar integralmente a oferta e apresentar documentação comprobatória, responda a este chamado para revisão da nossa equipe.\n\nAtenciosamente,\nSegurança & Operações • YouShop`;
  }

  // Payloads estruturados das 3 ferramentas MCP
  const mcpSteps: McpStep[] = [
    {
      id: 'step-1',
      toolName: 'mcp://youshop-core/get_producer_history',
      title: 'Consulta de Histórico & Reputação do Produtor',
      latency: '114ms',
      summary: `${input.producerName} • Conta: ${input.accountAgeLabel || `${age} meses`} • Estorno: ${cbRate}%`,
      payload: {
        protocol: 'MCP/1.0',
        server: 'youshop-core-readonly',
        tool: 'get_producer_history',
        privacy_scope: 'LEAST_PRIVILEGE_READ_ONLY (CPF/PIX ocultos via LGPD)',
        result: {
          producer_name: input.producerName,
          account_age_months: age,
          total_completed_sales: sales,
          historical_chargeback_pct: cbRate,
          kyc_verification_tier: kycStatus,
          new_producer_bias_protection: age < 1 ? 'ACTIVE (+12 pts max base)' : 'NOT_APPLICABLE'
        }
      }
    },
    {
      id: 'step-2',
      toolName: 'mcp://vision-scraper/inspect_sales_page',
      title: 'Inspeção Semântica & Coerência da Página de Vendas',
      latency: '268ms',
      summary: `${flaggedPhrases.length} trecho(s) de atenção • ${positiveSignals.length} sinal(is) positivo(s)`,
      payload: {
        protocol: 'MCP/1.0',
        server: 'vision-scraper-sandbox',
        tool: 'inspect_sales_page',
        result: {
          product_title: input.productName,
          category: input.category,
          listed_price_brl: Number(input.price).toFixed(2),
          detected_risk_spans: flaggedPhrases.map((f) => ({
            excerpt: f.text,
            severity: f.severity.toUpperCase()
          })),
          positive_compliance_signals: positiveSignals,
          copy_length_chars: input.salesCopy.length
        }
      }
    },
    {
      id: 'step-3',
      toolName: 'mcp://compliance-kb/check_policy_rules',
      title: 'Cruzamento com Políticas Internas & Matriz de Risco',
      latency: '92ms',
      summary: `Score: ${riskScore}/100 • Classificação: ${tierLabel}`,
      payload: {
        protocol: 'MCP/1.0',
        server: 'compliance-kb-rag',
        tool: 'check_policy_rules',
        result: {
          evaluated_policies: ['Cláusula 2.1 (CDC)', 'Cláusula 4.2', 'Cláusula 6.1', 'Cláusula 7.3'],
          triggered_clauses: violatedClauses,
          computed_risk_score: riskScore,
          decision_tier: tier,
          human_in_the_loop_required: tier !== 'GREEN'
        }
      }
    }
  ];

  return {
    riskScore,
    tier,
    tierLabel,
    tierSubtitle,
    flaggedPhrases,
    positiveSignals,
    producerRiskNotes,
    violatedClauses,
    producerMessage,
    mcpSteps
  };
}