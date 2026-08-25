import React, { useState, useMemo } from 'react';
import type { Patient, FilterState, RiskLevel } from '../types/patient';
import { PatientRow } from './PatientRow';
import { SearchX, Activity } from 'lucide-react';

interface PatientTableProps {
  patients: Patient[];
  filterState: FilterState;
  onUpdateAssignedBay?: (patientId: string, bay: string) => void;
}

export const PatientTable: React.FC<PatientTableProps> = ({
  patients,
  filterState,
  onUpdateAssignedBay,
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(patients[0]?.id || null);

  const handleToggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  // Filter and Sort Patients
  const filteredPatients = useMemo(() => {
    return patients
      .filter(patient => {
        // Risk Filter
        if (filterState.riskFilter !== 'ALL' && patient.riskLevel !== filterState.riskFilter) {
          return false;
        }

        // Search Query
        if (filterState.searchQuery.trim()) {
          const q = filterState.searchQuery.toLowerCase();
          const matchId = patient.id.toLowerCase().includes(q);
          const matchName = patient.name.toLowerCase().includes(q);
          const matchRig = patient.ambulanceId.toLowerCase().includes(q);
          const matchComplaint = patient.chiefComplaint.toLowerCase().includes(q);
          const matchFlag = patient.patternFlags.some(f => f.name.toLowerCase().includes(q) || f.explanation.toLowerCase().includes(q));

          if (!matchId && !matchName && !matchRig && !matchComplaint && !matchFlag) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (filterState.sortBy === 'RISK_FIRST') {
          const riskWeight: Record<RiskLevel, number> = { CRITICAL: 1, WARNING: 2, STABLE: 3 };
          const diff = riskWeight[a.riskLevel] - riskWeight[b.riskLevel];
          if (diff !== 0) return diff;
          return a.etaMinutes - b.etaMinutes; // secondary sort by ETA
        }

        if (filterState.sortBy === 'ETA_SOONEST') {
          return a.etaMinutes - b.etaMinutes;
        }

        if (filterState.sortBy === 'PATIENT_ID') {
          return a.id.localeCompare(b.id);
        }

        return 0;
      });
  }, [patients, filterState]);

  return (
    <div className="w-full">
      {/* Table Subheader Info */}
      <div className="flex items-center justify-between px-2 mb-3">
        <span className="text-xs font-mono text-slate-400 font-bold uppercase tracking-wider flex items-center gap-2">
          <Activity className="w-4 h-4 text-cyan-400" />
          Showing {filteredPatients.length} of {patients.length} Incoming Ambulances
        </span>
        <span className="text-[11px] font-mono text-slate-500 hidden sm:inline">
          Click row to expand vitals trend line charts & diagnostic flags
        </span>
      </div>

      {/* Patients List */}
      {filteredPatients.length > 0 ? (
        <div className="space-y-3">
          {filteredPatients.map(patient => (
            <PatientRow
              key={patient.id}
              patient={patient}
              isExpanded={expandedId === patient.id}
              onToggleExpand={handleToggleExpand}
              onUpdateAssignedBay={onUpdateAssignedBay}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-telemetry-panel border border-telemetry-border p-12 rounded-xl text-center">
          <SearchX className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-200 font-mono">No Matching Inbound Ambulances</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
            No incoming patients found matching the selected filter criteria or search query.
          </p>
        </div>
      )}
    </div>
  );
};
