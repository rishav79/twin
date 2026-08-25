import React from 'react';
import type { Patient } from '../types/patient';
import { Ambulance, AlertTriangle, AlertCircle, Clock, ShieldCheck } from 'lucide-react';

interface QuickStatsProps {
  patients: Patient[];
  onSelectRiskFilter?: (risk: 'ALL' | 'CRITICAL' | 'WARNING' | 'STABLE') => void;
  activeFilter?: string;
}

export const QuickStats: React.FC<QuickStatsProps> = ({ patients, onSelectRiskFilter, activeFilter = 'ALL' }) => {
  const total = patients.length;
  const critical = patients.filter(p => p.riskLevel === 'CRITICAL').length;
  const warning = patients.filter(p => p.riskLevel === 'WARNING').length;
  const stable = patients.filter(p => p.riskLevel === 'STABLE').length;

  const avgEta = total > 0 ? (patients.reduce((acc, p) => acc + p.etaMinutes, 0) / total).toFixed(1) : '0';

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
      {/* Total Inbound Tile */}
      <button
        onClick={() => onSelectRiskFilter && onSelectRiskFilter('ALL')}
        className={`p-3.5 rounded-xl border text-left transition-all ${
          activeFilter === 'ALL'
            ? 'bg-slate-900 border-cyan-500/60 ring-1 ring-cyan-500/30'
            : 'bg-telemetry-panel border-telemetry-border hover:border-slate-700'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Inbound</span>
          <Ambulance className="w-4 h-4 text-cyan-400" />
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold font-mono text-white">{total}</span>
          <span className="text-xs text-slate-400 font-mono">rigs in transit</span>
        </div>
      </button>

      {/* Critical Tile */}
      <button
        onClick={() => onSelectRiskFilter && onSelectRiskFilter('CRITICAL')}
        className={`p-3.5 rounded-xl border text-left transition-all ${
          activeFilter === 'CRITICAL'
            ? 'bg-red-950/60 border-red-500 ring-1 ring-red-500/40'
            : 'bg-critical-bg border-critical-border hover:border-red-500/80'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-red-300 uppercase tracking-wider flex items-center gap-1">
            <span className="inline-block w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            Critical
          </span>
          <AlertTriangle className="w-4 h-4 text-red-400" />
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold font-mono text-red-400">{critical}</span>
          <span className="text-xs text-red-300/70 font-mono">resuscitation needed</span>
        </div>
      </button>

      {/* Warning Tile */}
      <button
        onClick={() => onSelectRiskFilter && onSelectRiskFilter('WARNING')}
        className={`p-3.5 rounded-xl border text-left transition-all ${
          activeFilter === 'WARNING'
            ? 'bg-amber-950/60 border-amber-500 ring-1 ring-amber-500/40'
            : 'bg-warning-bg border-warning-border hover:border-amber-500/80'
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-amber-300 uppercase tracking-wider">Warning</span>
          <AlertCircle className="w-4 h-4 text-amber-400" />
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold font-mono text-amber-400">{warning}</span>
          <span className="text-xs text-amber-300/70 font-mono">urgent triage</span>
        </div>
      </button>

      {/* Stable / Avg ETA Tile */}
      <div className="p-3.5 rounded-xl bg-telemetry-panel border border-telemetry-border text-left">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Avg Arrival ETA</span>
          <Clock className="w-4 h-4 text-cyan-400" />
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-2xl font-bold font-mono text-cyan-300">{avgEta} <span className="text-sm font-sans text-slate-400">m</span></span>
          <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
            <ShieldCheck className="w-3 h-3" />
            {stable} stable
          </span>
        </div>
      </div>
    </div>
  );
};
