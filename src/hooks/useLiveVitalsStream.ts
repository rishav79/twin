import { useState, useEffect, useCallback } from 'react';
import type { Patient } from '../types/patient';
import { INITIAL_PATIENTS } from '../data/mockPatients';

export function useLiveVitalsStream() {
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS);
  const [isStreaming, setIsStreaming] = useState<boolean>(true);
  const [lastTickTime, setLastTickTime] = useState<Date>(new Date());
  const [secondsAgo, setSecondsAgo] = useState<number>(0);
  const [currentTimeStr, setCurrentTimeStr] = useState<string>('');

  // Update live clock ticker every second
  useEffect(() => {
    const clockInterval = setInterval(() => {
      const now = new Date();
      setCurrentTimeStr(now.toLocaleTimeString('en-US', { hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      const diffSec = Math.floor((now.getTime() - lastTickTime.getTime()) / 1000);
      setSecondsAgo(diffSec);
    }, 1000);

    return () => clearInterval(clockInterval);
  }, [lastTickTime]);

  // Vitals simulation stream tick every 3.5 seconds
  useEffect(() => {
    if (!isStreaming) return;

    const streamInterval = setInterval(() => {
      const now = new Date();
      const timeLabel = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });

      setPatients(prevPatients =>
        prevPatients.map(patient => {
          // Fluctuate HR, SpO2, BP slightly based on risk level
          const hrDelta = Math.floor(Math.random() * 5) - 2; // -2 to +2
          const spo2Delta = Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0;
          const sysDelta = Math.floor(Math.random() * 5) - 2;

          const newHr = Math.max(40, Math.min(180, patient.currentVitals.hr + hrDelta));
          const newSpo2 = Math.max(70, Math.min(100, patient.currentVitals.spo2 + spo2Delta));
          const newSys = Math.max(60, Math.min(220, patient.currentVitals.sysBp + sysDelta));
          const newDia = Math.max(40, Math.min(130, Math.round(newSys * 0.62)));
          const newMap = Math.round(newDia + (newSys - newDia) / 3);

          const newPoint = {
            time: timeLabel,
            timeOffsetSec: 0,
            hr: newHr,
            spo2: newSpo2,
            sysBp: newSys,
            diaBp: newDia,
            temp: patient.currentVitals.temp,
            map: newMap,
          };

          // Append to vitals history (keep last 12 points)
          const updatedHistory = [...patient.vitalsHistory.slice(-11), newPoint];

          // Slowly countdown ETA if > 1
          const newEta = patient.etaMinutes > 1 ? Math.max(1, patient.etaMinutes - (Math.random() > 0.8 ? 1 : 0)) : 1;

          return {
            ...patient,
            etaMinutes: newEta,
            currentVitals: {
              ...patient.currentVitals,
              hr: newHr,
              spo2: newSpo2,
              sysBp: newSys,
              diaBp: newDia,
            },
            vitalsHistory: updatedHistory,
            lastUpdated: 'Just now',
          };
        })
      );

      setLastTickTime(now);
      setSecondsAgo(0);
    }, 3500);

    return () => clearInterval(streamInterval);
  }, [isStreaming]);

  const toggleStreaming = useCallback(() => {
    setIsStreaming(prev => !prev);
  }, []);

  const addNewInboundAmbulance = useCallback(() => {
    const randomIdNum = Math.floor(1000 + Math.random() * 9000);
    const id = `PT-${randomIdNum}`;
    const now = new Date();
    const timeLabel = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' });

    const newPatient: Patient = {
      id,
      name: 'Trauma Inbound #' + Math.floor(Math.random() * 99 + 1),
      age: Math.floor(Math.random() * 50 + 20),
      gender: Math.random() > 0.5 ? 'M' : 'F',
      ambulanceId: `Medic ${Math.floor(Math.random() * 30 + 1)}`,
      rigType: 'ALS',
      etaMinutes: Math.floor(Math.random() * 8 + 2),
      riskLevel: 'CRITICAL',
      chiefComplaint: 'Acute Gunshot Wound / Penetrating Chest Trauma',
      currentVitals: {
        hr: 142,
        sysBp: 78,
        diaBp: 46,
        spo2: 87,
        temp: 97.2,
        respRate: 32,
        gcs: 11,
      },
      patternFlags: [
        {
          id: `flag-new-1-${Date.now()}`,
          name: 'Hemorrhagic Shock',
          severity: 'CRITICAL',
          explanation: 'Hemorrhagic Shock: profound hypotensive decompensation (BP 78/46) with severe tachycardia (142 BPM).',
          category: 'Hemodynamic',
        },
        {
          id: `flag-new-2-${Date.now()}`,
          name: 'Tension Pneumothorax Alert',
          severity: 'CRITICAL',
          explanation: 'Tension Pneumothorax Alert: unilateral diminished breath sounds & oxygen saturation dropping (87%).',
          category: 'Respiratory',
        },
      ],
      vitalsHistory: [
        { time: timeLabel, timeOffsetSec: -300, hr: 135, sysBp: 86, diaBp: 52, spo2: 91, temp: 97.4, map: 63 },
        { time: timeLabel, timeOffsetSec: -150, hr: 139, sysBp: 82, diaBp: 48, spo2: 89, temp: 97.3, map: 59 },
        { time: timeLabel, timeOffsetSec: 0, hr: 142, sysBp: 78, diaBp: 46, spo2: 87, temp: 97.2, map: 56 },
      ],
      medicNotes: 'Urgent transfer from Scene. Needle decompression performed right anterior chest. 2x 14G IVs running fast. Blood products requested on arrival.',
      interventionsGiven: ['Needle Decompression', 'High Flow O2 15L', 'TXA 1g IV', 'Pelvic Binder'],
      assignedBay: 'Trauma Bay 2',
      lastUpdated: 'Just now',
    };

    setPatients(prev => [newPatient, ...prev]);
    setLastTickTime(now);
    setSecondsAgo(0);
  }, []);

  return {
    patients,
    isStreaming,
    toggleStreaming,
    addNewInboundAmbulance,
    secondsAgo,
    currentTimeStr,
  };
}
