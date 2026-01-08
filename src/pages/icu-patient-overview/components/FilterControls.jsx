import React from 'react';
import Select from '../../../components/ui/Select';
import Icon from '../../../components/AppIcon';

const FilterControls = ({ 
  selectedRoom, 
  onRoomChange, 
  selectedStatus, 
  onStatusChange,
  lastUpdate,
  isAutoRefresh 
}) => {
  const roomOptions = [
    { value: 'all', label: 'All Rooms' },
    { value: 'ICU-204', label: 'ICU-204' },
    { value: 'ICU-205', label: 'ICU-205' },
    { value: 'ICU-206', label: 'ICU-206' },
    { value: 'ICU-207', label: 'ICU-207' },
    { value: 'ICU-208', label: 'ICU-208' },
    { value: 'ICU-209', label: 'ICU-209' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'critical', label: 'Critical' },
    { value: 'monitoring', label: 'Monitoring' },
    { value: 'stable', label: 'Stable' }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-4 md:p-6 shadow-clinical">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 flex-1">
          <Select
            label="Filter by Room"
            options={roomOptions}
            value={selectedRoom}
            onChange={onRoomChange}
            placeholder="Select room"
          />

          <Select
            label="Filter by Status"
            options={statusOptions}
            value={selectedStatus}
            onChange={onStatusChange}
            placeholder="Select status"
          />
        </div>

        <div className="flex items-center gap-3 lg:gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-border lg:pl-6">
          <div className={`flex items-center gap-2 px-3 py-2 rounded-md ${
            isAutoRefresh ? 'bg-success/10' : 'bg-muted'
          }`}>
            <div className={`w-2 h-2 rounded-full ${
              isAutoRefresh ? 'bg-success animate-pulse' : 'bg-muted-foreground'
            }`} />
            <span className="text-xs font-medium text-foreground">
              {isAutoRefresh ? 'Auto-refresh' : 'Paused'}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Icon name="Clock" size={14} />
            <span>
              Updated: {new Date(lastUpdate)?.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
              })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterControls;