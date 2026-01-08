import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const TimeRangePicker = ({ selectedRange, onRangeChange }) => {
  const [isCustomOpen, setIsCustomOpen] = useState(false);

  const timeRanges = [
    { id: '4h', label: 'Last 4 Hours', hours: 4 },
    { id: '12h', label: 'Last 12 Hours', hours: 12 },
    { id: '24h', label: 'Last 24 Hours', hours: 24 },
    { id: '3d', label: 'Last 3 Days', hours: 72 },
    { id: '7d', label: 'Last 7 Days', hours: 168 },
    { id: 'custom', label: 'Custom Range', hours: null }
  ];

  const handleRangeSelect = (rangeId) => {
    onRangeChange(rangeId);
    if (rangeId === 'custom') {
      setIsCustomOpen(true);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Icon name="Clock" size={16} />
        <span className="hidden md:inline">Time Range:</span>
      </div>
      <div className="flex flex-wrap gap-2">
        {timeRanges?.map((range) => (
          <button
            key={range?.id}
            className={`px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm font-medium rounded-md transition-all duration-200 focus-ring ${
              selectedRange === range?.id
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'bg-card text-foreground border border-border hover:bg-muted'
            }`}
            onClick={() => handleRangeSelect(range?.id)}
          >
            {range?.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TimeRangePicker;