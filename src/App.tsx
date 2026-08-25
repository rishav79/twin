import { useState } from 'react';
import { useLiveVitalsStream } from './hooks/useLiveVitalsStream';
import type { FilterState } from './types/patient';
import { Header } from './components/Header';
import { QuickStats } from './components/QuickStats';
import { PatientFilter } from './components/PatientFilter';
import { PatientTable } from './components/PatientTable';
import { Shield, Radio } from 'lucide-react';

export function App() {
  const {
    patients,
    isStreaming,
    toggleStreaming,
    addNewInboundAmbulance,
    secondsAgo,
    currentTimeStr,
  } = useLiveVitalsStream();

  const [filterState, setFilterState] = useState<FilterState>({
    riskFilter: 'ALL',
    sortBy: 'RISK_FIRST',
    searchQuery: '',
  });

  const handleFilterChange = (newState: Partial<FilterState>) => {
    setFilterState(prev => ({ ...prev, ...newState }));
  };

  const handleSelectRiskFilterFromStats = (risk: 'ALL' | 'CRITICAL' | 'WARNING' | 'STABLE') => {
    setFilterState(prev => ({ ...prev, riskFilter: risk }));
  };

  const criticalCount = patients.filter(p => p.riskLevel === 'CRITICAL').length;
  const warningCount = patients.filter(p => p.riskLevel === 'WARNING').length;
  const stableCount = patients.filter(p => p.riskLevel === 'STABLE').length;

  return (
    <div className="min-h-screen bg-telemetry-bg text-telemetry-text flex flex-col">
      {/* Top Header & Live Telemetry Bar */}
      <Header
        isStreaming={isStreaming}
        onToggleStreaming={toggleStreaming}
        onAddAmbulance={addNewInboundAmbulance}
        secondsAgo={secondsAgo}
        currentTimeStr={currentTimeStr}
        criticalCount={criticalCount}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-6">
        {/* Quick Summary Stat Tiles */}
        <QuickStats
          patients={patients}
          onSelectRiskFilter={handleSelectRiskFilterFromStats}
          activeFilter={filterState.riskFilter}
        />

        {/* Filter, Sort & Search Control Bar */}
        <PatientFilter
          filterState={filterState}
          onChangeFilter={handleFilterChange}
          counts={{
            all: patients.length,
            critical: criticalCount,
            warning: warningCount,
            stable: stableCount,
          }}
        />

        {/* Incoming Patients Table & Detailed Telemetry Panels */}
        <PatientTable
          patients={patients}
          filterState={filterState}
        />
      </main>

      {/* System Footer & Clinical Legend */}
      <footer className="bg-telemetry-panel border-t border-telemetry-border px-4 py-3 text-xs text-slate-400 font-mono mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="flex items-center gap-1.5 font-bold text-slate-300">
              <Shield className="w-4 h-4 text-cyan-400" />
              ST. JUDE EMERGENCY MEDICINE TRIAGE MONITOR v2.4
            </span>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <span className="flex items-center gap-1 text-slate-400">
              <span className="w-2 h-2 rounded-full bg-red-500"></span> Critical Risk
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              <span className="w-2 h-2 rounded-full bg-amber-400"></span> Warning Risk
            </span>
            <span className="flex items-center gap-1 text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span> Stable Risk
            </span>
          </div>

          <div className="flex items-center gap-2 text-[11px] text-slate-500">
            <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>Encrypted Tele-EMS Radio Frequency Active</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
