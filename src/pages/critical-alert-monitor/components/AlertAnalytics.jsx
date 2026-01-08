import React from 'react';
import Icon from '../../../components/AppIcon';

const AlertAnalytics = ({ analytics }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4 md:mb-6">
      <div className="bg-card rounded-lg border border-border p-4 md:p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="bg-error/10 p-2 rounded-lg">
            <Icon name="AlertTriangle" size={20} className="text-error" />
          </div>
          <span className="text-xs font-semibold text-error bg-error/10 px-2 py-1 rounded-full">
            {analytics?.criticalChange > 0 ? `+${analytics?.criticalChange}` : analytics?.criticalChange}
          </span>
        </div>
        <p className="text-2xl md:text-3xl font-bold text-foreground data-text mb-1">
          {analytics?.criticalCount}
        </p>
        <p className="text-xs text-muted-foreground">Critical Alerts</p>
      </div>
      <div className="bg-card rounded-lg border border-border p-4 md:p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="bg-warning/10 p-2 rounded-lg">
            <Icon name="AlertCircle" size={20} className="text-warning" />
          </div>
          <span className="text-xs font-semibold text-warning bg-warning/10 px-2 py-1 rounded-full">
            {analytics?.monitoringChange > 0 ? `+${analytics?.monitoringChange}` : analytics?.monitoringChange}
          </span>
        </div>
        <p className="text-2xl md:text-3xl font-bold text-foreground data-text mb-1">
          {analytics?.monitoringCount}
        </p>
        <p className="text-xs text-muted-foreground">Monitoring Alerts</p>
      </div>
      <div className="bg-card rounded-lg border border-border p-4 md:p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="bg-primary/10 p-2 rounded-lg">
            <Icon name="Clock" size={20} className="text-primary" />
          </div>
          <Icon name="TrendingDown" size={16} className="text-success" />
        </div>
        <p className="text-2xl md:text-3xl font-bold text-foreground data-text mb-1">
          {analytics?.avgResponseTime}
        </p>
        <p className="text-xs text-muted-foreground">Avg Response Time</p>
      </div>
      <div className="bg-card rounded-lg border border-border p-4 md:p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="bg-success/10 p-2 rounded-lg">
            <Icon name="CheckCircle" size={20} className="text-success" />
          </div>
          <span className="text-xs font-semibold text-success bg-success/10 px-2 py-1 rounded-full">
            {analytics?.resolvedPercentage}%
          </span>
        </div>
        <p className="text-2xl md:text-3xl font-bold text-foreground data-text mb-1">
          {analytics?.resolvedCount}
        </p>
        <p className="text-xs text-muted-foreground">Resolved Today</p>
      </div>
    </div>
  );
};

export default AlertAnalytics;