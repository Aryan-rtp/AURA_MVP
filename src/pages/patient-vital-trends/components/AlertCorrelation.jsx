import React from 'react';
import Icon from '../../../components/AppIcon';

const AlertCorrelation = ({ data }) => {
  const correlations = [
    {
      id: 1,
      time: '14:23',
      vitals: ['Heart Rate', 'Blood Pressure'],
      pattern: 'Simultaneous elevation detected',
      intervention: 'Medication administered',
      outcome: 'Values normalized within 15 minutes',
      severity: 'warning'
    },
    {
      id: 2,
      time: '11:45',
      vitals: ['SpO₂', 'Heart Rate'],
      pattern: 'Oxygen saturation drop with compensatory tachycardia',
      intervention: 'Oxygen therapy increased',
      outcome: 'SpO₂ improved to 96%',
      severity: 'critical'
    },
    {
      id: 3,
      time: '09:12',
      vitals: ['Temperature', 'Heart Rate'],
      pattern: 'Fever spike with elevated pulse',
      intervention: 'Antipyretic given',
      outcome: 'Temperature trending down',
      severity: 'warning'
    }
  ];

  const getSeverityConfig = (severity) => {
    switch (severity) {
      case 'critical':
        return { color: 'text-error', bg: 'bg-error/10', icon: 'AlertTriangle' };
      case 'warning':
        return { color: 'text-warning', bg: 'bg-warning/10', icon: 'AlertCircle' };
      default:
        return { color: 'text-muted-foreground', bg: 'bg-muted', icon: 'Info' };
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-4 md:p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Alert Correlation Analysis</h3>
            <p className="text-sm text-muted-foreground mt-1">Pattern recognition between vital signs and interventions</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 rounded-md">
            <Icon name="TrendingUp" size={16} className="text-primary" />
            <span className="text-sm font-medium text-primary">{correlations?.length} Patterns</span>
          </div>
        </div>
      </div>
      <div className="divide-y divide-border">
        {correlations?.map((correlation) => {
          const config = getSeverityConfig(correlation?.severity);
          
          return (
            <div key={correlation?.id} className="p-4 md:p-6 hover:bg-muted/30 transition-colors duration-200">
              <div className="flex items-start gap-4">
                <div className={`flex items-center justify-center w-10 h-10 rounded-lg ${config?.bg} flex-shrink-0`}>
                  <Icon name={config?.icon} size={20} className={config?.color} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-semibold text-foreground data-text">{correlation?.time}</span>
                    <div className="flex flex-wrap gap-2">
                      {correlation?.vitals?.map((vital, index) => (
                        <span 
                          key={index}
                          className="px-2 py-0.5 text-xs font-medium bg-primary/10 text-primary rounded-full"
                        >
                          {vital}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <Icon name="Activity" size={14} className="text-muted-foreground mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-foreground">{correlation?.pattern}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <Icon name="Stethoscope" size={14} className="text-muted-foreground mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">{correlation?.intervention}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <Icon name="CheckCircle" size={14} className="text-success mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-success">{correlation?.outcome}</p>
                    </div>
                  </div>
                </div>

                <button className="p-2 hover:bg-muted rounded-md transition-colors duration-200 flex-shrink-0">
                  <Icon name="ChevronRight" size={18} className="text-muted-foreground" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <div className="p-4 md:p-6 border-t border-border bg-muted/30">
        <div className="flex items-center gap-3">
          <Icon name="Lightbulb" size={20} className="text-primary" />
          <div className="flex-1">
            <h4 className="text-sm font-semibold text-foreground mb-1">Clinical Insight</h4>
            <p className="text-sm text-muted-foreground">
              Pattern analysis shows strong correlation between cardiovascular parameters. Consider continuous monitoring protocols for early intervention.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertCorrelation;