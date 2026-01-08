import React, { useState } from 'react';
import { Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine, ComposedChart } from 'recharts';
import Icon from '../../../components/AppIcon';

const TrendsChart = ({ data, activeVitals, onDataPointClick }) => {
  const [hoveredPoint, setHoveredPoint] = useState(null);

  const vitalConfig = {
    heartRate: {
      color: '#DC3545',
      label: 'Heart Rate',
      unit: 'bpm',
      normalRange: { min: 60, max: 100 },
      criticalRange: { min: 40, max: 130 }
    },
    bloodPressure: {
      color: '#4A90E2',
      label: 'Blood Pressure (Systolic)',
      unit: 'mmHg',
      normalRange: { min: 90, max: 140 },
      criticalRange: { min: 70, max: 180 }
    },
    spo2: {
      color: '#20B2AA',
      label: 'SpO₂',
      unit: '%',
      normalRange: { min: 95, max: 100 },
      criticalRange: { min: 88, max: 100 }
    },
    temperature: {
      color: '#FD7E14',
      label: 'Temperature',
      unit: '°F',
      normalRange: { min: 97.0, max: 99.5 },
      criticalRange: { min: 95.0, max: 103.0 }
    }
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-popover border border-border rounded-lg shadow-clinical-lg p-4 min-w-[200px]">
          <p className="text-sm font-semibold text-foreground mb-2">{label}</p>
          {payload?.map((entry, index) => {
            const config = vitalConfig?.[entry?.dataKey];
            const value = entry?.value;
            const isAbnormal = value < config?.normalRange?.min || value > config?.normalRange?.max;
            const isCritical = value < config?.criticalRange?.min || value > config?.criticalRange?.max;
            
            return (
              <div key={index} className="flex items-center justify-between gap-4 py-1">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: entry?.color }}
                  />
                  <span className="text-xs text-muted-foreground">{config?.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold data-text" style={{ color: entry?.color }}>
                    {value} {config?.unit}
                  </span>
                  {isCritical && (
                    <Icon name="AlertTriangle" size={14} className="text-error" />
                  )}
                  {isAbnormal && !isCritical && (
                    <Icon name="AlertCircle" size={14} className="text-warning" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      );
    }
    return null;
  };

  const handleChartClick = (data) => {
    if (data && data?.activePayload) {
      onDataPointClick(data?.activePayload?.[0]?.payload);
    }
  };

  return (
    <div className="w-full h-[400px] md:h-[500px] lg:h-[600px]" aria-label="Patient Vital Signs Trends Chart">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
          onClick={handleChartClick}
        >
          <defs>
            <linearGradient id="criticalZone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#DC3545" stopOpacity={0.1}/>
              <stop offset="95%" stopColor="#DC3545" stopOpacity={0.05}/>
            </linearGradient>
            <linearGradient id="warningZone" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#FD7E14" stopOpacity={0.1}/>
              <stop offset="95%" stopColor="#FD7E14" stopOpacity={0.05}/>
            </linearGradient>
          </defs>
          
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
          
          <XAxis 
            dataKey="time" 
            stroke="var(--color-muted-foreground)"
            style={{ fontSize: '12px' }}
            tick={{ fill: 'var(--color-muted-foreground)' }}
          />
          
          <YAxis 
            stroke="var(--color-muted-foreground)"
            style={{ fontSize: '12px' }}
            tick={{ fill: 'var(--color-muted-foreground)' }}
          />
          
          <Tooltip content={<CustomTooltip />} />
          
          <Legend 
            wrapperStyle={{ paddingTop: '20px' }}
            iconType="line"
          />

          {activeVitals?.includes('heartRate') && (
            <>
              <ReferenceLine 
                y={vitalConfig?.heartRate?.criticalRange?.max} 
                stroke="#DC3545" 
                strokeDasharray="3 3"
                label={{ value: 'Critical High', position: 'right', fill: '#DC3545', fontSize: 10 }}
              />
              <ReferenceLine 
                y={vitalConfig?.heartRate?.criticalRange?.min} 
                stroke="#DC3545" 
                strokeDasharray="3 3"
                label={{ value: 'Critical Low', position: 'right', fill: '#DC3545', fontSize: 10 }}
              />
              <Line
                type="monotone"
                dataKey="heartRate"
                stroke={vitalConfig?.heartRate?.color}
                strokeWidth={2}
                dot={{ r: 4, fill: vitalConfig?.heartRate?.color }}
                activeDot={{ r: 6, fill: vitalConfig?.heartRate?.color }}
                name={vitalConfig?.heartRate?.label}
              />
            </>
          )}

          {activeVitals?.includes('bloodPressure') && (
            <>
              <ReferenceLine 
                y={vitalConfig?.bloodPressure?.criticalRange?.max} 
                stroke="#4A90E2" 
                strokeDasharray="3 3"
              />
              <Line
                type="monotone"
                dataKey="bloodPressure"
                stroke={vitalConfig?.bloodPressure?.color}
                strokeWidth={2}
                dot={{ r: 4, fill: vitalConfig?.bloodPressure?.color }}
                activeDot={{ r: 6, fill: vitalConfig?.bloodPressure?.color }}
                name={vitalConfig?.bloodPressure?.label}
              />
            </>
          )}

          {activeVitals?.includes('spo2') && (
            <>
              <ReferenceLine 
                y={vitalConfig?.spo2?.criticalRange?.min} 
                stroke="#20B2AA" 
                strokeDasharray="3 3"
              />
              <Line
                type="monotone"
                dataKey="spo2"
                stroke={vitalConfig?.spo2?.color}
                strokeWidth={2}
                dot={{ r: 4, fill: vitalConfig?.spo2?.color }}
                activeDot={{ r: 6, fill: vitalConfig?.spo2?.color }}
                name={vitalConfig?.spo2?.label}
              />
            </>
          )}

          {activeVitals?.includes('temperature') && (
            <>
              <ReferenceLine 
                y={vitalConfig?.temperature?.criticalRange?.max} 
                stroke="#FD7E14" 
                strokeDasharray="3 3"
              />
              <Line
                type="monotone"
                dataKey="temperature"
                stroke={vitalConfig?.temperature?.color}
                strokeWidth={2}
                dot={{ r: 4, fill: vitalConfig?.temperature?.color }}
                activeDot={{ r: 6, fill: vitalConfig?.temperature?.color }}
                name={vitalConfig?.temperature?.label}
              />
            </>
          )}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TrendsChart;