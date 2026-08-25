import React, { useState } from 'react';
import type { Patient } from '../types/patient';
import { VitalsChart } from './VitalsChart';
import { PatternTag } from './PatternTag';
import {
  X,
  Ambulance,
  UserCheck,
  FileText,
  AlertTriangle,
  Stethoscope,
  Building2,
  Bell,
  Clock,
  Check,
} from 'lucide-react';

interface PatientDetailPanelProps {
  patient: Patient;
  onClose: () => void;
  onUpdateAssignedBay?: (patientId: string, bay: string) => void;
}

export const PatientDetailPanel: React.FC<PatientDetailPanelProps> = ({
  patient,
  onClose,
  onUpdateAssignedBay,
}) => {
  const [selectedBay, setSelectedBay] = useState<string>(patient.assignedBay || 'Trauma Bay 1');
  const [alertSent, setAlertSent] = useState<boolean>(false);

  const handleAlertTeam = () => {
    setAlertSent(true);
    setTimeout(() => setAlertSent(false), 3000);
  };

  const handleBayChange = (bay: string) => {
    setSelectedBay(bay);
    if (onUpdateAssignedBay) {
      onUpdateAssignedBay(patient.id, bay);
    }
  };

  const getRiskBanner = () => {
    switch (patient.riskLevel) {
      case 'CRITICAL':
        return {
          bg: 'bg-red-950/80 border-red-500 text-red-200',
          badgeBg: 'bg-red-600 text-white pulse-red',
          label: 'CRITICAL TRIAGE — IMMEDIATE RESUSCITATION BAY REQUIRED',
        };
      case 'WARNING':
        return {
          bg: 'bg-amber-950/80 border-amber-500 text-amber-200',
          badgeBg: 'bg-amber-600 text-white pulse-amber',
          label: 'HIGH WARNING — URGENT ED BED ASSIGNMENT NEEDED',
        };
      case 'STABLE':
      default:
        return {
          bg: 'bg-emerald-950/60 border-emerald-500 text-emerald-200',
          badgeBg: 'bg-emerald-600 text-white',
          label: 'STABLE TELEMETRY — STANDARD TRIAGE MONITORING',
        };
    }
  };

  const riskBanner = getRiskBanner();

  return (
    <div className="bg-telemetry-card border-t border-b border-telemetry-border p-4 md:p-6 shadow-2xl rounded-b-xl animate-fadeIn">
      {/* Header Banner */}
      <div className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 ${riskBanner.bg}`}>
        <div className="flex items-center gap-3">
          <span className={`px-2.5 py-1 rounded text-xs font-bold font-mono tracking-wide ${riskBanner.badgeBg}`}>
            {patient.riskLevel}
          </span>
          <span className="text-xs font-bold tracking-wider font-mono uppercase text-slate-100">
            {riskBanner.label}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-300 font-mono flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
            Inbound ETA: <strong className="text-white font-bold">{patient.etaMinutes} mins</strong>
          </span>
          <button
            onClick={onClose}
            className="p-1 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-white transition-all ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Patient & Ambulance Profile Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Profile Card */}
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 font-mono uppercase mb-2">
            <UserCheck className="w-4 h-4 text-cyan-400" />
            Patient Demographics
          </div>
          <div className="text-lg font-bold text-white font-mono">{patient.id}</div>
          <div className="text-sm font-semibold text-slate-200">{patient.name}</div>
          <div className="text-xs text-slate-400 mt-1 font-mono">
            {patient.age} Y/O {patient.gender === 'M' ? 'Male' : patient.gender === 'F' ? 'Female' : 'Non-Binary'}
          </div>
          <div className="mt-3 pt-2 border-t border-slate-800 text-xs text-slate-300">
            <span className="font-semibold text-slate-400">Chief Complaint:</span>
            <p className="text-cyan-300 mt-0.5 font-medium">{patient.chiefComplaint}</p>
          </div>
        </div>

        {/* Rig / Transport Card */}
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 font-mono uppercase mb-2">
            <Ambulance className="w-4 h-4 text-amber-400" />
            EMS Transport Unit
          </div>
          <div className="text-lg font-bold text-amber-400 font-mono">{patient.ambulanceId}</div>
          <div className="text-xs text-slate-300 font-mono">
            Rig Type: <span className="text-white font-semibold">{patient.rigType}</span>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-800 text-xs">
            <span className="font-semibold text-slate-400">Current Vitals Snapshot:</span>
            <div className="grid grid-cols-2 gap-1.5 mt-1 font-mono text-[11px]">
              <div className="bg-slate-950 p-1.5 rounded border border-slate-800">
                HR: <span className="text-red-400 font-bold">{patient.currentVitals.hr} BPM</span>
              </div>
              <div className="bg-slate-950 p-1.5 rounded border border-slate-800">
                SpO2: <span className="text-cyan-400 font-bold">{patient.currentVitals.spo2}%</span>
              </div>
              <div className="bg-slate-950 p-1.5 rounded border border-slate-800">
                BP: <span className="text-amber-400 font-bold">{patient.currentVitals.sysBp}/{patient.currentVitals.diaBp}</span>
              </div>
              <div className="bg-slate-950 p-1.5 rounded border border-slate-800">
                Temp: <span className="text-emerald-400 font-bold">{patient.currentVitals.temp}°F</span>
              </div>
            </div>
          </div>
        </div>

        {/* Paramedic Notes & Interventions */}
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-xl">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-400 font-mono uppercase mb-2">
            <FileText className="w-4 h-4 text-emerald-400" />
            Medic Transit Report
          </div>
          <p className="text-xs text-slate-300 font-mono leading-relaxed bg-slate-950 p-2 rounded border border-slate-800 max-h-24 overflow-y-auto">
            "{patient.medicNotes}"
          </p>

          <div className="mt-2 text-[11px] text-slate-400 font-mono">
            <span className="font-semibold text-slate-300">Field Interventions:</span>
            <div className="flex flex-wrap gap-1 mt-1">
              {patient.interventionsGiven.map((item, idx) => (
                <span key={idx} className="bg-slate-800 text-slate-200 px-1.5 py-0.5 rounded border border-slate-700">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Pattern Flags Diagnostic Breakdown Section */}
      <div className="mb-6 bg-slate-900/90 border border-slate-800 p-4 rounded-xl">
        <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-200 font-mono uppercase">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            Detected Automated Pattern Flags & Diagnostic Explanations
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            {patient.patternFlags.length} active flag(s)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {patient.patternFlags.map(flag => (
            <div
              key={flag.id}
              className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <PatternTag flag={flag} showExplanationTooltip={false} />
                <span className="text-[10px] font-mono text-slate-500 uppercase">{flag.category}</span>
              </div>
              <p className="text-xs font-mono text-slate-200 leading-relaxed bg-slate-900/80 p-2 rounded border border-slate-800/80">
                {flag.explanation}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Vitals Trend Graphs (Line Charts for HR, SpO2, BP, Temp) */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-200 font-mono uppercase">
            <Stethoscope className="w-4 h-4 text-cyan-400" />
            Full Vitals Trend Telemetry Over Time
          </div>
          <span className="text-xs font-mono text-slate-400">
            Real-time streaming resolution (10s intervals)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <VitalsChart vitalsHistory={patient.vitalsHistory} type="hr" height={190} />
          <VitalsChart vitalsHistory={patient.vitalsHistory} type="spo2" height={190} />
          <VitalsChart vitalsHistory={patient.vitalsHistory} type="bp" height={190} />
          <VitalsChart vitalsHistory={patient.vitalsHistory} type="temp" height={190} />
        </div>
      </div>

      {/* ER Bay Assignment & Trauma Alert Action Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Building2 className="w-5 h-5 text-cyan-400" />
          <div>
            <label className="text-xs font-bold text-slate-300 font-mono uppercase block">
              Assign Resuscitation / Trauma Bay:
            </label>
            <select
              value={selectedBay}
              onChange={e => handleBayChange(e.target.value)}
              className="mt-1 bg-slate-950 border border-slate-700 text-cyan-300 font-mono text-xs font-bold rounded-lg px-3 py-1.5 focus:outline-none focus:border-cyan-400"
            >
              <option value="Trauma Bay 1">Trauma Bay 1 (Critical ALS)</option>
              <option value="Trauma Bay 2">Trauma Bay 2 (Resuscitation)</option>
              <option value="Resuscitation Bay 3">Resuscitation Bay 3</option>
              <option value="ED Bed 4">ED Bed 4 (Cath Lab Pre-Arrival)</option>
              <option value="ED Bed 9">ED Bed 9 (Sepsis Bay)</option>
              <option value="Fast Track Bed 3">Fast Track Bed 3 (Stable)</option>
            </select>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleAlertTeam}
            className={`flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-md active:scale-95 ${
              alertSent
                ? 'bg-emerald-600 text-white'
                : 'bg-red-600 hover:bg-red-500 text-white ring-1 ring-red-400'
            }`}
          >
            {alertSent ? (
              <>
                <Check className="w-4 h-4" />
                <span>TRAUMA TEAM ALERTED!</span>
              </>
            ) : (
              <>
                <Bell className="w-4 h-4 animate-bounce" />
                <span>ALERT TRAUMA TEAM</span>
              </>
            )}
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-all"
          >
            Close Detail Panel
          </button>
        </div>
      </div>
    </div>
  );
};
