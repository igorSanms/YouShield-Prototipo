export type RiskSeverity = 'high' | 'medium';
export type DecisionTier = 'GREEN' | 'YELLOW' | 'RED';
export type AuditBadgeColor = 'green' | 'yellow' | 'red';
export type AnalystActionType = 'approve' | 'adjust' | 'block';
export type ActiveView = 'console' | 'governance';

export interface ProductInput {
  productName: string;
  category: string;
  producerName: string;
  accountAgeMonths: number;
  accountAgeLabel: string;
  totalSales: number;
  chargebackRate: number;
  price: number;
  isRecentCnpj: boolean;
  salesCopy: string;
}

export interface PresetScenario extends ProductInput {
  id: string;
  badge: string;
  badgeColor: string;
  dotColor: string;
}

export interface FlaggedPhrase {
  text: string;
  severity: RiskSeverity;
  clause: string;
  reason: string;
}

export interface McpStep {
  id: string;
  toolName: string;
  title: string;
  latency: string;
  summary: string;
  payload: Record<string, unknown>;
}

export interface AnalysisResult {
  riskScore: number;
  tier: DecisionTier;
  tierLabel: string;
  tierSubtitle: string;
  flaggedPhrases: FlaggedPhrase[];
  positiveSignals: string[];
  producerRiskNotes: string[];
  violatedClauses: string[];
  producerMessage: string;
  mcpSteps: McpStep[];
}

export interface AuditLogItem {
  id: string;
  time: string;
  product: string;
  producer: string;
  score: number;
  decision: string;
  badge: AuditBadgeColor;
}

export interface KpiMetrics {
  avgSla: string;
  analyzedCount: number;
  expressApprovedCount: number;
  reviewOrHeldCount: number;
}