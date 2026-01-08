import React, { useState } from 'react';
import Icon from '../AppIcon';

const ConnectionStatus = ({ status }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  const getStatusConfig = () => {
    switch (status?.status) {
      case 'connected':
        return {
          label: 'Connected',
          color: 'text-success',
          indicatorClass: 'connected',
          icon: 'Wifi'
        };
      case 'degraded':
        return {
          label: 'Degraded',
          color: 'text-warning',
          indicatorClass: 'degraded',
          icon: 'WifiOff'
        };
      case 'disconnected':
        return {
          label: 'Disconnected',
          color: 'text-error',
          indicatorClass: 'disconnected',
          icon: 'WifiOff'
        };
      default:
        return {
          label: 'Unknown',
          color: 'text-muted-foreground',
          indicatorClass: 'disconnected',
          icon: 'WifiOff'
        };
    }
  };

  const config = getStatusConfig();
  const lastUpdateTime = new Date(status.lastUpdate)?.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  return (
    <div 
      className="relative"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <div className="connection-status">
        <div className={`connection-indicator ${config?.indicatorClass}`} />
        <span className={`hidden lg:inline text-sm ${config?.color}`}>
          {config?.label}
        </span>
        <Icon name={config?.icon} size={16} className={config?.color} />
      </div>
      {showTooltip && (
        <div className="absolute top-full right-0 mt-2 w-64 p-4 bg-popover border border-border rounded-lg shadow-clinical-lg z-[200]">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Connection Status</span>
              <span className={`text-sm font-semibold ${config?.color}`}>{config?.label}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Quality</span>
              <span className="text-xs font-medium data-text">{status?.quality}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Last Update</span>
              <span className="text-xs font-medium data-text">{lastUpdateTime}</span>
            </div>
            <div className="pt-2 border-t border-border">
              <p className="text-xs text-muted-foreground">
                {status?.status === 'connected' ?'Real-time data streaming active'
                  : status?.status === 'degraded' ?'Experiencing connection issues' :'Connection lost - attempting reconnect'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConnectionStatus;