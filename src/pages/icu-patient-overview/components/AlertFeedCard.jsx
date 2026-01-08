import React from 'react';
import Icon from '../../../components/AppIcon';

const AlertFeedCard = ({ alert }) => {
  const getSeverityConfig = (severity) => {
    switch (severity) {
      case 'critical':
        return {
          bgColor: 'bg-error/10',
          borderColor: 'border-error',
          textColor: 'text-error',
          icon: 'AlertTriangle',
          iconBg: 'bg-error/20'
        };
      case 'warning':
        return {
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning',
          textColor: 'text-warning',
          icon: 'AlertCircle',
          iconBg: 'bg-warning/20'
        };
      case 'info':
        return {
          bgColor: 'bg-primary/10',
          borderColor: 'border-primary',
          textColor: 'text-primary',
          icon: 'Info',
          iconBg: 'bg-primary/20'
        };
      default:
        return {
          bgColor: 'bg-muted',
          borderColor: 'border-border',
          textColor: 'text-muted-foreground',
          icon: 'Bell',
          iconBg: 'bg-muted'
        };
    }
  };

  const config = getSeverityConfig(alert?.severity);

  return (
    <div className={`p-3 md:p-4 rounded-lg border-l-4 ${config?.borderColor} ${config?.bgColor}`}>
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${config?.iconBg} flex-shrink-0`}>
          <Icon name={config?.icon} size={16} className={config?.textColor} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h4 className={`text-sm font-semibold ${config?.textColor}`}>
              {alert?.title}
            </h4>
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {new Date(alert.timestamp)?.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </span>
          </div>

          <p className="text-xs md:text-sm text-foreground mb-2">
            {alert?.message}
          </p>

          {alert?.patientName && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Icon name="User" size={12} />
              <span>{alert?.patientName}</span>
              {alert?.room && <span>• Room {alert?.room}</span>}
            </div>
          )}

          {alert?.value && (
            <div className="mt-2 flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Value:</span>
              <span className={`text-sm font-semibold data-text ${config?.textColor}`}>
                {alert?.value}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AlertFeedCard;