import React from 'react';
import type { Patient } from '../types/patient';
import { PatternTag } from './PatternTag';
import { PatientDetailPanel } from './PatientDetailPanel';
import { ChevronDown, ChevronUp, Ambulance, Clock } from 'lucide-react';

interface PatientRowProps {
  patient: Patient;
  isExpanded: boolean;
  onToggleExpand: (patientId: string) => void;
  onUpdateAssignedBay?: (patientId: string, bay: string) => void;
}

export const PatientRow: React.FC<PatientRowProps> = ({
  patient,
  isExpanded,
  onToggleExpand,
  onUpdateAssignedBay,
}) => {
  const getRiskBadge = () => {
    switch (patient.riskLevel) {
      case 'CRITICAL':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-red-950/80 text-red-300 border border-red-500/60 text-xs font-bold font-mono pulse-red">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            CRITICAL
          </span>
        );
      case 'WARNING':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-950/80 text-amber-300 border border-amber-500/60 text-xs font-bold font-mono pulse-amber">
            <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            WARNING
          </span>
        );
      case 'STABLE':
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-950/40 text-emerald-300 border border-emerald-800/60 text-xs font-bold font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            STABLE
          </span>
        );
    }
  };

  const getEtaBadge = () => {
    const isUrgent = patient.etaMinutes <= 5;
    return (
      <div className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold border ${
        isUrgent
          ? 'bg-red-950/90 text-red-300 border-red-600 animate-pulse'
          : 'bg-slate-900 text-cyan-300 border-slate-700'
      }`}>
        <Clock className={`w-3.5 h-3.5 ${isUrgent ? 'text-red-400' : 'text-cyan-400'}`} />
        <span>{patient.etaMinutes} min{patient.etaMinutes === 1 ? '' : 's'}</span>
      </div>
    );
  };

  const getRowBgClass = () => {
    if (isExpanded) return 'bg-slate-900/90 border-cyan-500/50';
    if (patient.riskLevel === 'CRITICAL') return 'bg-red-950/10 hover:bg-red-950/30 border-red-900/30';
    if (patient.riskLevel === 'WARNING') return 'bg-amber-950/10 hover:bg-amber-950/20 border-amber-900/30';
    return 'bg-telemetry-panel hover:bg-telemetry-hover border-telemetry-border';
  };

  return (
    <div className="mb-3 transition-all duration-150">
      {/* Main Table Row */}
      <div
        onClick={() => onToggleExpand(patient.id)}
        className={`p-3 md:p-4 rounded-xl border cursor-pointer select-none transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-3 shadow-md ${getRowBgClass()}`}
      >
        {/* Patient ID & Ambulance Info */}
        <div className="flex items-center gap-3 min-w-[210px]">
          <div className="flex flex-col items-center justify-center p-2 rounded-lg bg-slate-950 border border-slate-800 text-center shrink-0 w-12">
            <Ambulance className={`w-5 h-5 ${
              patient.riskLevel === 'CRITICAL' ? 'text-red-400' : patient.riskLevel === 'WARNING' ? 'text-amber-400' : 'text-emerald-400'
            }`} />
            <span className="text-[9px] font-mono text-slate-400 font-bold uppercase mt-0.5">{patient.rigType}</span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold font-mono text-white tracking-wide">{patient.id}</span>
              {getRiskBadge()}
            </div>
            <div className="text-xs text-slate-300 font-medium flex items-center gap-1.5 mt-0.5">
              <span className="text-slate-400 font-mono">{patient.ambulanceId}</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-300">{patient.age}{patient.gender}</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-400 text-[11px] truncate max-w-[140px]">{patient.chiefComplaint}</span>
            </div>
          </div>
        </div>

        {/* ETA & Quick Vitals Snapshot */}
        <div className="flex items-center gap-3 flex-wrap lg:flex-nowrap">
          {getEtaBadge()}

          {/* Mini Vitals Bar */}
          <div className="flex items-center gap-2 bg-slate-950/80 border border-slate-800/80 px-2.5 py-1.5 rounded-lg text-xs font-mono">
            <div className="flex items-center gap-1">
              <span className="text-slate-400 text-[10px]">HR:</span>
              <span className={`font-bold ${patient.currentVitals.hr > 100 ? 'text-red-400' : 'text-emerald-400'}`}>
                {patient.currentVitals.hr}
              </span>
            </div>
            <span className="text-slate-800">|</span>
            <div className="flex items-center gap-1">
              <span className="text-slate-400 text-[10px]">SpO2:</span>
              <span className={`font-bold ${patient.currentVitals.spo2 < 90 ? 'text-red-400' : 'text-cyan-400'}`}>
                {patient.currentVitals.spo2}%
              </span>
            </div>
            <span className="text-slate-800">|</span>
            <div className="flex items-center gap-1">
              <span className="text-slate-400 text-[10px]">BP:</span>
              <span className="font-bold text-amber-300">
                {patient.currentVitals.sysBp}/{patient.currentVitals.diaBp}
              </span>
            </div>
            <span className="text-slate-800">|</span>
            <div className="flex items-center gap-1">
              <span className="text-slate-400 text-[10px]">T:</span>
              <span className="font-bold text-emerald-300">
                {patient.currentVitals.temp}°
              </span>
            </div>
          </div>
        </div>

        {/* Pattern Flags Tags */}
        <div className="flex items-center gap-1.5 flex-wrap min-w-[200px]">
          {patient.patternFlags.map(flag => (
            <PatternTag key={flag.id} flag={flag} />
          ))}
        </div>

        {/* Expand Action Button */}
        <div className="flex items-center justify-between lg:justify-end gap-2 border-t lg:border-t-0 pt-2 lg:pt-0 border-slate-800">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleExpand(patient.id);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all ${
              isExpanded
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-900 hover:bg-slate-800 text-cyan-400 border border-slate-800'
            }`}
          >
            <span>{isExpanded ? 'Hide Vitals' : 'View Vitals'}</span>
            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Expanded Detail Panel */}
      {isExpanded && (
        <PatientDetailPanel
          patient={patient}
          onClose={() => onToggleExpand(patient.id)}
          onUpdateAssignedBay={onUpdateAssignedBay}
        />
      )}
    </div>
  );
};
