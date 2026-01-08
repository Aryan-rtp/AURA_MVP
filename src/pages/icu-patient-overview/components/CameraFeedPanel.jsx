import React from 'react';
import Icon from '../../../components/AppIcon';

const CameraFeedPanel = ({ cameraData }) => {
  const getConnectionStatusConfig = (status) => {
    switch (status) {
      case 'connected':
        return {
          color: 'text-success',
          bgColor: 'bg-success/10',
          icon: 'CheckCircle',
          label: 'Connected'
        };
      case 'connecting':
        return {
          color: 'text-warning',
          bgColor: 'bg-warning/10',
          icon: 'Loader',
          label: 'Connecting...'
        };
      case 'disconnected':
        return {
          color: 'text-error',
          bgColor: 'bg-error/10',
          icon: 'XCircle',
          label: 'Disconnected'
        };
      default:
        return {
          color: 'text-muted-foreground',
          bgColor: 'bg-muted',
          icon: 'AlertCircle',
          label: 'Unknown'
        };
    }
  };

  const statusConfig = getConnectionStatusConfig(cameraData?.connectionStatus);

  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6 shadow-clinical">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon name="Video" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-sm md:text-base font-semibold text-foreground">
              rPPG Camera Feed
            </h3>
            <p className="text-xs text-muted-foreground">
              Real-time monitoring
            </p>
          </div>
        </div>

        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-md ${statusConfig?.bgColor}`}>
          <Icon name={statusConfig?.icon} size={16} className={statusConfig?.color} />
          <span className={`text-xs font-medium ${statusConfig?.color}`}>
            {statusConfig?.label}
          </span>
        </div>
      </div>
      <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
        {cameraData?.connectionStatus === 'connected' ? (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 md:w-20 md:h-20 mx-auto bg-success/20 rounded-full flex items-center justify-center">
                <Icon name="Video" size={32} className="text-success" />
              </div>
              <div>
                <p className="text-sm md:text-base font-medium text-foreground">
                  Camera Feed Active
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Resolution: {cameraData?.resolution} • FPS: {cameraData?.fps}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 md:w-20 md:h-20 mx-auto bg-error/20 rounded-full flex items-center justify-center">
                <Icon name="VideoOff" size={32} className="text-error" />
              </div>
              <div>
                <p className="text-sm md:text-base font-medium text-foreground">
                  Camera Feed Unavailable
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Attempting to reconnect...
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <div className="text-center">
          <p className="text-xs text-muted-foreground mb-1">Quality</p>
          <p className="text-sm md:text-base font-semibold text-foreground data-text">
            {cameraData?.quality}%
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-muted-foreground mb-1">Latency</p>
          <p className="text-sm md:text-base font-semibold text-foreground data-text">
            {cameraData?.latency}ms
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-muted-foreground mb-1">Device</p>
          <p className="text-sm md:text-base font-semibold text-foreground">
            {cameraData?.deviceId}
          </p>
        </div>
        <div className="text-center">
          <p className="text-xs text-muted-foreground mb-1">Uptime</p>
          <p className="text-sm md:text-base font-semibold text-foreground data-text">
            {cameraData?.uptime}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CameraFeedPanel;