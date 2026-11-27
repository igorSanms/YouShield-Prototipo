import {
  Shield,
  Cpu,
  Lock,
  Clock,
  Activity,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import type { ActiveView, KpiMetrics } from '../types/youshield';

interface HeaderProps {
  activeView: ActiveView;
  onChangeView: (view: ActiveView) => void;
  kpis: KpiMetrics;
}

export function Header({ activeView, onChangeView, kpis }: HeaderProps) {
  return (
    <header className="bg-[#0B2545] text-white shadow-md border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#8CE000] flex items-center justify-center shadow-inner shrink-0">
            <Shield className="w-6 h-6 text-[#0B2545] stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                You<span className="text-[#8CE000]">Shield</span>
              </h1>
              <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/10 text-[#8CE000] border border-[#8CE000]/30">
                MCP Agent v1.0
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300">
              Protetor Operacional & Agente MCP • Ecossistema YouShop
            </p>
          </div>
        </div>


        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-lg bg-[#071930] p-1 border border-white/10">
            <button
              type="button"
              onClick={() => onChangeView('console')}
              className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                activeView === 'console'
                  ? 'bg-[#8CE000] text-[#0B2545] shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Cpu className="w-4 h-4" />
              Console de Triagem MCP
            </button>
            <button
              type="button"
              onClick={() => onChangeView('governance')}
              className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                activeView === 'governance'
                  ? 'bg-[#8CE000] text-[#0B2545] shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Lock className="w-4 h-4" />
              Arquitetura & Governança LGPD
            </button>
          </div>

          <div className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-xs text-slate-200 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#8CE000] animate-pulse" />
            <span>
              Protótipo: <strong className="text-white">Igor Santana Sampaio</strong> (Ciência da
              Computação - UFC)
            </span>
          </div>
        </div>
      </div>


      <div className="bg-[#081C36] border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-2.5 grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-white/5 text-[#8CE000]">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400">SLA Médio</p>
              <p className="text-sm sm:text-base font-bold text-white">{kpis.avgSla}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-white/5 text-sky-400">
              <Activity className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400">
                Produtos Analisados
              </p>
              <p className="text-sm sm:text-base font-bold text-white">{kpis.analyzedCount}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-white/5 text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400">
                Aprovados Expressos
              </p>
              <p className="text-sm sm:text-base font-bold text-emerald-300">
                {kpis.expressApprovedCount}{' '}
                <span className="text-xs font-normal text-slate-400">
                  ({Math.round((kpis.expressApprovedCount / kpis.analyzedCount) * 100)}%)
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-white/5 text-amber-400">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wider text-slate-400">
                Em Revisão / Retidos
              </p>
              <p className="text-sm sm:text-base font-bold text-amber-300">
                {kpis.reviewOrHeldCount}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}