import React, { useState, useEffect } from 'react';
import TabNavigation, { NavigationProvider } from '../../components/navigation/TabNavigation';
import AlertBanner from './components/AlertBanner';
import AlertAnalytics from './components/AlertAnalytics';
import AlertCard from './components/AlertCard';
import AlertFeed from './components/AlertFeed';
import EquipmentStatus from './components/EquipmentStatus';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const CriticalAlertMonitor = () => {
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [alerts, setAlerts] = useState([
    {
      id: 'ALT-001',
      patientName: 'Aman',
      mrn: 'MRN-458923',
      room: 'ICU-204',
      severity: 'critical',
      alertType: 'Cardiac Arrest Risk',
      description: 'Heart rate dropped below 40 BPM with irregular rhythm detected. Immediate intervention required.',
      timestamp: new Date(Date.now() - 120000),
      assignedNurse: 'Nurse Williams',
      acknowledged: false,
      isNew: true,
      vitals: [
        { label: 'Heart Rate', value: '38 BPM', icon: 'Heart', status: 'critical' },
        { label: 'Blood Pressure', value: '85/55', icon: 'Activity', status: 'warning' },
        { label: 'SpO₂', value: '91%', icon: 'Wind', status: 'warning' },
        { label: 'Temperature', value: '98.2°F', icon: 'Thermometer', status: 'normal' }
      ]
    },
    {
      id: 'ALT-002',
      patientName: 'Animesh',
      mrn: 'MRN-458924',
      room: 'ICU-205',
      severity: 'critical',
      alertType: 'Respiratory Distress',
      description: 'Oxygen saturation critically low at 88%. Patient showing signs of respiratory failure.',
      timestamp: new Date(Date.now() - 300000),
      assignedNurse: 'Nurse Davis',
      acknowledged: false,
      isNew: true,
      vitals: [
        { label: 'Heart Rate', value: '112 BPM', icon: 'Heart', status: 'warning' },
        { label: 'Blood Pressure', value: '145/92', icon: 'Activity', status: 'warning' },
        { label: 'SpO₂', value: '88%', icon: 'Wind', status: 'critical' },
        { label: 'Temperature', value: '99.8°F', icon: 'Thermometer', status: 'warning' }
      ]
    },
    {
      id: 'ALT-003',
      patientName: 'Aniha',
      mrn: 'MRN-458925',
      room: 'ICU-206',
      severity: 'monitoring',
      alertType: 'Blood Pressure Elevation',
      description: 'Systolic pressure elevated above 160 mmHg. Monitoring for hypertensive crisis.',
      timestamp: new Date(Date.now() - 600000),
      assignedNurse: 'Nurse Martinez',
      acknowledged: true,
      isNew: false,
      vitals: [
        { label: 'Heart Rate', value: '88 BPM', icon: 'Heart', status: 'normal' },
        { label: 'Blood Pressure', value: '168/95', icon: 'Activity', status: 'warning' },
        { label: 'SpO₂', value: '96%', icon: 'Wind', status: 'normal' },
        { label: 'Temperature', value: '98.6°F', icon: 'Thermometer', status: 'normal' }
      ]
    },
    {
      id: 'ALT-004',
      patientName: 'Naman',
      mrn: 'MRN-458926',
      room: 'ICU-207',
      severity: 'monitoring',
      alertType: 'Temperature Spike',
      description: 'Body temperature elevated to 101.2°F. Monitoring for infection or sepsis.',
      timestamp: new Date(Date.now() - 900000),
      assignedNurse: 'Nurse Anderson',
      acknowledged: true,
      isNew: false,
      vitals: [
        { label: 'Heart Rate', value: '95 BPM', icon: 'Heart', status: 'normal' },
        { label: 'Blood Pressure', value: '128/82', icon: 'Activity', status: 'normal' },
        { label: 'SpO₂', value: '97%', icon: 'Wind', status: 'normal' },
        { label: 'Temperature', value: '101.2°F', icon: 'Thermometer', status: 'warning' }
      ]
    },
    {
      id: 'ALT-005',
      patientName: 'yash',
      mrn: 'MRN-458927',
      room: 'ICU-201',
      severity: 'stable',
      alertType: 'Routine Monitoring',
      description: 'All vital signs within normal parameters. Continue standard monitoring protocol.',
      timestamp: new Date(Date.now() - 1800000),
      assignedNurse: 'Nurse Johnson',
      acknowledged: true,
      isNew: false,
      vitals: [
        { label: 'Heart Rate', value: '72 BPM', icon: 'Heart', status: 'normal' },
        { label: 'Blood Pressure', value: '120/80', icon: 'Activity', status: 'normal' },
        { label: 'SpO₂', value: '98%', icon: 'Wind', status: 'normal' },
        { label: 'Temperature', value: '98.6°F', icon: 'Thermometer', status: 'normal' }
      ]
    },
    {
      id: 'ALT-006',
      patientName: 'Bhavesh',
      mrn: 'MRN-458928',
      room: 'ICU-202',
      severity: 'stable',
      alertType: 'Post-Surgery Recovery',
      description: 'Patient recovering well from surgery. Vital signs stable and improving.',
      timestamp: new Date(Date.now() - 3600000),
      assignedNurse: 'Nurse Brown',
      acknowledged: true,
      isNew: false,
      vitals: [
        { label: 'Heart Rate', value: '68 BPM', icon: 'Heart', status: 'normal' },
        { label: 'Blood Pressure', value: '118/76', icon: 'Activity', status: 'normal' },
        { label: 'SpO₂', value: '99%', icon: 'Wind', status: 'normal' },
        { label: 'Temperature', value: '98.4°F', icon: 'Thermometer', status: 'normal' }
      ]
    }
  ]);

  const [equipment, setEquipment] = useState([
    {
      id: 'EQ-001',
      name: 'Cardiac Monitor',
      deviceId: 'CM-2045',
      room: 'ICU-204',
      status: 'online',
      lastCalibration: '01/07/2026',
      battery: '95%',
      lastUpdate: '2 min ago',
      issue: null
    },
    {
      id: 'EQ-002',
      name: 'Ventilator',
      deviceId: 'VT-3021',
      room: 'ICU-205',
      status: 'warning',
      lastCalibration: '12/28/2025',
      battery: '45%',
      lastUpdate: '5 min ago',
      issue: 'Battery low - replace within 2 hours'
    },
    {
      id: 'EQ-003',
      name: 'Infusion Pump',
      deviceId: 'IP-1567',
      room: 'ICU-206',
      status: 'online',
      lastCalibration: '01/05/2026',
      battery: '88%',
      lastUpdate: '1 min ago',
      issue: null
    },
    {
      id: 'EQ-004',
      name: 'Pulse Oximeter',
      deviceId: 'PO-8934',
      room: 'ICU-207',
      status: 'offline',
      lastCalibration: '01/02/2026',
      battery: '0%',
      lastUpdate: '45 min ago',
      issue: 'Device offline - check power connection'
    },
    {
      id: 'EQ-005',
      name: 'Blood Pressure Monitor',
      deviceId: 'BP-4521',
      room: 'ICU-201',
      status: 'online',
      lastCalibration: '01/06/2026',
      battery: '92%',
      lastUpdate: '3 min ago',
      issue: null
    },
    {
      id: 'EQ-006',
      name: 'Temperature Sensor',
      deviceId: 'TS-7823',
      room: 'ICU-202',
      status: 'warning',
      lastCalibration: '11/15/2025',
      battery: '78%',
      lastUpdate: '8 min ago',
      issue: 'Calibration overdue - schedule maintenance'
    }
  ]);

  const [analytics, setAnalytics] = useState({
    criticalCount: 2,
    criticalChange: 1,
    monitoringCount: 2,
    monitoringChange: -1,
    avgResponseTime: '2.4 min',
    resolvedCount: 18,
    resolvedPercentage: 95
  });

  const criticalAlerts = alerts?.filter(alert => alert?.severity === 'critical' && !alert?.acknowledged);
  const monitoringAlerts = alerts?.filter(alert => alert?.severity === 'monitoring');
  const stableAlerts = alerts?.filter(alert => alert?.severity === 'stable');

  const handleAcknowledge = (alertId) => {
    setAlerts(prevAlerts =>
      prevAlerts?.map(alert =>
        alert?.id === alertId
          ? { ...alert, acknowledged: true, isNew: false }
          : alert
      )
    );
  };

  const handleCallPhysician = (alertId) => {
    const alert = alerts?.find(a => a?.id === alertId);
    console.log(`Calling physician for patient: ${alert?.patientName}`);
  };

  const handleUpdateStatus = (alertId) => {
    console.log(`Updating status for alert: ${alertId}`);
  };

  const handleBulkAcknowledge = () => {
    setAlerts(prevAlerts =>
      prevAlerts?.map(alert => ({ ...alert, acknowledged: true, isNew: false }))
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setAlerts(prevAlerts =>
        prevAlerts?.map(alert => ({
          ...alert,
          timestamp: new Date(alert.timestamp)
        }))
      );
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <NavigationProvider>
      <div className="min-h-screen bg-background">
        <TabNavigation />
        
        <main className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 pb-20 md:pb-8">
          <div className="flex items-center justify-between mb-4 md:mb-6">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
                Critical Alert Monitor
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Real-time emergency response coordination and patient safety monitoring
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={audioEnabled ? "default" : "outline"}
                size="sm"
                iconName={audioEnabled ? "Volume2" : "VolumeX"}
                iconPosition="left"
                onClick={() => setAudioEnabled(!audioEnabled)}
              >
                <span className="hidden md:inline">Audio</span>
              </Button>
              <Button
                variant="secondary"
                size="sm"
                iconName="RefreshCw"
                iconPosition="left"
              >
                <span className="hidden md:inline">Refresh</span>
              </Button>
            </div>
          </div>

          <AlertBanner criticalAlerts={criticalAlerts} onDismiss={() => {}} />

          <AlertAnalytics analytics={analytics} />

          <div className="grid grid-cols-1 lg:grid-cols-16 gap-4 md:gap-6 mb-4 md:mb-6">
            <div className="lg:col-span-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg md:text-xl font-semibold text-foreground flex items-center gap-2">
                  <Icon name="AlertTriangle" size={24} className="text-error" />
                  Critical ({criticalAlerts?.length})
                </h2>
                {criticalAlerts?.length > 0 && (
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="CheckCircle"
                    iconPosition="left"
                    onClick={handleBulkAcknowledge}
                  >
                    Acknowledge All
                  </Button>
                )}
              </div>
              <div className="space-y-4">
                {criticalAlerts?.length === 0 ? (
                  <div className="bg-card rounded-lg border border-border p-8 text-center">
                    <Icon name="CheckCircle" size={48} className="text-success mx-auto mb-4" />
                    <p className="text-sm text-muted-foreground">No critical alerts</p>
                  </div>
                ) : (
                  criticalAlerts?.map(alert => (
                    <AlertCard
                      key={alert?.id}
                      alert={alert}
                      onAcknowledge={handleAcknowledge}
                      onCallPhysician={handleCallPhysician}
                      onUpdateStatus={handleUpdateStatus}
                    />
                  ))
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg md:text-xl font-semibold text-foreground flex items-center gap-2">
                  <Icon name="AlertCircle" size={24} className="text-warning" />
                  Monitoring ({monitoringAlerts?.length})
                </h2>
              </div>
              <div className="space-y-4">
                {monitoringAlerts?.map(alert => (
                  <AlertCard
                    key={alert?.id}
                    alert={alert}
                    onAcknowledge={handleAcknowledge}
                    onCallPhysician={handleCallPhysician}
                    onUpdateStatus={handleUpdateStatus}
                  />
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg md:text-xl font-semibold text-foreground flex items-center gap-2">
                  <Icon name="CheckCircle" size={24} className="text-success" />
                  Stable ({stableAlerts?.length})
                </h2>
              </div>
              <div className="space-y-4">
                {stableAlerts?.map(alert => (
                  <AlertCard
                    key={alert?.id}
                    alert={alert}
                    onAcknowledge={handleAcknowledge}
                    onCallPhysician={handleCallPhysician}
                    onUpdateStatus={handleUpdateStatus}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
            <AlertFeed alerts={alerts} />
            <EquipmentStatus equipment={equipment} />
          </div>
        </main>
      </div>
    </NavigationProvider>
  );
};

export default CriticalAlertMonitor;