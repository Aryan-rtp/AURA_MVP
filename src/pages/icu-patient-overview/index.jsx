import React, { useState, useEffect } from 'react';
import { NavigationProvider } from '../../components/navigation/TabNavigation';
import TabNavigation from '../../components/navigation/TabNavigation';
import PatientListCard from './components/PatientListCard';
import VitalSignCard from './components/VitalSignCard';
import CameraFeedPanel from './components/CameraFeedPanel';
import AlertFeedCard from './components/AlertFeedCard';
import FilterControls from './components/FilterControls';
import Icon from '../../components/AppIcon';

const ICUPatientOverview = () => {
  const [selectedPatientId, setSelectedPatientId] = useState('P-2026-001');
  const [selectedRoom, setSelectedRoom] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isAutoRefresh, setIsAutoRefresh] = useState(true);

  const mockPatients = [
    {
      id: 'P-2026-001',
      name: 'Krishna',
      mrn: 'MRN-458923',
      age: 67,
      gender: 'Female',
      room: 'ICU-204',
      status: 'critical',
      hasAlerts: true,
      admissionDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
    },
    {
      id: 'P-2026-002',
      name: 'Aryan',
      mrn: 'MRN-458924',
      age: 54,
      gender: 'Male',
      room: 'ICU-205',
      status: 'monitoring',
      hasAlerts: false,
      admissionDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
    },
    {
      id: 'P-2026-003',
      name: 'Aniha',
      mrn: 'MRN-458925',
      age: 42,
      gender: 'Female',
      room: 'ICU-206',
      status: 'stable',
      hasAlerts: false,
      admissionDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    },
    {
      id: 'P-2026-004',
      name: 'Niyati',
      mrn: 'MRN-458926',
      age: 71,
      gender: 'Male',
      room: 'ICU-207',
      status: 'monitoring',
      hasAlerts: true,
      admissionDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
    },
    {
      id: 'P-2026-005',
      name: 'Bhavesh',
      mrn: 'MRN-458927',
      age: 58,
      gender: 'Female',
      room: 'ICU-208',
      status: 'stable',
      hasAlerts: false,
      admissionDate: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000)
    },
    {
      id: 'P-2026-006',
      name: 'Yash',
      mrn: 'MRN-458928',
      age: 63,
      gender: 'Male',
      room: 'ICU-209',
      status: 'critical',
      hasAlerts: true,
      admissionDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
    }
  ];

  const mockVitalSigns = {
    'P-2026-001': [
      {
        id: 'hr',
        label: 'Heart Rate',
        value: '142',
        unit: 'bpm',
        range: '60-100 bpm',
        status: 'critical',
        trend: 'up',
        icon: 'Heart',
        iconColor: 'text-error',
        iconBg: 'bg-error/10',
        lastUpdated: new Date()
      },
      {
        id: 'bp',
        label: 'Blood Pressure',
        value: '165/95',
        unit: 'mmHg',
        range: '120/80 mmHg',
        status: 'warning',
        trend: 'up',
        icon: 'Activity',
        iconColor: 'text-warning',
        iconBg: 'bg-warning/10',
        lastUpdated: new Date()
      },
      {
        id: 'spo2',
        label: 'SpO₂',
        value: '89',
        unit: '%',
        range: '95-100%',
        status: 'critical',
        trend: 'down',
        icon: 'Wind',
        iconColor: 'text-error',
        iconBg: 'bg-error/10',
        lastUpdated: new Date()
      },
      {
        id: 'temp',
        label: 'Temperature',
        value: '38.9',
        unit: '°C',
        range: '36.5-37.5°C',
        status: 'warning',
        trend: 'up',
        icon: 'Thermometer',
        iconColor: 'text-warning',
        iconBg: 'bg-warning/10',
        lastUpdated: new Date()
      }
    ],
    'P-2026-002': [
      {
        id: 'hr',
        label: 'Heart Rate',
        value: '78',
        unit: 'bpm',
        range: '60-100 bpm',
        status: 'normal',
        trend: 'stable',
        icon: 'Heart',
        iconColor: 'text-success',
        iconBg: 'bg-success/10',
        lastUpdated: new Date()
      },
      {
        id: 'bp',
        label: 'Blood Pressure',
        value: '128/82',
        unit: 'mmHg',
        range: '120/80 mmHg',
        status: 'normal',
        trend: 'stable',
        icon: 'Activity',
        iconColor: 'text-success',
        iconBg: 'bg-success/10',
        lastUpdated: new Date()
      },
      {
        id: 'spo2',
        label: 'SpO₂',
        value: '97',
        unit: '%',
        range: '95-100%',
        status: 'normal',
        trend: 'stable',
        icon: 'Wind',
        iconColor: 'text-success',
        iconBg: 'bg-success/10',
        lastUpdated: new Date()
      },
      {
        id: 'temp',
        label: 'Temperature',
        value: '37.1',
        unit: '°C',
        range: '36.5-37.5°C',
        status: 'normal',
        trend: 'stable',
        icon: 'Thermometer',
        iconColor: 'text-success',
        iconBg: 'bg-success/10',
        lastUpdated: new Date()
      }
    ],
    'P-2026-003': [
      {
        id: 'hr',
        label: 'Heart Rate',
        value: '72',
        unit: 'bpm',
        range: '60-100 bpm',
        status: 'normal',
        trend: 'stable',
        icon: 'Heart',
        iconColor: 'text-success',
        iconBg: 'bg-success/10',
        lastUpdated: new Date()
      },
      {
        id: 'bp',
        label: 'Blood Pressure',
        value: '118/76',
        unit: 'mmHg',
        range: '120/80 mmHg',
        status: 'normal',
        trend: 'stable',
        icon: 'Activity',
        iconColor: 'text-success',
        iconBg: 'bg-success/10',
        lastUpdated: new Date()
      },
      {
        id: 'spo2',
        label: 'SpO₂',
        value: '98',
        unit: '%',
        range: '95-100%',
        status: 'normal',
        trend: 'stable',
        icon: 'Wind',
        iconColor: 'text-success',
        iconBg: 'bg-success/10',
        lastUpdated: new Date()
      },
      {
        id: 'temp',
        label: 'Temperature',
        value: '36.8',
        unit: '°C',
        range: '36.5-37.5°C',
        status: 'normal',
        trend: 'stable',
        icon: 'Thermometer',
        iconColor: 'text-success',
        iconBg: 'bg-success/10',
        lastUpdated: new Date()
      }
    ],
    'P-2026-004': [
      {
        id: 'hr',
        label: 'Heart Rate',
        value: '105',
        unit: 'bpm',
        range: '60-100 bpm',
        status: 'warning',
        trend: 'up',
        icon: 'Heart',
        iconColor: 'text-warning',
        iconBg: 'bg-warning/10',
        lastUpdated: new Date()
      },
      {
        id: 'bp',
        label: 'Blood Pressure',
        value: '145/88',
        unit: 'mmHg',
        range: '120/80 mmHg',
        status: 'warning',
        trend: 'up',
        icon: 'Activity',
        iconColor: 'text-warning',
        iconBg: 'bg-warning/10',
        lastUpdated: new Date()
      },
      {
        id: 'spo2',
        label: 'SpO₂',
        value: '93',
        unit: '%',
        range: '95-100%',
        status: 'warning',
        trend: 'down',
        icon: 'Wind',
        iconColor: 'text-warning',
        iconBg: 'bg-warning/10',
        lastUpdated: new Date()
      },
      {
        id: 'temp',
        label: 'Temperature',
        value: '37.8',
        unit: '°C',
        range: '36.5-37.5°C',
        status: 'warning',
        trend: 'up',
        icon: 'Thermometer',
        iconColor: 'text-warning',
        iconBg: 'bg-warning/10',
        lastUpdated: new Date()
      }
    ],
    'P-2026-005': [
      {
        id: 'hr',
        label: 'Heart Rate',
        value: '68',
        unit: 'bpm',
        range: '60-100 bpm',
        status: 'normal',
        trend: 'stable',
        icon: 'Heart',
        iconColor: 'text-success',
        iconBg: 'bg-success/10',
        lastUpdated: new Date()
      },
      {
        id: 'bp',
        label: 'Blood Pressure',
        value: '122/78',
        unit: 'mmHg',
        range: '120/80 mmHg',
        status: 'normal',
        trend: 'stable',
        icon: 'Activity',
        iconColor: 'text-success',
        iconBg: 'bg-success/10',
        lastUpdated: new Date()
      },
      {
        id: 'spo2',
        label: 'SpO₂',
        value: '99',
        unit: '%',
        range: '95-100%',
        status: 'normal',
        trend: 'stable',
        icon: 'Wind',
        iconColor: 'text-success',
        iconBg: 'bg-success/10',
        lastUpdated: new Date()
      },
      {
        id: 'temp',
        label: 'Temperature',
        value: '36.9',
        unit: '°C',
        range: '36.5-37.5°C',
        status: 'normal',
        trend: 'stable',
        icon: 'Thermometer',
        iconColor: 'text-success',
        iconBg: 'bg-success/10',
        lastUpdated: new Date()
      }
    ],
    'P-2026-006': [
      {
        id: 'hr',
        label: 'Heart Rate',
        value: '156',
        unit: 'bpm',
        range: '60-100 bpm',
        status: 'critical',
        trend: 'up',
        icon: 'Heart',
        iconColor: 'text-error',
        iconBg: 'bg-error/10',
        lastUpdated: new Date()
      },
      {
        id: 'bp',
        label: 'Blood Pressure',
        value: '178/102',
        unit: 'mmHg',
        range: '120/80 mmHg',
        status: 'critical',
        trend: 'up',
        icon: 'Activity',
        iconColor: 'text-error',
        iconBg: 'bg-error/10',
        lastUpdated: new Date()
      },
      {
        id: 'spo2',
        label: 'SpO₂',
        value: '86',
        unit: '%',
        range: '95-100%',
        status: 'critical',
        trend: 'down',
        icon: 'Wind',
        iconColor: 'text-error',
        iconBg: 'bg-error/10',
        lastUpdated: new Date()
      },
      {
        id: 'temp',
        label: 'Temperature',
        value: '39.4',
        unit: '°C',
        range: '36.5-37.5°C',
        status: 'critical',
        trend: 'up',
        icon: 'Thermometer',
        iconColor: 'text-error',
        iconBg: 'bg-error/10',
        lastUpdated: new Date()
      }
    ]
  };

  const mockCameraData = {
    'P-2026-001': {
      connectionStatus: 'connected',
      resolution: '1920x1080',
      fps: 30,
      quality: 98,
      latency: 45,
      deviceId: 'CAM-204-A',
      uptime: '2h 15m'
    },
    'P-2026-002': {
      connectionStatus: 'connected',
      resolution: '1920x1080',
      fps: 30,
      quality: 95,
      latency: 52,
      deviceId: 'CAM-205-A',
      uptime: '5h 42m'
    },
    'P-2026-003': {
      connectionStatus: 'disconnected',
      resolution: 'N/A',
      fps: 0,
      quality: 0,
      latency: 0,
      deviceId: 'CAM-206-A',
      uptime: '0m'
    },
    'P-2026-004': {
      connectionStatus: 'connected',
      resolution: '1920x1080',
      fps: 30,
      quality: 92,
      latency: 58,
      deviceId: 'CAM-207-A',
      uptime: '1h 28m'
    },
    'P-2026-005': {
      connectionStatus: 'connected',
      resolution: '1920x1080',
      fps: 30,
      quality: 97,
      latency: 48,
      deviceId: 'CAM-208-A',
      uptime: '10h 15m'
    },
    'P-2026-006': {
      connectionStatus: 'connecting',
      resolution: '1920x1080',
      fps: 15,
      quality: 45,
      latency: 125,
      deviceId: 'CAM-209-A',
      uptime: '0h 3m'
    }
  };

  const mockAlerts = [
    {
      id: 'alert-001',
      severity: 'critical',
      title: 'Critical SpO₂ Level',
      message: 'Oxygen saturation dropped below 90%. Immediate attention required.',
      patientName: 'Sarah Johnson',
      room: 'ICU-204',
      value: '89%',
      timestamp: new Date(Date.now() - 2 * 60 * 1000)
    },
    {
      id: 'alert-002',
      severity: 'critical',
      title: 'Tachycardia Detected',
      message: 'Heart rate exceeds safe threshold. Monitor closely.',
      patientName: 'Sarah Johnson',
      room: 'ICU-204',
      value: '142 bpm',
      timestamp: new Date(Date.now() - 5 * 60 * 1000)
    },
    {
      id: 'alert-003',
      severity: 'warning',
      title: 'Elevated Temperature',
      message: 'Patient temperature above normal range.',
      patientName: 'David Thompson',
      room: 'ICU-207',
      value: '37.8°C',
      timestamp: new Date(Date.now() - 8 * 60 * 1000)
    },
    {
      id: 'alert-004',
      severity: 'critical',
      title: 'Severe Hypoxemia',
      message: 'Critical oxygen saturation level detected.',
      patientName: 'Robert Williams',
      room: 'ICU-209',
      value: '86%',
      timestamp: new Date(Date.now() - 12 * 60 * 1000)
    },
    {
      id: 'alert-005',
      severity: 'info',
      title: 'Medication Due',
      message: 'Scheduled medication administration in 15 minutes.',
      patientName: 'Emily Rodriguez',
      room: 'ICU-206',
      timestamp: new Date(Date.now() - 15 * 60 * 1000)
    },
    {
      id: 'alert-006',
      severity: 'warning',
      title: 'Blood Pressure Elevated',
      message: 'Blood pressure reading above normal range.',
      patientName: 'David Thompson',
      room: 'ICU-207',
      value: '145/88 mmHg',
      timestamp: new Date(Date.now() - 20 * 60 * 1000)
    }
  ];

  useEffect(() => {
    if (isAutoRefresh) {
      const interval = setInterval(() => {
        setLastUpdate(new Date());
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [isAutoRefresh]);

  const filteredPatients = mockPatients?.filter(patient => {
      if (selectedRoom !== 'all' && patient?.room !== selectedRoom) return false;
      if (selectedStatus !== 'all' && patient?.status !== selectedStatus) return false;
      return true;
    })?.sort((a, b) => {
      const statusOrder = { critical: 0, monitoring: 1, stable: 2 };
      return statusOrder?.[a?.status] - statusOrder?.[b?.status];
    });

  const selectedPatient = mockPatients?.find(p => p?.id === selectedPatientId);
  const currentVitalSigns = mockVitalSigns?.[selectedPatientId] || [];
  const currentCameraData = mockCameraData?.[selectedPatientId] || {};

  return (
    <NavigationProvider>
      <div className="min-h-screen bg-background">
        <TabNavigation />
        
        <main className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 pb-20 md:pb-8">
          <div className="mb-6 md:mb-8">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
              ICU Patient Overview
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              Real-time monitoring and vital signs tracking for intensive care patients
            </p>
          </div>

          <div className="mb-6">
            <FilterControls
              selectedRoom={selectedRoom}
              onRoomChange={setSelectedRoom}
              selectedStatus={selectedStatus}
              onStatusChange={setSelectedStatus}
              lastUpdate={lastUpdate}
              isAutoRefresh={isAutoRefresh}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
            <div className="lg:col-span-3 space-y-4">
              <div className="bg-card rounded-lg border border-border p-4 shadow-clinical">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-base md:text-lg font-semibold text-foreground">
                    Patient List
                  </h2>
                  <div className="flex items-center gap-2 px-2 py-1 bg-primary/10 rounded-md">
                    <Icon name="Users" size={16} className="text-primary" />
                    <span className="text-sm font-semibold text-primary data-text">
                      {filteredPatients?.length}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                  {filteredPatients?.map(patient => (
                    <PatientListCard
                      key={patient?.id}
                      patient={patient}
                      isSelected={patient?.id === selectedPatientId}
                      onClick={() => setSelectedPatientId(patient?.id)}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-9 space-y-6">
              {selectedPatient && (
                <div className="bg-card rounded-lg border border-border p-4 md:p-6 shadow-clinical">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                    <div>
                      <h2 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                        {selectedPatient?.name}
                      </h2>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                        <span className="data-text">MRN: {selectedPatient?.mrn}</span>
                        <span>•</span>
                        <span>{selectedPatient?.age}y {selectedPatient?.gender}</span>
                        <span>•</span>
                        <span>Room {selectedPatient?.room}</span>
                      </div>
                    </div>
                    <div className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                      selectedPatient?.status === 'critical' ?'bg-error/10 text-error'
                        : selectedPatient?.status === 'monitoring' ?'bg-warning/10 text-warning' :'bg-success/10 text-success'
                    }`}>
                      {selectedPatient?.status?.charAt(0)?.toUpperCase() + selectedPatient?.status?.slice(1)}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {currentVitalSigns?.map(vital => (
                      <VitalSignCard key={vital?.id} vital={vital} />
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <CameraFeedPanel cameraData={currentCameraData} />
                </div>

                <div className="lg:col-span-1">
                  <div className="bg-card rounded-lg border border-border p-4 md:p-6 shadow-clinical">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-base md:text-lg font-semibold text-foreground">
                        Recent Alerts
                      </h3>
                      <div className="flex items-center gap-2 px-2 py-1 bg-error/10 rounded-md">
                        <Icon name="Bell" size={16} className="text-error" />
                        <span className="text-sm font-semibold text-error data-text">
                          {mockAlerts?.filter(a => a?.severity === 'critical')?.length}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                      {mockAlerts?.map(alert => (
                        <AlertFeedCard key={alert?.id} alert={alert} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </NavigationProvider>
  );
};

export default ICUPatientOverview;