import { Layers, Database, Globe, FileText, Lock, Scale, UserCheck } from 'lucide-react';

interface GovernanceViewProps {
  onBackToConsole: () => void;
}

export function GovernanceView({ onBackToConsole }: GovernanceViewProps) {
  return (
    <main className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-8 flex-1 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#0B2545] bg-[#8CE000] px-2.5 py-1 rounded">
            Engenharia Responsável & Segurança
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0B2545] mt-2">
            Arquitetura MCP & Governança LGPD do YouShield
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Como o protocolo Model Context Protocol (MCP) garante integração desacoplada,
            privacidade por design e decisões auditáveis sem caixa-preta.
          </p>
        </div>
        <button
          type="button"
          onClick={onBackToConsole}
          className="px-4 py-2.5 rounded-xl bg-[#0B2545] text-white text-sm font-semibold hover:bg-[#133663] transition shrink-0 cursor-pointer"
        >
          Voltar ao Console Interativo
        </button>
      </div>


      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h3 className="text-base font-bold text-[#0B2545] mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#0B2545]" />
          Topologia de Integração via Model Context Protocol (MCP)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 text-[#0B2545] font-bold text-sm mb-2">
              <Database className="w-4 h-4 text-sky-600" />
              1. mcp://youshop-core
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Servidor isolado com permissão <strong>apenas de leitura (SELECT)</strong> em métricas
              agregadas do produtor: tempo de conta, volume de vendas, status KYC e taxa histórica
              de estornos.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 text-[#0B2545] font-bold text-sm mb-2">
              <Globe className="w-4 h-4 text-emerald-600" />
              2. mcp://vision-scraper
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Sandbox de inspeção multimodal que extrai texto, promessas principais, preço e sinais
              de conformidade (ex.: garantia legal de 7 dias) da página de vendas cadastrada.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 text-[#0B2545] font-bold text-sm mb-2">
              <FileText className="w-4 h-4 text-amber-600" />
              3. mcp://compliance-kb
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Base vetorial versionada com os Termos de Uso da YouShop, regras de meios de pagamento
              e diretrizes do Código de Defesa do Consumidor (CDC).
            </p>
          </div>
        </div>
      </div>


      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#0B2545] text-[#8CE000] flex items-center justify-center">
            <Lock className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-[#0B2545]">Princípio do Menor Privilégio (LGPD)</h4>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            O Agente de IA <strong>nunca acessa</strong> dados bancários, chaves PIX, documentos
            pessoais completos (CPF/RG) ou senhas. Os servidores MCP filtram e mascaram campos
            sensíveis antes de enviar o contexto ao modelo.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#0B2545] text-[#8CE000] flex items-center justify-center">
            <Scale className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-[#0B2545]">Calibração Justa para Novos Produtores</h4>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Produtores iniciantes têm <code className="bg-slate-100 px-1 rounded">0 vendas</code> por
            natureza. Para evitar viés algorítmico contra quem está começando, uma conta nova
            recebe apenas <strong>+12 pontos neutros</strong> — nunca bloqueio automático sem
            evidência concreta na oferta.
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="w-10 h-10 rounded-xl bg-[#0B2545] text-[#8CE000] flex items-center justify-center">
            <UserCheck className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-[#0B2545]">Anti-Alucinação & Human-in-the-Loop</h4>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Toda sinalização exige <strong>citação literal</strong> do trecho da página ou da
            métrica retornada pelo MCP. Casos amarelos e vermelhos passam pela palavra final do
            analista de Operações com dossiê pronto em 1 clique.
          </p>
        </div>
      </div>
    </main>
  );
}