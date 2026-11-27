import { useState } from 'react';
import { CheckCircle2, Loader2, ChevronDown, ChevronRight, Search } from 'lucide-react';
import type { McpStep } from '../types/youshield';

interface McpTracePanelProps {
  mcpSteps: McpStep[];
  visibleStepsCount: number;
  isRunning: boolean;
}

export function McpTracePanel({
  mcpSteps,
  visibleStepsCount,
  isRunning
}: McpTracePanelProps) {
  const [expandedSteps, setExpandedSteps] = useState<Record<string, boolean>>({
    'step-3': false
  });

  const toggleStepJson = (stepId: string) => {
    setExpandedSteps((prev) => ({
      ...prev,
      [stepId]: !prev[stepId]
    }));
  };

  return (
    <section className="xl:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-slate-100 bg-slate-50/70">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-sky-900 bg-sky-100 px-2 py-0.5 rounded">
            Orquestração • Model Context Protocol
          </span>
          <span className="text-[11px] font-mono text-slate-400">JSON-RPC 2.0</span>
        </div>
        <h2 className="text-lg font-bold text-[#0B2545] mt-1.5">Trace de Execução do Agente</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Chamadas autônomas às ferramentas conectadas antes de emitir o parecer.
        </p>
      </div>

      <div className="p-5 space-y-4">
        {mcpSteps.map((step, index) => {
          const isStepCompleted = index < visibleStepsCount;
          const isStepActive = isRunning && index === visibleStepsCount;
          const isExpanded = !!expandedSteps[step.id];

          return (
            <div
              key={step.id}
              className={`rounded-xl border transition-all duration-300 ${
                isStepCompleted
                  ? 'border-slate-200 bg-white shadow-xs'
                  : isStepActive
                  ? 'border-[#8CE000] bg-[#8CE000]/10'
                  : 'border-slate-100 bg-slate-50/60 opacity-55'
              }`}
            >
              <div className="p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    {isStepCompleted ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : isStepActive ? (
                      <Loader2 className="w-4 h-4 text-[#0B2545] animate-spin shrink-0" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border-2 border-slate-300 shrink-0" />
                    )}
                    <code className="text-xs font-mono font-bold text-[#0B2545] truncate">
                      {step.toolName}
                    </code>
                  </div>

                  {isStepCompleted && (
                    <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 shrink-0">
                      {step.latency}
                    </span>
                  )}
                </div>

                <p className="text-xs font-semibold text-slate-700 mt-1.5 pl-6">{step.title}</p>

                {isStepCompleted && (
                  <p className="text-xs text-slate-500 mt-1 pl-6">{step.summary}</p>
                )}

                {isStepCompleted && (
                  <div className="mt-2.5 pl-6">
                    <button
                      type="button"
                      onClick={() => toggleStepJson(step.id)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-sky-700 hover:text-sky-900 cursor-pointer"
                    >
                      {isExpanded ? (
                        <>
                          <ChevronDown className="w-3.5 h-3.5" />
                          Ocultar Payload MCP
                        </>
                      ) : (
                        <>
                          <ChevronRight className="w-3.5 h-3.5" />
                          Inspecionar Retorno JSON
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>

              {isStepCompleted && isExpanded && (
                <div className="border-t border-slate-100 bg-[#0B2545] text-emerald-300 p-3 rounded-b-xl overflow-x-auto">
                  <pre className="text-[11px] font-mono leading-relaxed">
                    {JSON.stringify(step.payload, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          );
        })}

        <div className="p-3.5 rounded-xl bg-[#0B2545]/[0.03] border border-[#0B2545]/10 text-xs text-slate-600 space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold text-[#0B2545]">
            <Search className="w-3.5 h-3.5" />
            Por que usar MCP aqui?
          </div>
          <p className="leading-relaxed">
            Em vez de acoplar prompts diretamente ao banco da YouShop, o <strong>MCP</strong>{' '}
            padroniza o acesso somente-leitura às ferramentas, garantindo rastreabilidade de cada
            evidência coletada.
          </p>
        </div>
      </div>
    </section>
  );
}