import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const DataTable = ({ data, activeVitals }) => {
  const [sortConfig, setSortConfig] = useState({ key: 'time', direction: 'desc' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const vitalConfig = {
    heartRate: { label: 'Heart Rate', unit: 'bpm', normalRange: { min: 60, max: 100 } },
    bloodPressure: { label: 'Blood Pressure', unit: 'mmHg', normalRange: { min: 90, max: 140 } },
    spo2: { label: 'SpO₂', unit: '%', normalRange: { min: 95, max: 100 } },
    temperature: { label: 'Temperature', unit: '°F', normalRange: { min: 97.0, max: 99.5 } }
  };

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction: sortConfig?.key === key && sortConfig?.direction === 'asc' ? 'desc' : 'asc'
    });
  };

  const sortedData = [...data]?.sort((a, b) => {
    if (sortConfig?.key === 'time') {
      return sortConfig?.direction === 'asc' 
        ? new Date(a.timestamp) - new Date(b.timestamp)
        : new Date(b.timestamp) - new Date(a.timestamp);
    }
    const aVal = a?.[sortConfig?.key] || 0;
    const bVal = b?.[sortConfig?.key] || 0;
    return sortConfig?.direction === 'asc' ? aVal - bVal : bVal - aVal;
  });

  const totalPages = Math.ceil(sortedData?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = sortedData?.slice(startIndex, startIndex + itemsPerPage);

  const getStatusIndicator = (value, vitalKey) => {
    const config = vitalConfig?.[vitalKey];
    if (!config || value === null || value === undefined) return null;

    const isLow = value < config?.normalRange?.min;
    const isHigh = value > config?.normalRange?.max;

    if (isLow || isHigh) {
      return (
        <div className="flex items-center gap-1">
          <Icon 
            name={isLow ? 'TrendingDown' : 'TrendingUp'} 
            size={14} 
            className={isLow ? 'text-error' : 'text-warning'} 
          />
        </div>
      );
    }
    return <Icon name="Check" size={14} className="text-success" />;
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      <div className="p-4 md:p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">Hourly Vital Signs Data</h3>
            <p className="text-sm text-muted-foreground mt-1">Detailed readings with deviation indicators</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-md transition-colors duration-200">
            <Icon name="Download" size={16} />
            <span className="hidden md:inline">Export</span>
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th 
                className="px-4 py-3 text-left text-xs font-semibold text-foreground cursor-pointer hover:bg-muted transition-colors duration-200"
                onClick={() => handleSort('time')}
              >
                <div className="flex items-center gap-2">
                  Time
                  <Icon 
                    name={sortConfig?.key === 'time' && sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown'} 
                    size={14} 
                  />
                </div>
              </th>
              {activeVitals?.map((vitalKey) => (
                <th 
                  key={vitalKey}
                  className="px-4 py-3 text-left text-xs font-semibold text-foreground cursor-pointer hover:bg-muted transition-colors duration-200"
                  onClick={() => handleSort(vitalKey)}
                >
                  <div className="flex items-center gap-2">
                    {vitalConfig?.[vitalKey]?.label}
                    <Icon 
                      name={sortConfig?.key === vitalKey && sortConfig?.direction === 'asc' ? 'ChevronUp' : 'ChevronDown'} 
                      size={14} 
                    />
                  </div>
                </th>
              ))}
              <th className="px-4 py-3 text-left text-xs font-semibold text-foreground">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {paginatedData?.map((row, index) => (
              <tr key={index} className="hover:bg-muted/30 transition-colors duration-200">
                <td className="px-4 py-3 text-sm text-foreground data-text whitespace-nowrap">
                  {row?.time}
                </td>
                {activeVitals?.map((vitalKey) => (
                  <td key={vitalKey} className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium data-text text-foreground">
                        {row?.[vitalKey]} {vitalConfig?.[vitalKey]?.unit}
                      </span>
                      {getStatusIndicator(row?.[vitalKey], vitalKey)}
                    </div>
                  </td>
                ))}
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full ${
                    row?.calibrationStatus === 'calibrated' ?'bg-success/10 text-success' :'bg-warning/10 text-warning'
                  }`}>
                    <Icon 
                      name={row?.calibrationStatus === 'calibrated' ? 'CheckCircle' : 'AlertCircle'} 
                      size={12} 
                    />
                    {row?.calibrationStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 border-t border-border flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, sortedData?.length)} of {sortedData?.length} entries
        </div>
        <div className="flex items-center gap-2">
          <button
            className="p-2 rounded-md border border-border hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
          >
            <Icon name="ChevronLeft" size={16} />
          </button>
          <span className="text-sm font-medium text-foreground px-3">
            Page {currentPage} of {totalPages}
          </span>
          <button
            className="p-2 rounded-md border border-border hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
          >
            <Icon name="ChevronRight" size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataTable;