import { Sliders, ChevronRight, Sparkles, Loader2, Play } from 'lucide-react';
import { PRESET_SCENARIOS } from '../data/scenarios';
import type { ProductInput } from '../types/youshield';

interface ProductSimulatorProps {
  selectedMode: string;
  formData: ProductInput;
  isRunning: boolean;
  onSelectMode: (modeId: string) => void;
  onChangeForm: (updated: ProductInput) => void;
  onRunAgent: () => void;
}

export function ProductSimulator({
  selectedMode,
  formData,
  isRunning,
  onSelectMode,
  onChangeForm,
  onRunAgent
}: ProductSimulatorProps) {
  return (
    <section className="xl:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-slate-100 bg-slate-50/70">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0B2545] bg-[#8CE000]/30 px-2 py-0.5 rounded">
            Entrada • Cadastro na Plataforma
          </span>
          <Sliders className="w-4 h-4 text-slate-400" />
        </div>
        <h2 className="text-lg font-bold text-[#0B2545] mt-1.5">Simulador de Produto</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Escolha um cenário real ou teste sua própria copy para acionar o Agente MCP.
        </p>
      </div>

      <div className="p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-2">
          {PRESET_SCENARIOS.map((scenario) => {
            const isSelected = selectedMode === scenario.id;
            return (
              <button
                key={scenario.id}
                type="button"
                onClick={() => onSelectMode(scenario.id)}
                className={`w-full text-left p-3 rounded-xl border transition flex items-center justify-between gap-2 cursor-pointer ${
                  isSelected
                    ? 'border-[#0B2545] bg-[#0B2545]/[0.04] ring-1 ring-[#0B2545]'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${scenario.dotColor}`} />
                    <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                      {scenario.badge}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-800 truncate mt-0.5">
                    {scenario.productName}
                  </p>
                </div>
                <ChevronRight
                  className={`w-4 h-4 shrink-0 ${
                    isSelected ? 'text-[#0B2545]' : 'text-slate-300'
                  }`}
                />
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => onSelectMode('custom')}
            className={`w-full text-left p-3 rounded-xl border transition flex items-center justify-between gap-2 cursor-pointer ${
              selectedMode === 'custom'
                ? 'border-[#0B2545] bg-[#8CE000]/15 ring-1 ring-[#0B2545]'
                : 'border-dashed border-slate-300 hover:border-[#0B2545] bg-slate-50/60'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-[#0B2545] shrink-0" />
              <div>
                <p className="text-sm font-bold text-[#0B2545]">Testar Meu Próprio Produto</p>
                <p className="text-[11px] text-slate-500">
                  Edite livremente produtor, métricas e copy
                </p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-[#0B2545]" />
          </button>
        </div>

        <div className="pt-2 border-t border-slate-100 space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Nome do Produto
            </label>
            <input
              type="text"
              value={formData.productName}
              onChange={(e) => onChangeForm({ ...formData, productName: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2545]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Categoria</label>
              <select
                value={formData.category}
                onChange={(e) => onChangeForm({ ...formData, category: e.target.value })}
                className="w-full px-2.5 py-2 text-sm rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2545]"
              >
                <option value="Infoproduto">Infoproduto</option>
                <option value="Suplementos & Saúde">Suplementos & Saúde</option>
                <option value="Finanças & Investimentos">Finanças & Investimentos</option>
                <option value="Cosméticos & Estética">Cosméticos & Estética</option>
                <option value="E-commerce Físico">E-commerce Físico</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Preço (R$)</label>
              <input
                type="number"
                step="1"
                min="0"
                value={formData.price}
                onChange={(e) => onChangeForm({ ...formData, price: Number(e.target.value) })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2545]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Produtor / Marca
            </label>
            <input
              type="text"
              value={formData.producerName}
              onChange={(e) => onChangeForm({ ...formData, producerName: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2545]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Tempo de Conta (meses)
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                value={formData.accountAgeMonths}
                onChange={(e) =>
                  onChangeForm({
                    ...formData,
                    accountAgeMonths: Number(e.target.value),
                    accountAgeLabel: ''
                  })
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2545]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Estorno Histórico (%)
              </label>
              <input
                type="number"
                step="0.1"
                min="0"
                max="100"
                value={formData.chargebackRate}
                onChange={(e) =>
                  onChangeForm({
                    ...formData,
                    chargebackRate: Number(e.target.value)
                  })
                }
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2545]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Texto / Promessa da Página de Vendas
            </label>
            <textarea
              rows={4}
              value={formData.salesCopy}
              onChange={(e) => onChangeForm({ ...formData, salesCopy: e.target.value })}
              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2545] leading-relaxed"
              placeholder="Cole aqui o texto principal da página de vendas..."
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onRunAgent}
          disabled={isRunning}
          className="w-full py-3.5 px-4 rounded-xl bg-[#8CE000] hover:bg-[#7ec900] active:scale-[0.99] text-[#0B2545] font-extrabold text-sm shadow-sm transition flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
        >
          {isRunning ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Consultando Servidores MCP...
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-[#0B2545]" />
              Executar Agente YouShield (MCP)
            </>
          )}
        </button>
      </div>
    </section>
  );
}