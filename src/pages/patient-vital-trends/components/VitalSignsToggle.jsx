import React from 'react';
import Icon from '../../../components/AppIcon';

const VitalSignsToggle = ({ activeVitals, onToggle }) => {
  const vitalSigns = [
    {
      id: 'heartRate',
      label: 'Heart Rate',
      icon: 'Heart',
      color: '#DC3545',
      unit: 'bpm'
    },
    {
      id: 'bloodPressure',
      label: 'Blood Pressure',
      icon: 'Activity',
      color: '#4A90E2',
      unit: 'mmHg'
    },
    {
      id: 'spo2',
      label: 'SpO₂',
      icon: 'Wind',
      color: '#20B2AA',
      unit: '%'
    },
    {
      id: 'temperature',
      label: 'Temperature',
      icon: 'Thermometer',
      color: '#FD7E14',
      unit: '°F'
    }
  ];

  return (
    <div className="flex flex-wrap gap-2 md:gap-3">
      {vitalSigns?.map((vital) => (
        <button
          key={vital?.id}
          className={`flex items-center gap-2 px-3 py-2 md:px-4 md:py-2.5 rounded-lg border transition-all duration-200 focus-ring ${
            activeVitals?.includes(vital?.id)
              ? 'bg-card border-border shadow-sm'
              : 'bg-muted/50 border-transparent opacity-50 hover:opacity-75'
          }`}
          onClick={() => onToggle(vital?.id)}
          style={{
            borderLeftWidth: activeVitals?.includes(vital?.id) ? '3px' : '1px',
            borderLeftColor: activeVitals?.includes(vital?.id) ? vital?.color : 'transparent'
          }}
        >
          <Icon 
            name={vital?.icon} 
            size={16} 
            color={activeVitals?.includes(vital?.id) ? vital?.color : 'currentColor'}
          />
          <div className="text-left">
            <div className="text-xs md:text-sm font-medium text-foreground">{vital?.label}</div>
            <div className="text-xs text-muted-foreground data-text">{vital?.unit}</div>
          </div>
          <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors duration-200 ${
            activeVitals?.includes(vital?.id)
              ? 'border-primary bg-primary' :'border-border bg-background'
          }`}>
            {activeVitals?.includes(vital?.id) && (
              <Icon name="Check" size={12} color="white" />
            )}
          </div>
        </button>
      ))}
    </div>
  );
};

export default VitalSignsToggle;