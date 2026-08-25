import React from 'react';
import { Activity, PlusCircle, Play, Pause, RefreshCw, ShieldAlert } from 'lucide-react';

interface HeaderProps {
  isStreaming: boolean;
  onToggleStreaming: () => void;
  onAddAmbulance: () => void;
  secondsAgo: number;
  currentTimeStr: string;
  criticalCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  isStreaming,
  onToggleStreaming,
  onAddAmbulance,
  secondsAgo,
  currentTimeStr,
  criticalCount,
}) => {
  return (
    <header className="bg-telemetry-panel border-b border-telemetry-border px-4 py-3 sticky top-0 z-20 shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        {/* Title & Facility Info */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 shadow-inner">
            <Activity className="w-6 h-6 animate-pulse text-cyan-400" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                INCOMING PATIENTS MONITOR
              </h1>
              <span className="bg-slate-800 text-slate-300 text-[11px] font-mono font-semibold px-2 py-0.5 rounded border border-slate-700">
                ER TELE-TRIAGE
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono flex items-center gap-2 mt-0.5">
              <span>ST. JUDE TRAUMA CENTER</span>
              <span className="text-slate-600">•</span>
              <span>BAY COMMAND #04</span>
            </p>
          </div>
        </div>

        {/* Live Streaming Timestamp & Indicators */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Critical Alert Warning Chip */}
          {criticalCount > 0 && (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/80 border border-red-500/60 text-red-300 text-xs font-semibold animate-pulse shadow-md">
              <ShieldAlert className="w-4 h-4 text-red-400" />
              <span>{criticalCount} CRITICAL INBOUND</span>
            </div>
          )}

          {/* Real-time Streaming Ticker */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-200 text-xs font-mono">
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2.5 w-2.5">
                {isStreaming && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                )}
                <span
                  className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                    isStreaming ? 'bg-emerald-500 pulse-emerald' : 'bg-slate-500'
                  }`}
                ></span>
              </span>
              <span className="font-bold text-emerald-400 tracking-wider">
                {isStreaming ? 'LIVE' : 'PAUSED'}
              </span>
            </div>

            <span className="text-slate-700">|</span>
            <span className="text-slate-300 font-semibold">{currentTimeStr || '10:25:00 AM'}</span>
            <span className="text-slate-700">|</span>

            {/* Subtle last updated timestamp */}
            <span className="text-slate-400 text-[11px] flex items-center gap-1">
              <RefreshCw className={`w-3 h-3 ${isStreaming ? 'animate-spin' : ''} text-slate-500`} />
              <span>Updated {secondsAgo === 0 ? 'just now' : `${secondsAgo}s ago`}</span>
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleStreaming}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                isStreaming
                  ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
                  : 'bg-emerald-950/80 hover:bg-emerald-900 border-emerald-600 text-emerald-300'
              }`}
              title={isStreaming ? 'Pause real-time streaming' : 'Resume live stream'}
            >
              {isStreaming ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-amber-400" />
                  <span>Pause Stream</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Resume Stream</span>
                </>
              )}
            </button>

            <button
              onClick={onAddAmbulance}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs border border-cyan-400/40 shadow-sm transition-all active:scale-95"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Simulate Arrival</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
