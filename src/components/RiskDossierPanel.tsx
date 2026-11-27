import { useState } from 'react';
import {
  Eye,
  Loader2,
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  AlertTriangle,
  Database,
  CheckCircle2,
  Check,
  Copy,
  X,
  XCircle,
  History
} from 'lucide-react';
import { HighlightedSalesCopy } from './HighlightedSalesCopy';
import type {
  AnalysisResult,
  AnalystActionType,
  AuditLogItem,
  ProductInput
} from '../types/youshield';

interface RiskDossierPanelProps {
  formData: ProductInput;
  analysisResult: AnalysisResult;
  isRunning: boolean;
  decisionBanner: { label: string; product: string } | null;
  auditLog: AuditLogItem[];
  onAnalystDecision: (action: AnalystActionType) => void;
  onDismissBanner: () => void;
}

export function RiskDossierPanel({
  formData,
  analysisResult,
  isRunning,
  decisionBanner,
  auditLog,
  onAnalystDecision,
  onDismissBanner
}: RiskDossierPanelProps) {
  const [copiedMessage, setCopiedMessage] = useState(false);

  const handleCopyMessage = () => {
    if (!analysisResult?.producerMessage) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(analysisResult.producerMessage).catch(() => {});
    }
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 2200);
  };

  const tierStyles = {
    GREEN: {
      wrapper: 'bg-emerald-50 border-emerald-300',
      badge: 'bg-emerald-600 text-white',
      scoreText: 'text-emerald-700',
      bar: 'bg-emerald-500',
      icon: <ShieldCheck className="w-7 h-7 text-emerald-600" />
    },
    YELLOW: {
      wrapper: 'bg-amber-50 border-amber-300',
      badge: 'bg-amber-500 text-slate-950',
      scoreText: 'text-amber-700',
      bar: 'bg-amber-500',
      icon: <ShieldAlert className="w-7 h-7 text-amber-600" />
    },
    RED: {
      wrapper: 'bg-rose-50 border-rose-300',
      badge: 'bg-rose-600 text-white',
      scoreText: 'text-rose-700',
      bar: 'bg-rose-600',
      icon: <ShieldX className="w-7 h-7 text-rose-600" />
    }
  }[analysisResult.tier];

  return (
    <section className="xl:col-span-4 space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 bg-slate-50/70">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-purple-900 bg-purple-100 px-2 py-0.5 rounded">
              Saída • Human-in-the-Loop
            </span>
            <Eye className="w-4 h-4 text-slate-400" />
          </div>
          <h2 className="text-lg font-bold text-[#0B2545] mt-1.5">Dossiê de Risco & Decisão</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Contexto auditável para o analista decidir em segundos.
          </p>
        </div>

        {isRunning ? (
          <div className="p-10 flex flex-col items-center justify-center text-center space-y-3">
            <Loader2 className="w-8 h-8 text-[#0B2545] animate-spin" />
            <p className="text-sm font-bold text-[#0B2545]">
              Consolidando evidências de compliance...
            </p>
            <p className="text-xs text-slate-500">
              Cruzando histórico do produtor com políticas internas da YouShop.
            </p>
          </div>
        ) : (
          <div className="p-5 space-y-5">
            <div className={`p-4 rounded-xl border ${tierStyles.wrapper}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 shrink-0">{tierStyles.icon}</div>
                  <div>
                    <span
                      className={`inline-block text-[11px] font-extrabold tracking-wider px-2.5 py-0.5 rounded ${tierStyles.badge}`}
                    >
                      {analysisResult.tierLabel}
                    </span>
                    <p className="text-xs text-slate-700 font-medium mt-1.5">
                      {analysisResult.tierSubtitle}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-[10px] font-bold uppercase text-slate-500 block">
                    Score Risco
                  </span>
                  <span className={`text-2xl font-black ${tierStyles.scoreText}`}>
                    {analysisResult.riskScore}
                    <span className="text-xs font-semibold text-slate-400">/100</span>
                  </span>
                </div>
              </div>

              <div className="mt-3 w-full h-2 bg-white/80 rounded-full overflow-hidden border border-black/5">
                <div
                  className={`h-full transition-all duration-500 ${tierStyles.bar}`}
                  style={{ width: `${analysisResult.riskScore}%` }}
                />
              </div>
            </div>


            <div className="space-y-2.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Evidências Auditáveis (Anti-Alucinação)
              </h3>

              <HighlightedSalesCopy
                text={formData.salesCopy}
                flaggedPhrases={analysisResult.flaggedPhrases}
              />

              <ul className="space-y-2 pt-1">
                {analysisResult.flaggedPhrases.map((flag, idx) => (
                  <li
                    key={idx}
                    className="text-xs p-2.5 rounded-lg bg-rose-50/70 border border-rose-200/80 text-slate-700"
                  >
                    <div className="font-bold text-rose-900 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                      Trecho: "{flag.text}"
                    </div>
                    <p className="text-slate-600 mt-0.5">{flag.reason}</p>
                    <span className="inline-block mt-1 text-[10px] font-semibold text-rose-800 bg-rose-100 px-1.5 py-0.5 rounded">
                      {flag.clause}
                    </span>
                  </li>
                ))}

                {analysisResult.producerRiskNotes.map((note, idx) => (
                  <li
                    key={`prod-${idx}`}
                    className="text-xs p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 flex items-start gap-2"
                  >
                    <Database className="w-3.5 h-3.5 text-[#0B2545] shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </li>
                ))}

                {analysisResult.positiveSignals.map((sig, idx) => (
                  <li
                    key={`pos-${idx}`}
                    className="text-xs p-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 text-emerald-900 flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{sig}</span>
                  </li>
                ))}
              </ul>
            </div>


            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Rascunho Automático ao Produtor
                </h3>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B2545] hover:underline cursor-pointer"
                >
                  {copiedMessage ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copiar Mensagem
                    </>
                  )}
                </button>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 whitespace-pre-line leading-relaxed max-h-36 overflow-y-auto">
                {analysisResult.producerMessage}
              </div>
            </div>

            {decisionBanner && (
              <div className="p-3 rounded-xl bg-[#0B2545] text-white text-xs flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#8CE000] shrink-0" />
                  <span>
                    Decisão registrada: <strong>{decisionBanner.label}</strong> (
                    {decisionBanner.product})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onDismissBanner}
                  className="text-slate-300 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Decisão Final do Analista (Human-in-the-Loop)
              </p>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => onAnalystDecision('approve')}
                  className="py-2.5 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex flex-col items-center justify-center gap-1 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Aprovar Produto
                </button>

                <button
                  type="button"
                  onClick={() => onAnalystDecision('adjust')}
                  className="py-2.5 px-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold transition flex flex-col items-center justify-center gap-1 cursor-pointer"
                >
                  <AlertTriangle className="w-4 h-4" />
                  Solicitar Ajuste
                </button>

                <button
                  type="button"
                  onClick={() => onAnalystDecision('block')}
                  className="py-2.5 px-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition flex flex-col items-center justify-center gap-1 cursor-pointer"
                >
                  <XCircle className="w-4 h-4" />
                  Bloquear Cadastro
                </button>
              </div>
            </div>
          </div>
        )}
      </div>


      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B2545] flex items-center gap-1.5">
            <History className="w-4 h-4" />
            Log de Auditoria da Operação
          </h3>
          <span className="text-[11px] text-slate-400">Tempo real</span>
        </div>

        <div className="space-y-2">
          {auditLog.map((item) => {
            const pillClass =
              item.badge === 'green'
                ? 'bg-emerald-100 text-emerald-800'
                : item.badge === 'yellow'
                ? 'bg-amber-100 text-amber-800'
                : 'bg-rose-100 text-rose-800';
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-bold text-slate-800 truncate">{item.product}</p>
                  <p className="text-[11px] text-slate-500">
                    {item.id} • {item.time} • Score {item.score}/100
                  </p>
                </div>
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded shrink-0 ${pillClass}`}>
                  {item.decision}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}