import React from 'react';
import Icon from '../../../components/AppIcon';

const PatientListCard = ({ patient, isSelected, onClick }) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'critical':
        return {
          bgColor: 'bg-error/10',
          textColor: 'text-error',
          borderColor: 'border-error/20',
          label: 'Critical'
        };
      case 'monitoring':
        return {
          bgColor: 'bg-warning/10',
          textColor: 'text-warning',
          borderColor: 'border-warning/20',
          label: 'Monitoring'
        };
      case 'stable':
        return {
          bgColor: 'bg-success/10',
          textColor: 'text-success',
          borderColor: 'border-success/20',
          label: 'Stable'
        };
      default:
        return {
          bgColor: 'bg-muted',
          textColor: 'text-muted-foreground',
          borderColor: 'border-border',
          label: 'Unknown'
        };
    }
  };

  const statusConfig = getStatusConfig(patient?.status);

  return (
    <button
      onClick={onClick}
      className={`w-full p-3 md:p-4 rounded-lg border-2 transition-all duration-200 text-left ${
        isSelected
          ? 'bg-primary/10 border-primary shadow-clinical-md'
          : `bg-card ${statusConfig?.borderColor} hover:shadow-clinical hover:border-primary/30`
      }`}
      aria-label={`Select patient ${patient?.name}`}
      aria-pressed={isSelected}
    >
      <div className="flex items-start justify-between gap-2 md:gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-sm md:text-base font-semibold text-foreground truncate">
              {patient?.name}
            </h3>
            {patient?.hasAlerts && (
              <Icon name="AlertCircle" size={16} className="text-error flex-shrink-0" />
            )}
          </div>
          
          <div className="space-y-0.5 md:space-y-1">
            <p className="text-xs text-muted-foreground data-text">
              MRN: {patient?.mrn}
            </p>
            <p className="text-xs text-muted-foreground">
              {patient?.age}y • {patient?.gender} • Room {patient?.room}
            </p>
          </div>
        </div>

        <div className={`px-2 py-1 rounded-md text-xs font-medium whitespace-nowrap ${statusConfig?.bgColor} ${statusConfig?.textColor}`}>
          {statusConfig?.label}
        </div>
      </div>
      {patient?.admissionDate && (
        <div className="mt-2 pt-2 border-t border-border">
          <p className="text-xs text-muted-foreground">
            Admitted: {new Date(patient.admissionDate)?.toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric'
            })}
          </p>
        </div>
      )}
    </button>
  );
};

export default PatientListCard;