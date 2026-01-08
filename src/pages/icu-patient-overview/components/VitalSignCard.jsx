import React from 'react';
import Icon from '../../../components/AppIcon';

const VitalSignCard = ({ vital }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'normal':
        return 'text-success';
      case 'warning':
        return 'text-warning';
      case 'critical':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up':
        return 'TrendingUp';
      case 'down':
        return 'TrendingDown';
      case 'stable':
        return 'Minus';
      default:
        return 'Minus';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6 shadow-clinical hover:shadow-clinical-md transition-shadow duration-200">
      <div className="flex items-start justify-between mb-3 md:mb-4">
        <div className="flex items-center gap-2 md:gap-3">
          <div className={`p-2 md:p-2.5 rounded-lg ${vital?.iconBg}`}>
            <Icon name={vital?.icon} size={20} className={vital?.iconColor} />
          </div>
          <div>
            <h3 className="text-xs md:text-sm font-medium text-muted-foreground">
              {vital?.label}
            </h3>
          </div>
        </div>
        <div className={`flex items-center gap-1 ${getStatusColor(vital?.status)}`}>
          <Icon name={getTrendIcon(vital?.trend)} size={16} />
        </div>
      </div>
      <div className="space-y-1 md:space-y-2">
        <div className="flex items-baseline gap-2">
          <span className={`text-2xl md:text-3xl lg:text-4xl font-bold data-text ${getStatusColor(vital?.status)}`}>
            {vital?.value}
          </span>
          <span className="text-sm md:text-base text-muted-foreground">
            {vital?.unit}
          </span>
        </div>

        {vital?.range && (
          <p className="text-xs text-muted-foreground">
            Normal: {vital?.range}
          </p>
        )}

        {vital?.lastUpdated && (
          <p className="text-xs text-muted-foreground">
            Updated: {new Date(vital.lastUpdated)?.toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit'
            })}
          </p>
        )}
      </div>
    </div>
  );
};

export default VitalSignCard;