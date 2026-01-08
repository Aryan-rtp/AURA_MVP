import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AlertCard = ({ alert, onAcknowledge, onCallPhysician, onUpdateStatus }) => {
  const getSeverityConfig = (severity) => {
    switch (severity) {
      case 'critical':
        return {
          bgColor: 'bg-error/10',
          borderColor: 'border-error',
          textColor: 'text-error',
          icon: 'AlertTriangle',
          label: 'CRITICAL'
        };
      case 'monitoring':
        return {
          bgColor: 'bg-warning/10',
          borderColor: 'border-warning',
          textColor: 'text-warning',
          icon: 'AlertCircle',
          label: 'MONITORING'
        };
      case 'stable':
        return {
          bgColor: 'bg-success/10',
          borderColor: 'border-success',
          textColor: 'text-success',
          icon: 'CheckCircle',
          label: 'STABLE'
        };
      default:
        return {
          bgColor: 'bg-muted',
          borderColor: 'border-border',
          textColor: 'text-muted-foreground',
          icon: 'Info',
          label: 'UNKNOWN'
        };
    }
  };

  const config = getSeverityConfig(alert?.severity);
  const elapsedMinutes = Math.floor((Date.now() - new Date(alert.timestamp)?.getTime()) / 60000);

  return (
    <div className={`${config?.bgColor} border-2 ${config?.borderColor} rounded-lg p-4 md:p-6 transition-all duration-200 hover:shadow-clinical-md`}>
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <div className={`${config?.bgColor} p-2 rounded-lg`}>
            <Icon name={config?.icon} size={20} className={config?.textColor} />
          </div>
          <div>
            <span className={`text-xs font-bold ${config?.textColor}`}>{config?.label}</span>
            <h3 className="text-sm md:text-base font-semibold text-foreground">{alert?.patientName}</h3>
          </div>
        </div>
        {alert?.isNew && (
          <span className="px-2 py-1 text-xs font-bold text-white bg-error rounded-full animate-pulse">
            NEW
          </span>
        )}
      </div>
      <div className="space-y-3 mb-4">
        <div className="flex items-center gap-2">
          <Icon name="MapPin" size={16} className="text-muted-foreground" />
          <span className="text-sm text-foreground font-medium">{alert?.room}</span>
          <span className="text-xs text-muted-foreground">•</span>
          <span className="text-xs text-muted-foreground data-text">{alert?.mrn}</span>
        </div>

        <div className="bg-card rounded-md p-3">
          <p className="text-sm text-foreground font-medium mb-2">{alert?.alertType}</p>
          <p className="text-xs text-muted-foreground">{alert?.description}</p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {alert?.vitals?.map((vital, index) => (
            <div key={index} className="flex items-center gap-2 bg-card rounded-md p-2">
              <Icon name={vital?.icon} size={16} className={vital?.status === 'critical' ? 'text-error' : vital?.status === 'warning' ? 'text-warning' : 'text-success'} />
              <div>
                <p className="text-xs text-muted-foreground">{vital?.label}</p>
                <p className={`text-sm font-semibold data-text ${vital?.status === 'critical' ? 'text-error' : vital?.status === 'warning' ? 'text-warning' : 'text-foreground'}`}>
                  {vital?.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Icon name="Clock" size={14} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground">
            {elapsedMinutes < 1 ? 'Just now' : `${elapsedMinutes} min ago`}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="User" size={14} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground">{alert?.assignedNurse}</span>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        <Button
          variant={alert?.acknowledged ? "outline" : "default"}
          size="sm"
          iconName={alert?.acknowledged ? "Check" : "CheckCircle"}
          iconPosition="left"
          onClick={() => onAcknowledge(alert?.id)}
          disabled={alert?.acknowledged}
          fullWidth
        >
          {alert?.acknowledged ? 'Acknowledged' : 'Acknowledge'}
        </Button>
        <Button
          variant="secondary"
          size="sm"
          iconName="Phone"
          iconPosition="left"
          onClick={() => onCallPhysician(alert?.id)}
          fullWidth
        >
          Call MD
        </Button>
        <Button
          variant="outline"
          size="sm"
          iconName="RefreshCw"
          iconPosition="left"
          onClick={() => onUpdateStatus(alert?.id)}
          fullWidth
        >
          Update
        </Button>
      </div>
    </div>
  );
};

export default AlertCard;