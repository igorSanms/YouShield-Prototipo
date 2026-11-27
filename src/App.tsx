import { useState, useEffect, useRef } from 'react';
import { PRESET_SCENARIOS, DEFAULT_CUSTOM_SCENARIO } from './data/scenarios';
import { runYouShieldAnalysis } from './services/mcpAgentEngine';
import { Header } from './components/Header';
import { ProductSimulator } from './components/ProductSimulator';
import { McpTracePanel } from './components/McpTracePanel';
import { RiskDossierPanel } from './components/RiskDossierPanel';
import { GovernanceView } from './components/GovernanceView';
import type {
  ActiveView,
  AnalystActionType,
  AuditBadgeColor,
  AuditLogItem,
  KpiMetrics,
  ProductInput
} from './types/youshield';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('console');
  const [selectedMode, setSelectedMode] = useState<string>('low-risk');
  const [formData, setFormData] = useState<ProductInput>(() => ({ ...PRESET_SCENARIOS[0] }));

  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [visibleStepsCount, setVisibleStepsCount] = useState<number>(3);
  const [analysisResult, setAnalysisResult] = useState(() =>
    runYouShieldAnalysis(PRESET_SCENARIOS[0])
  );

  const [decisionBanner, setDecisionBanner] = useState<{
    label: string;
    product: string;
  } | null>(null);

  const [kpis, setKpis] = useState<KpiMetrics>({
    avgSla: '1m 42s',
    analyzedCount: 148,
    expressApprovedCount: 119,
    reviewOrHeldCount: 29
  });

  const [auditLog, setAuditLog] = useState<AuditLogItem[]>([
    {
      id: 'AUD-9041',
      time: '13:48',
      product: 'Curso UI Design na Prática',
      producer: 'PixelCraft Academy',
      score: 14,
      decision: 'Aprovado Expresso',
      badge: 'green'
    },
    {
      id: 'AUD-9040',
      time: '13:41',
      product: 'Chá Seca Barriga Ultra',
      producer: 'ErvasBrasil',
      score: 61,
      decision: 'Solicitado Ajuste de Copy',
      badge: 'yellow'
    }
  ]);

  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const handleSelectMode = (modeId: string) => {
    setSelectedMode(modeId);
    setDecisionBanner(null);

    if (modeId === 'custom') {
      setFormData({ ...DEFAULT_CUSTOM_SCENARIO });
      return;
    }

    const preset = PRESET_SCENARIOS.find((s) => s.id === modeId);
    if (preset) {
      setFormData({ ...preset });
    }
  };

  const handleChangeForm = (updated: ProductInput) => {
    setSelectedMode('custom');
    setFormData(updated);
  };

  const handleRunAgent = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];

    setDecisionBanner(null);
    setIsRunning(true);
    setVisibleStepsCount(0);

    const computed = runYouShieldAnalysis(formData);

    const t1 = window.setTimeout(() => setVisibleStepsCount(1), 380);
    const t2 = window.setTimeout(() => setVisibleStepsCount(2), 820);
    const t3 = window.setTimeout(() => {
      setVisibleStepsCount(3);
      setAnalysisResult(computed);
      setIsRunning(false);
    }, 1260);

    timersRef.current = [t1, t2, t3];
  };

  const handleAnalystDecision = (actionType: AnalystActionType) => {
    const formattedTime = new Date().toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    });

    let label = '';
    let badge: AuditBadgeColor = 'green';

    if (actionType === 'approve') {
      label = 'Produto Aprovado';
      badge = 'green';
      setKpis((prev) => ({
        ...prev,
        avgSla: '1m 39s',
        analyzedCount: prev.analyzedCount + 1,
        expressApprovedCount: prev.expressApprovedCount + 1
      }));
    } else if (actionType === 'adjust') {
      label = 'Solicitado Ajuste';
      badge = 'yellow';
      setKpis((prev) => ({
        ...prev,
        avgSla: '1m 41s',
        analyzedCount: prev.analyzedCount + 1,
        reviewOrHeldCount: prev.reviewOrHeldCount + 1
      }));
    } else {
      label = 'Cadastro Bloqueado';
      badge = 'red';
      setKpis((prev) => ({
        ...prev,
        avgSla: '1m 40s',
        analyzedCount: prev.analyzedCount + 1,
        reviewOrHeldCount: prev.reviewOrHeldCount + 1
      }));
    }

    const newEntry: AuditLogItem = {
      id: `AUD-${Math.floor(9042 + Math.random() * 900)}`,
      time: formattedTime,
      product: formData.productName || 'Produto sem título',
      producer: formData.producerName || 'Produtor',
      score: analysisResult.riskScore,
      decision: label,
      badge
    };

    setAuditLog((prev) => [newEntry, ...prev.slice(0, 6)]);
    setDecisionBanner({ label, product: formData.productName });
  };

  return (
    <div className="min-h-screen bg-[#F4F7FA] text-slate-800 flex flex-col font-sans">
      <Header activeView={activeView} onChangeView={setActiveView} kpis={kpis} />

      {activeView === 'governance' ? (
        <GovernanceView onBackToConsole={() => setActiveView('console')} />
      ) : (
        <main className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 py-6 flex-1">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            <ProductSimulator
              selectedMode={selectedMode}
              formData={formData}
              isRunning={isRunning}
              onSelectMode={handleSelectMode}
              onChangeForm={handleChangeForm}
              onRunAgent={handleRunAgent}
            />

            <McpTracePanel
              mcpSteps={analysisResult.mcpSteps}
              visibleStepsCount={visibleStepsCount}
              isRunning={isRunning}
            />

            <RiskDossierPanel
              formData={formData}
              analysisResult={analysisResult}
              isRunning={isRunning}
              decisionBanner={decisionBanner}
              auditLog={auditLog}
              onAnalystDecision={handleAnalystDecision}
              onDismissBanner={() => setDecisionBanner(null)}
            />
          </div>
        </main>
      )}
    </div>
  );
}