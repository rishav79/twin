import React from 'react';
import type { PatternFlag } from '../types/patient';
import { AlertTriangle, AlertCircle, Info, Activity } from 'lucide-react';

interface PatternTagProps {
  flag: PatternFlag;
  showExplanationTooltip?: boolean;
}

export const PatternTag: React.FC<PatternTagProps> = ({ flag, showExplanationTooltip = true }) => {
  const getBadgeStyle = () => {
    switch (flag.severity) {
      case 'CRITICAL':
        return 'bg-critical-bg text-red-300 border-critical-border hover:border-red-500 hover:bg-red-950/40';
      case 'WARNING':
        return 'bg-warning-bg text-amber-300 border-warning-border hover:border-amber-500 hover:bg-amber-950/40';
      case 'STABLE':
      default:
        return 'bg-emerald-950/30 text-emerald-300 border-emerald-800/40 hover:border-emerald-500';
    }
  };

  const getIcon = () => {
    switch (flag.severity) {
      case 'CRITICAL':
        return <AlertTriangle className="w-3 h-3 text-red-400 shrink-0" />;
      case 'WARNING':
        return <AlertCircle className="w-3 h-3 text-amber-400 shrink-0" />;
      case 'STABLE':
      default:
        return <Activity className="w-3 h-3 text-emerald-400 shrink-0" />;
    }
  };

  return (
    <div
      className={`group relative inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium transition-all duration-150 cursor-pointer ${getBadgeStyle()}`}
      title={flag.explanation}
    >
      {getIcon()}
      <span>{flag.name}</span>

      {showExplanationTooltip && (
        <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:flex flex-col w-64 p-2.5 bg-slate-900 border border-slate-700 text-slate-100 rounded-lg shadow-xl text-xs z-30">
          <div className="flex items-center gap-1.5 font-semibold text-slate-200 mb-1 border-b border-slate-800 pb-1">
            <Info className="w-3.5 h-3.5 text-cyan-400" />
            <span>{flag.name}</span>
          </div>
          <p className="text-slate-300 leading-snug font-mono text-[11px]">{flag.explanation}</p>
        </div>
      )}
    </div>
  );
};
