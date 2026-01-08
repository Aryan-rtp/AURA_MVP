import React from 'react';
import Icon from '../../../components/AppIcon';

const DetailPanel = ({ isOpen, onClose, selectedData }) => {
  if (!isOpen || !selectedData) return null;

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

  const getStatusText = (value, config) => {
    if (value < config?.normalRange?.min) return { text: 'Below Normal', color: 'text-error' };
    if (value > config?.normalRange?.max) return { text: 'Above Normal', color: 'text-warning' };
    return { text: 'Normal', color: 'text-success' };
  };

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/50 z-[300] lg:hidden"
        onClick={onClose}
      />
      <div className="fixed top-0 right-0 bottom-0 w-full md:w-96 lg:w-[400px] bg-card border-l border-border shadow-clinical-lg z-[400] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border p-4 md:p-6 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Detailed Analysis</h3>
              <p className="text-sm text-muted-foreground mt-1">{selectedData?.time}</p>
            </div>
            <button
              className="p-2 hover:bg-muted rounded-md transition-colors duration-200"
              onClick={onClose}
            >
              <Icon name="X" size={20} />
            </button>
          </div>
        </div>

        <div className="p-4 md:p-6 space-y-6">
          {Object.keys(vitalConfig)?.map((vitalKey) => {
            const config = vitalConfig?.[vitalKey];
            const value = selectedData?.[vitalKey];
            if (value === null || value === undefined) return null;

            const status = getStatusText(value, config);

            return (
              <div key={vitalKey} className="bg-muted/30 rounded-lg p-4">
                <div className="flex items-center gap-3 mb-4">
                  <div 
                    className="flex items-center justify-center w-12 h-12 rounded-lg"
                    style={{ backgroundColor: `${config?.color}15` }}
                  >
                    <Icon name={config?.icon} size={24} color={config?.color} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-foreground">{config?.label}</h4>
                    <p className="text-xs text-muted-foreground">{config?.unit}</p>
                  </div>
                  <span className={`text-xs font-medium ${status?.color}`}>
                    {status?.text}
                  </span>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Current Value</span>
                    <span className="text-2xl font-bold data-text" style={{ color: config?.color }}>
                      {value} {config?.unit}
                    </span>
                  </div>

                  <div className="pt-3 border-t border-border space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Normal Range</span>
                      <span className="font-medium data-text text-foreground">
                        {config?.normalRange?.min} - {config?.normalRange?.max} {config?.unit}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Deviation</span>
                      <span className={`font-medium data-text ${status?.color}`}>
                        {value < config?.normalRange?.min 
                          ? `${(config?.normalRange?.min - value)?.toFixed(1)} below`
                          : value > config?.normalRange?.max
                          ? `${(value - config?.normalRange?.max)?.toFixed(1)} above`
                          : 'Within range'}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-border">
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full transition-all duration-300"
                        style={{ 
                          width: `${Math.min(100, (value / config?.normalRange?.max) * 100)}%`,
                          backgroundColor: config?.color
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Icon name="Info" size={20} className="text-primary mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2">Clinical Notes</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Equipment calibration status: {selectedData?.calibrationStatus}. All readings are within acceptable monitoring parameters. Continue standard observation protocols.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-200 font-medium">
              <Icon name="FileText" size={18} />
              Generate Report
            </button>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-border rounded-lg hover:bg-muted transition-colors duration-200 font-medium text-foreground">
              <Icon name="Bell" size={18} />
              Set Alert Threshold
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default DetailPanel;