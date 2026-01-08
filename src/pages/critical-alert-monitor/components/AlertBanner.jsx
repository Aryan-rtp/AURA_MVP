import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AlertBanner = ({ criticalAlerts, onDismiss }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlashing, setIsFlashing] = useState(true);

  useEffect(() => {
    if (criticalAlerts?.length === 0) return;

    const rotateInterval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % criticalAlerts?.length);
    }, 5000);

    const flashInterval = setInterval(() => {
      setIsFlashing((prev) => !prev);
    }, 1000);

    return () => {
      clearInterval(rotateInterval);
      clearInterval(flashInterval);
    };
  }, [criticalAlerts?.length]);

  if (criticalAlerts?.length === 0) {
    return (
      <div className="bg-success/10 border-2 border-success rounded-lg p-4 md:p-6 mb-4 md:mb-6">
        <div className="flex items-center justify-center gap-3">
          <Icon name="CheckCircle" size={24} className="text-success" />
          <p className="text-sm md:text-base font-semibold text-success">
            No Critical Alerts - All Patients Stable
          </p>
        </div>
      </div>
    );
  }

  const currentAlert = criticalAlerts?.[currentIndex];
  const elapsedMinutes = Math.floor((Date.now() - new Date(currentAlert.timestamp)?.getTime()) / 60000);

  return (
    <div className={`bg-error/10 border-2 border-error rounded-lg p-4 md:p-6 mb-4 md:mb-6 transition-all duration-300 ${isFlashing ? 'shadow-clinical-lg' : 'shadow-clinical'}`}>
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          <div className={`bg-error/20 p-2 md:p-3 rounded-lg ${isFlashing ? 'animate-pulse' : ''}`}>
            <Icon name="AlertTriangle" size={24} className="text-error" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-1 text-xs font-bold text-white bg-error rounded-full">
                CRITICAL
              </span>
              <span className="text-xs text-muted-foreground">
                {criticalAlerts?.length} Active Alert{criticalAlerts?.length !== 1 ? 's' : ''}
              </span>
            </div>
            <h3 className="text-base md:text-lg font-bold text-error mb-1">
              {currentAlert?.patientName} - {currentAlert?.room}
            </h3>
            <p className="text-sm text-foreground mb-2">{currentAlert?.alertType}</p>
            <div className="flex flex-wrap items-center gap-2 md:gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Icon name="Clock" size={14} />
                <span>{elapsedMinutes < 1 ? 'Just now' : `${elapsedMinutes} min ago`}</span>
              </div>
              <div className="flex items-center gap-1">
                <Icon name="User" size={14} />
                <span>{currentAlert?.assignedNurse}</span>
              </div>
              <div className="flex items-center gap-1">
                <Icon name="FileText" size={14} />
                <span className="data-text">{currentAlert?.mrn}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          {criticalAlerts?.length > 1 && (
            <div className="flex items-center gap-2 px-3 py-2 bg-card rounded-lg">
              <Button
                variant="ghost"
                size="icon"
                iconName="ChevronLeft"
                onClick={() => setCurrentIndex((prev) => (prev - 1 + criticalAlerts?.length) % criticalAlerts?.length)}
              />
              <span className="text-xs font-medium data-text">
                {currentIndex + 1} / {criticalAlerts?.length}
              </span>
              <Button
                variant="ghost"
                size="icon"
                iconName="ChevronRight"
                onClick={() => setCurrentIndex((prev) => (prev + 1) % criticalAlerts?.length)}
              />
            </div>
          )}
          <Button
            variant="destructive"
            size="sm"
            iconName="Phone"
            iconPosition="left"
            className="flex-1 md:flex-none"
          >
            Emergency Call
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AlertBanner;