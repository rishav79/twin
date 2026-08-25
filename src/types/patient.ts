export type RiskLevel = 'CRITICAL' | 'WARNING' | 'STABLE';

export interface PatternFlag {
  id: string;
  name: string;
  severity: RiskLevel;
  explanation: string;
  category: 'Hemodynamic' | 'Respiratory' | 'Cardiac' | 'Metabolic' | 'Trauma';
}

export interface VitalPoint {
  time: string;           // e.g., "10:14", "10:17"
  timeOffsetSec: number;  // seconds relative to T-0
  hr: number;             // Heart Rate (BPM)
  spo2: number;           // Oxygen Saturation (%)
  sysBp: number;          // Systolic Blood Pressure (mmHg)
  diaBp: number;          // Diastolic Blood Pressure (mmHg)
  temp: number;           // Temperature (°F)
  map: number;            // Mean Arterial Pressure
}

export interface Patient {
  id: string;               // e.g. "PT-9041"
  name: string;             // e.g. "John Doe" (or Anonymous/Unidentified Trauma #4)
  age: number;
  gender: 'M' | 'F' | 'NB';
  ambulanceId: string;      // e.g. "Medic 14", "AirMed 2"
  rigType: 'ALS' | 'BLS' | 'Air Ambulance' | 'CCT';
  etaMinutes: number;       // ETA in minutes
  riskLevel: RiskLevel;
  chiefComplaint: string;
  patternFlags: PatternFlag[];
  currentVitals: {
    hr: number;
    sysBp: number;
    diaBp: number;
    spo2: number;
    temp: number;
    respRate: number;
    gcs: number;            // Glasgow Coma Scale (3-15)
  };
  vitalsHistory: VitalPoint[];
  medicNotes: string;
  interventionsGiven: string[];
  assignedBay?: string;
  lastUpdated: string;
}

export interface FilterState {
  riskFilter: 'ALL' | RiskLevel;
  sortBy: 'RISK_FIRST' | 'ETA_SOONEST' | 'PATIENT_ID';
  searchQuery: string;
}
