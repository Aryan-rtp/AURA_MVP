import React from 'react';
import Icon from '../../../components/AppIcon';

const VitalStatistics = ({ data, activeVitals }) => {
  const vitalConfig = {
    heartRate: {
      label: 'Heart Rate',
      icon: 'Heart',
      color: '#DC3545',
      unit: 'bpm',
      normalRange: { min: 60, max: 100 }
    },
    bloodPressure: {
      label: 'Blood Pressure',
      icon: 'Activity',
      color: '#4A90E2',
      unit: 'mmHg',
      normalRange: { min: 90, max: 140 }
    },
    spo2: {
      label: 'SpO₂',
      icon: 'Wind',
      color: '#20B2AA',
      unit: '%',
      normalRange: { min: 95, max: 100 }
    },
    temperature: {
      label: 'Temperature',
      icon: 'Thermometer',
      color: '#FD7E14',
      unit: '°F',
      normalRange: { min: 97.0, max: 99.5 }
    }
  };

  const calculateStats = (vitalKey) => {
    const values = data?.map(d => d?.[vitalKey])?.filter(v => v !== null && v !== undefined);
    if (values?.length === 0) return null;

    const min = Math.min(...values);
    const max = Math.max(...values);
    const avg = values?.reduce((a, b) => a + b, 0) / values?.length;
    const config = vitalConfig?.[vitalKey];
    
    const breaches = values?.filter(v => v < config?.normalRange?.min || v > config?.normalRange?.max)?.length;
    const breachPercentage = (breaches / values?.length) * 100;

    return {
      min: vitalKey === 'temperature' ? min?.toFixed(1) : Math.round(min),
      max: vitalKey === 'temperature' ? max?.toFixed(1) : Math.round(max),
      avg: vitalKey === 'temperature' ? avg?.toFixed(1) : Math.round(avg),
      breaches,
      breachPercentage: breachPercentage?.toFixed(1)
    };
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {activeVitals?.map((vitalKey) => {
        const config = vitalConfig?.[vitalKey];
        const stats = calculateStats(vitalKey);

        if (!stats) return null;

        const hasBreaches = stats?.breaches > 0;

        return (
          <div 
            key={vitalKey}
            className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-clinical hover:shadow-clinical-md transition-shadow duration-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div 
                  className="flex items-center justify-center w-10 h-10 rounded-lg"
                  style={{ backgroundColor: `${config?.color}15` }}
                >
                  <Icon name={config?.icon} size={20} color={config?.color} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{config?.label}</h3>
                  <p className="text-xs text-muted-foreground">{config?.unit}</p>
                </div>
              </div>
              {hasBreaches && (
                <div className="flex items-center gap-1 px-2 py-1 bg-warning/10 rounded-md">
                  <Icon name="AlertTriangle" size={14} className="text-warning" />
                  <span className="text-xs font-medium text-warning">{stats?.breaches}</span>
                </div>
              )}
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Average</span>
                <span className="text-lg font-bold data-text" style={{ color: config?.color }}>
                  {stats?.avg} {config?.unit}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-muted/50 rounded-md p-2">
                  <div className="text-xs text-muted-foreground mb-1">Minimum</div>
                  <div className="text-sm font-semibold data-text text-foreground">
                    {stats?.min} {config?.unit}
                  </div>
                </div>
                <div className="bg-muted/50 rounded-md p-2">
                  <div className="text-xs text-muted-foreground mb-1">Maximum</div>
                  <div className="text-sm font-semibold data-text text-foreground">
                    {stats?.max} {config?.unit}
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-border">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Threshold Breaches</span>
                  <span className={`text-sm font-semibold data-text ${hasBreaches ? 'text-warning' : 'text-success'}`}>
                    {stats?.breachPercentage}%
                  </span>
                </div>
                <div className="mt-2 h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-300 ${hasBreaches ? 'bg-warning' : 'bg-success'}`}
                    style={{ width: `${stats?.breachPercentage}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default VitalStatistics;