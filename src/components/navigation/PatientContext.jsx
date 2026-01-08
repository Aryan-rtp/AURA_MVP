import React, { useState, useRef, useEffect } from 'react';
import Icon from '../AppIcon';
import { useNavigation } from './TabNavigation';

const PatientContext = ({ patient }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { setSelectedPatient } = useNavigation();

  const recentPatients = [
    {
      id: 'P-2026-001',
      name: 'Krishna',
      mrn: 'MRN-458923',
      room: 'ICU-204',
      initials: 'SJ',
      status: 'stable'
    },
    {
      id: 'P-2026-002',
      name: 'Aryan',
      mrn: 'MRN-458924',
      room: 'ICU-205',
      initials: 'MC',
      status: 'monitoring'
    },
    {
      id: 'P-2026-003',
      name: 'Aniha',
      mrn: 'MRN-458925',
      room: 'ICU-206',
      initials: 'ER',
      status: 'critical'
    },
    {
      id: 'P-2026-004',
      name: 'Niyati',
      mrn: 'MRN-458926',
      room: 'ICU-207',
      initials: 'DT',
      status: 'stable'
    }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event?.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handlePatientSelect = (selectedPatient) => {
    setSelectedPatient(selectedPatient);
    setIsOpen(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'stable':
        return 'text-success';
      case 'monitoring':
        return 'text-warning';
      case 'critical':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="patient-context focus-ring"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <div className="patient-initials">
          {patient?.initials}
        </div>
        <div className="patient-info">
          <div className="patient-name">{patient?.name}</div>
          <div className="patient-details">
            {patient?.mrn} • {patient?.room}
          </div>
        </div>
        <Icon 
          name={isOpen ? 'ChevronUp' : 'ChevronDown'} 
          size={16} 
          className="text-muted-foreground transition-transform duration-200"
        />
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-80 bg-popover border border-border rounded-lg shadow-clinical-lg z-[200] overflow-hidden">
          <div className="p-4 border-b border-border">
            <h3 className="text-sm font-semibold text-foreground">Recent Patients</h3>
            <p className="text-xs text-muted-foreground mt-1">Select a patient to view details</p>
          </div>
          
          <div className="max-h-96 overflow-y-auto">
            {recentPatients?.map((p) => (
              <button
                key={p?.id}
                className={`w-full flex items-center gap-3 p-4 transition-colors duration-200 hover:bg-muted ${
                  p?.id === patient?.id ? 'bg-muted' : ''
                }`}
                onClick={() => handlePatientSelect(p)}
              >
                <div className="patient-initials text-xs">
                  {p?.initials}
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground">{p?.name}</span>
                    <span className={`text-xs font-medium ${getStatusColor(p?.status)}`}>
                      {p?.status}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground data-text">
                    {p?.mrn} • {p?.room}
                  </div>
                </div>
                {p?.id === patient?.id && (
                  <Icon name="Check" size={16} className="text-primary" />
                )}
              </button>
            ))}
          </div>

          <div className="p-4 border-t border-border">
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 rounded-md transition-colors duration-200">
              <Icon name="Search" size={16} />
              Search All Patients
            </button>
          </div>
        </div>
      )}
      <div className="md:hidden">
        <button
          className="patient-context focus-ring"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-haspopup="true"
        >
          <div className="patient-initials text-xs">
            {patient?.initials}
          </div>
        </button>
      </div>
    </div>
  );
};

export default PatientContext;