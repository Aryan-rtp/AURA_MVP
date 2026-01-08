import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';

const AlertFeed = ({ alerts }) => {
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [filterRoom, setFilterRoom] = useState('all');

  const severityOptions = [
    { value: 'all', label: 'All Severities' },
    { value: 'critical', label: 'Critical Only' },
    { value: 'monitoring', label: 'Monitoring Only' },
    { value: 'stable', label: 'Stable Only' }
  ];

  const roomOptions = [
    { value: 'all', label: 'All Rooms' },
    { value: 'ICU-201', label: 'ICU-201' },
    { value: 'ICU-202', label: 'ICU-202' },
    { value: 'ICU-203', label: 'ICU-203' },
    { value: 'ICU-204', label: 'ICU-204' },
    { value: 'ICU-205', label: 'ICU-205' }
  ];

  const filteredAlerts = alerts?.filter(alert => {
    const severityMatch = filterSeverity === 'all' || alert?.severity === filterSeverity;
    const roomMatch = filterRoom === 'all' || alert?.room === filterRoom;
    return severityMatch && roomMatch;
  });

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return { name: 'AlertTriangle', color: 'text-error' };
      case 'monitoring':
        return { name: 'AlertCircle', color: 'text-warning' };
      case 'stable':
        return { name: 'CheckCircle', color: 'text-success' };
      default:
        return { name: 'Info', color: 'text-muted-foreground' };
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div className="flex items-center gap-2">
          <Icon name="Activity" size={24} className="text-primary" />
          <h2 className="text-lg md:text-xl font-semibold text-foreground">Alert Feed</h2>
        </div>
        <span className="px-3 py-1 text-xs font-semibold text-primary bg-primary/10 rounded-full">
          {filteredAlerts?.length} Alerts
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <Select
          label="Filter by Severity"
          options={severityOptions}
          value={filterSeverity}
          onChange={setFilterSeverity}
        />
        <Select
          label="Filter by Room"
          options={roomOptions}
          value={filterRoom}
          onChange={setFilterRoom}
        />
      </div>
      <div className="flex-1 overflow-y-auto space-y-3">
        {filteredAlerts?.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Icon name="CheckCircle" size={48} className="text-success mb-4" />
            <p className="text-sm text-muted-foreground">No alerts matching filters</p>
          </div>
        ) : (
          filteredAlerts?.map((alert) => {
            const iconConfig = getSeverityIcon(alert?.severity);
            return (
              <div
                key={alert?.id}
                className="bg-muted rounded-lg p-4 hover:bg-muted/80 transition-colors duration-200 cursor-pointer"
              >
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-lg ${alert?.severity === 'critical' ? 'bg-error/10' : alert?.severity === 'monitoring' ? 'bg-warning/10' : 'bg-success/10'}`}>
                    <Icon name={iconConfig?.name} size={20} className={iconConfig?.color} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">{alert?.patientName}</h3>
                        <p className="text-xs text-muted-foreground">{alert?.room} • {alert?.mrn}</p>
                      </div>
                      {alert?.acknowledged && (
                        <Icon name="Check" size={16} className="text-success" />
                      )}
                    </div>
                    <p className="text-sm text-foreground mb-2">{alert?.alertType}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Icon name="Clock" size={12} />
                      <span>{formatTimestamp(alert?.timestamp)}</span>
                      <span>•</span>
                      <span>{alert?.assignedNurse}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default AlertFeed;