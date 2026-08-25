import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceArea,
  ReferenceLine,
} from 'recharts';
import type { VitalPoint } from '../types/patient';
import { Heart, Activity, Thermometer, Droplet } from 'lucide-react';

interface VitalsChartProps {
  vitalsHistory: VitalPoint[];
  type: 'hr' | 'spo2' | 'bp' | 'temp';
  height?: number;
}

export const VitalsChart: React.FC<VitalsChartProps> = ({ vitalsHistory, type, height = 180 }) => {
  const getChartConfig = () => {
    switch (type) {
      case 'hr':
        return {
          title: 'HEART RATE (HR)',
          unit: 'BPM',
          color: '#EF4444',
          icon: <Heart className="w-4 h-4 text-red-400" />,
          yDomain: [40, 160],
          refArea: { y1: 60, y2: 100, fill: 'rgba(16, 185, 129, 0.08)' },
          alertLine: { y: 100, label: 'Tachycardia Threshold (100 BPM)', color: '#EF4444' },
        };
      case 'spo2':
        return {
          title: 'OXYGEN SATURATION (SpO2)',
          unit: '%',
          color: '#38BDF8',
          icon: <Droplet className="w-4 h-4 text-cyan-400" />,
          yDomain: [70, 100],
          refArea: { y1: 92, y2: 100, fill: 'rgba(56, 189, 248, 0.08)' },
          alertLine: { y: 90, label: 'Hypoxia Danger (<90%)', color: '#F59E0B' },
        };
      case 'bp':
        return {
          title: 'BLOOD PRESSURE (BP)',
          unit: 'mmHg',
          colorSys: '#F59E0B',
          colorDia: '#FCD34D',
          icon: <Activity className="w-4 h-4 text-amber-400" />,
          yDomain: [40, 190],
          refArea: { y1: 90, y2: 120, fill: 'rgba(245, 158, 11, 0.08)' },
          alertLine: { y: 90, label: 'Hypotension Systolic (<90)', color: '#EF4444' },
        };
      case 'temp':
        return {
          title: 'TEMPERATURE',
          unit: '°F',
          color: '#10B981',
          icon: <Thermometer className="w-4 h-4 text-emerald-400" />,
          yDomain: [95, 104],
          refArea: { y1: 97, y2: 99.5, fill: 'rgba(16, 185, 129, 0.08)' },
          alertLine: { y: 100.4, label: 'Fever Cutoff (100.4°F)', color: '#F59E0B' },
        };
    }
  };

  const config = getChartConfig();
  const latestPoint = vitalsHistory[vitalsHistory.length - 1];

  const getLatestValue = () => {
    if (!latestPoint) return '--';
    if (type === 'hr') return `${latestPoint.hr} BPM`;
    if (type === 'spo2') return `${latestPoint.spo2}%`;
    if (type === 'bp') return `${latestPoint.sysBp}/${latestPoint.diaBp} mmHg`;
    if (type === 'temp') return `${latestPoint.temp}°F`;
    return '--';
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 shadow-inner">
      {/* Chart Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {config.icon}
          <span className="text-xs font-bold text-slate-300 tracking-wider font-mono">
            {config.title}
          </span>
        </div>
        <span className="text-sm font-bold font-mono text-white bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
          {getLatestValue()}
        </span>
      </div>

      {/* Recharts Container */}
      <div style={{ width: '100%', height }}>
        <ResponsiveContainer>
          <LineChart data={vitalsHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
            <XAxis
              dataKey="time"
              stroke="#64748B"
              tick={{ fill: '#64748B', fontSize: 10, fontFamily: 'monospace' }}
              tickLine={false}
            />
            <YAxis
              domain={config.yDomain}
              stroke="#64748B"
              tick={{ fill: '#64748B', fontSize: 10, fontFamily: 'monospace' }}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0F172A',
                borderColor: '#334155',
                borderRadius: '8px',
                color: '#F8FAFC',
                fontSize: '11px',
                fontFamily: 'monospace',
                boxShadow: '0 10px 15px -3px rgba(0,0,0,0.5)',
              }}
            />

            {/* Target Normal Zone Reference Area */}
            {config.refArea && (
              <ReferenceArea
                y1={config.refArea.y1}
                y2={config.refArea.y2}
                fill={config.refArea.fill}
                stroke="none"
              />
            )}

            {/* Alert Threshold Line */}
            {config.alertLine && (
              <ReferenceLine
                y={config.alertLine.y}
                stroke={config.alertLine.color}
                strokeDasharray="4 4"
                strokeWidth={1}
              />
            )}

            {/* Render Lines */}
            {type === 'bp' ? (
              <>
                <Line
                  type="monotone"
                  dataKey="sysBp"
                  name="Systolic (mmHg)"
                  stroke={config.colorSys}
                  strokeWidth={2.5}
                  dot={{ r: 3, fill: config.colorSys }}
                  activeDot={{ r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="diaBp"
                  name="Diastolic (mmHg)"
                  stroke={config.colorDia}
                  strokeWidth={2}
                  dot={{ r: 2.5, fill: config.colorDia }}
                  activeDot={{ r: 4 }}
                />
              </>
            ) : (
              <Line
                type="monotone"
                dataKey={type}
                name={`${config.title} (${config.unit})`}
                stroke={config.color}
                strokeWidth={2.5}
                dot={{ r: 3, fill: config.color }}
                activeDot={{ r: 5, stroke: '#FFFFFF', strokeWidth: 2 }}
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
