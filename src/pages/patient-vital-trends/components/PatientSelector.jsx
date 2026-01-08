import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const PatientSelector = ({ selectedPatient, onPatientChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const patients = [
    {
      id: 'P-2026-001',
      name: 'rahul',
      mrn: 'MRN-458923',
      room: 'ICU-204',
      age: 67,
      gender: 'Female',
      status: 'stable',
      initials: 'SJ'
    },
    {
      id: 'P-2026-002',
      name: 'Aman',
      mrn: 'MRN-458924',
      room: 'ICU-205',
      age: 54,
      gender: 'Male',
      status: 'monitoring',
      initials: 'MC'
    },
    {
      id: 'P-2026-003',
      name: 'Aniha',
      mrn: 'MRN-458925',
      room: 'ICU-206',
      age: 72,
      gender: 'Female',
      status: 'critical',
      initials: 'ER'
    },
    {
      id: 'P-2026-004',
      name: 'Aman',
      mrn: 'MRN-458926',
      room: 'ICU-207',
      age: 45,
      gender: 'Male',
      status: 'stable',
      initials: 'DT'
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

  const handlePatientSelect = (patient) => {
    onPatientChange(patient);
    setIsOpen(false);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'stable':
        return 'bg-success/10 text-success';
      case 'monitoring':
        return 'bg-warning/10 text-warning';
      case 'critical':
        return 'bg-error/10 text-error';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const currentPatient = patients?.find(p => p?.id === selectedPatient) || patients?.[0];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="flex items-center gap-3 px-4 py-3 bg-card border border-border rounded-lg hover:bg-muted transition-colors duration-200 focus-ring w-full md:w-auto"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <div className="flex items-center justify-center w-10 h-10 text-sm font-semibold text-primary-foreground bg-primary rounded-full">
          {currentPatient?.initials}
        </div>
        <div className="flex-1 text-left">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-foreground">{currentPatient?.name}</span>
            <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getStatusColor(currentPatient?.status)}`}>
              {currentPatient?.status}
            </span>
          </div>
          <div className="text-xs text-muted-foreground data-text">
            {currentPatient?.mrn} • {currentPatient?.room} • {currentPatient?.age}y {currentPatient?.gender}
          </div>
        </div>
        <Icon 
          name={isOpen ? 'ChevronUp' : 'ChevronDown'} 
          size={20} 
          className="text-muted-foreground"
        />
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 w-full md:w-96 bg-popover border border-border rounded-lg shadow-clinical-lg z-[200] overflow-hidden">
          <div className="p-4 border-b border-border">
            <h3 className="text-sm font-semibold text-foreground">Select Patient</h3>
            <p className="text-xs text-muted-foreground mt-1">Choose patient to view vital trends</p>
          </div>
          
          <div className="max-h-80 overflow-y-auto">
            {patients?.map((patient) => (
              <button
                key={patient?.id}
                className={`w-full flex items-center gap-3 p-4 transition-colors duration-200 hover:bg-muted ${
                  patient?.id === currentPatient?.id ? 'bg-muted' : ''
                }`}
                onClick={() => handlePatientSelect(patient?.id)}
              >
                <div className="flex items-center justify-center w-10 h-10 text-sm font-semibold text-primary-foreground bg-primary rounded-full">
                  {patient?.initials}
                </div>
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground">{patient?.name}</span>
                    <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${getStatusColor(patient?.status)}`}>
                      {patient?.status}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground data-text">
                    {patient?.mrn} • {patient?.room} • {patient?.age}y {patient?.gender}
                  </div>
                </div>
                {patient?.id === currentPatient?.id && (
                  <Icon name="Check" size={16} className="text-primary" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientSelector;