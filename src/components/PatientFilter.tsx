import React from 'react';
import type { FilterState } from '../types/patient';
import { Search, Filter, ArrowUpDown, X } from 'lucide-react';

interface PatientFilterProps {
  filterState: FilterState;
  onChangeFilter: (newState: Partial<FilterState>) => void;
  counts: {
    all: number;
    critical: number;
    warning: number;
    stable: number;
  };
}

export const PatientFilter: React.FC<PatientFilterProps> = ({ filterState, onChangeFilter, counts }) => {
  return (
    <div className="bg-telemetry-panel border border-telemetry-border p-3 rounded-xl mb-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 shadow-md">
      {/* Risk Filter Buttons */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
        <span className="text-xs font-semibold text-slate-400 flex items-center gap-1 mr-1">
          <Filter className="w-3.5 h-3.5 text-cyan-400" />
          Filter:
        </span>

        <button
          onClick={() => onChangeFilter({ riskFilter: 'ALL' })}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
            filterState.riskFilter === 'ALL'
              ? 'bg-cyan-600 text-white shadow-sm'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <span>All</span>
          <span className="px-1.5 py-0.2 rounded-full bg-slate-950/50 text-[10px] font-mono">
            {counts.all}
          </span>
        </button>

        <button
          onClick={() => onChangeFilter({ riskFilter: 'CRITICAL' })}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
            filterState.riskFilter === 'CRITICAL'
              ? 'bg-red-600 text-white shadow-sm ring-1 ring-red-400'
              : 'bg-critical-bg text-red-300 hover:bg-red-950/60 border border-critical-border'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></span>
          <span>Critical</span>
          <span className="px-1.5 py-0.2 rounded-full bg-red-950 text-[10px] font-mono text-red-200">
            {counts.critical}
          </span>
        </button>

        <button
          onClick={() => onChangeFilter({ riskFilter: 'WARNING' })}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
            filterState.riskFilter === 'WARNING'
              ? 'bg-amber-600 text-white shadow-sm'
              : 'bg-warning-bg text-amber-300 hover:bg-amber-950/60 border border-warning-border'
          }`}
        >
          <span>Warning</span>
          <span className="px-1.5 py-0.2 rounded-full bg-amber-950 text-[10px] font-mono text-amber-200">
            {counts.warning}
          </span>
        </button>

        <button
          onClick={() => onChangeFilter({ riskFilter: 'STABLE' })}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
            filterState.riskFilter === 'STABLE'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-emerald-950/30 text-emerald-300 hover:bg-emerald-900/50 border border-emerald-800/40'
          }`}
        >
          <span>Stable</span>
          <span className="px-1.5 py-0.2 rounded-full bg-emerald-950 text-[10px] font-mono text-emerald-200">
            {counts.stable}
          </span>
        </button>
      </div>

      {/* Search Input & Sort Selector */}
      <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
        {/* Search Field */}
        <div className="relative flex-1 sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search patient, unit, complaint..."
            value={filterState.searchQuery}
            onChange={e => onChangeFilter({ searchQuery: e.target.value })}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-8 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 font-sans"
          />
          {filterState.searchQuery && (
            <button
              onClick={() => onChangeFilter({ searchQuery: '' })}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Sort Selector */}
        <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5">
          <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="text-xs text-slate-400 font-semibold hidden sm:inline">Sort:</span>
          <select
            value={filterState.sortBy}
            onChange={e => onChangeFilter({ sortBy: e.target.value as FilterState['sortBy'] })}
            className="bg-transparent text-xs text-slate-200 font-medium focus:outline-none cursor-pointer pr-1"
          >
            <option value="RISK_FIRST" className="bg-slate-900 text-slate-100">Risk Level (Critical First)</option>
            <option value="ETA_SOONEST" className="bg-slate-900 text-slate-100">ETA (Soonest First)</option>
            <option value="PATIENT_ID" className="bg-slate-900 text-slate-100">Patient ID</option>
          </select>
        </div>
      </div>
    </div>
  );
};
