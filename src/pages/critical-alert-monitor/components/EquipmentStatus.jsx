import React from 'react';
import Icon from '../../../components/AppIcon';

const EquipmentStatus = ({ equipment }) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'online':
        return {
          color: 'text-success',
          bgColor: 'bg-success/10',
          label: 'Online',
          icon: 'CheckCircle'
        };
      case 'warning':
        return {
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          label: 'Warning',
          icon: 'AlertTriangle'
        };
      case 'offline':
        return {
          color: 'text-error',
          bgColor: 'bg-error/10',
          label: 'Offline',
          icon: 'XCircle'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bgColor: 'bg-muted',
          label: 'Unknown',
          icon: 'HelpCircle'
        };
    }
  };

  const onlineCount = equipment?.filter(e => e?.status === 'online')?.length;
  const warningCount = equipment?.filter(e => e?.status === 'warning')?.length;
  const offlineCount = equipment?.filter(e => e?.status === 'offline')?.length;

  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4 md:mb-6">
        <div className="flex items-center gap-2">
          <Icon name="Monitor" size={24} className="text-primary" />
          <h2 className="text-lg md:text-xl font-semibold text-foreground">Equipment Status</h2>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 md:gap-4 mb-4 md:mb-6">
        <div className="bg-success/10 rounded-lg p-3 md:p-4 text-center">
          <p className="text-xl md:text-2xl font-bold text-success data-text">{onlineCount}</p>
          <p className="text-xs text-muted-foreground mt-1">Online</p>
        </div>
        <div className="bg-warning/10 rounded-lg p-3 md:p-4 text-center">
          <p className="text-xl md:text-2xl font-bold text-warning data-text">{warningCount}</p>
          <p className="text-xs text-muted-foreground mt-1">Warning</p>
        </div>
        <div className="bg-error/10 rounded-lg p-3 md:p-4 text-center">
          <p className="text-xl md:text-2xl font-bold text-error data-text">{offlineCount}</p>
          <p className="text-xs text-muted-foreground mt-1">Offline</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto space-y-3">
        {equipment?.map((item) => {
          const config = getStatusConfig(item?.status);
          return (
            <div
              key={item?.id}
              className="bg-muted rounded-lg p-4 hover:bg-muted/80 transition-colors duration-200"
            >
              <div className="flex items-start gap-3">
                <div className={`${config?.bgColor} p-2 rounded-lg`}>
                  <Icon name={config?.icon} size={20} className={config?.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h3 className="text-sm font-semibold text-foreground">{item?.name}</h3>
                      <p className="text-xs text-muted-foreground">{item?.room} • {item?.deviceId}</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-semibold ${config?.color} ${config?.bgColor} rounded-full`}>
                      {config?.label}
                    </span>
                  </div>
                  
                  {item?.issue && (
                    <div className="bg-card rounded-md p-2 mb-2">
                      <p className="text-xs text-foreground">{item?.issue}</p>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <p className="text-muted-foreground">Last Calibration</p>
                      <p className="text-foreground font-medium data-text">{item?.lastCalibration}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Battery</p>
                      <p className="text-foreground font-medium data-text">{item?.battery}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                    <Icon name="Clock" size={12} />
                    <span>Updated {item?.lastUpdate}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EquipmentStatus;