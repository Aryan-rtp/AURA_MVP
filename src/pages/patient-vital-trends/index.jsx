import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import TabNavigation, { NavigationProvider } from '../../components/navigation/TabNavigation';
import PatientSelector from './components/PatientSelector';
import TimeRangePicker from './components/TimeRangePicker';
import VitalSignsToggle from './components/VitalSignsToggle';
import TrendsChart from './components/TrendsChart';
import VitalStatistics from './components/VitalStatistics';
import DataTable from './components/DataTable';
import DetailPanel from './components/DetailPanel';
import AlertCorrelation from './components/AlertCorrelation';
import Icon from '../../components/AppIcon';

const PatientVitalTrends = () => {
  const [selectedPatient, setSelectedPatient] = useState('P-2026-001');
  const [timeRange, setTimeRange] = useState('24h');
  const [activeVitals, setActiveVitals] = useState(['heartRate', 'bloodPressure', 'spo2', 'temperature']);
  const [selectedDataPoint, setSelectedDataPoint] = useState(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  const generateMockData = () => {
    const data = [];
    const now = new Date();
    const hoursToGenerate = timeRange === '4h' ? 4 : timeRange === '12h' ? 12 : timeRange === '24h' ? 24 : timeRange === '3d' ? 72 : 168;
    
    for (let i = hoursToGenerate; i >= 0; i--) {
      const timestamp = new Date(now - i * 60 * 60 * 1000);
      data?.push({
        time: timestamp?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        timestamp: timestamp,
        heartRate: Math.floor(Math.random() * 40) + 60,
        bloodPressure: Math.floor(Math.random() * 50) + 90,
        spo2: Math.floor(Math.random() * 8) + 92,
        temperature: (Math.random() * 3 + 97)?.toFixed(1),
        calibrationStatus: Math.random() > 0.1 ? 'calibrated' : 'pending'
      });
    }
    return data;
  };

  const [chartData, setChartData] = useState(generateMockData());

  useEffect(() => {
    setChartData(generateMockData());
  }, [timeRange]);

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date());
      setChartData(generateMockData());
    }, 30000);

    return () => clearInterval(interval);
  }, [timeRange]);

  const handleVitalToggle = (vitalId) => {
    setActiveVitals(prev => 
      prev?.includes(vitalId) 
        ? prev?.filter(id => id !== vitalId)
        : [...prev, vitalId]
    );
  };

  const handleDataPointClick = (data) => {
    setSelectedDataPoint(data);
    setIsPanelOpen(true);
  };

  const handleExportPDF = () => {
    console.log('Exporting PDF report...');
  };

  return (
    <NavigationProvider>
      <div className="min-h-screen bg-background">
        <Helmet>
          <title>Patient Vital Trends - ICU Monitor Dashboard</title>
          <meta name="description" content="Comprehensive historical analysis and pattern recognition for individual patient monitoring with data visualization" />
        </Helmet>

        <TabNavigation />

        <main className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8 pb-20 md:pb-8">
          <div className="space-y-6 md:space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 md:gap-6">
              <div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">
                  Patient Vital Trends
                </h1>
                <p className="text-sm md:text-base text-muted-foreground">
                  Historical analysis and pattern recognition for clinical decision-making
                </p>
              </div>

              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Icon name="Clock" size={16} />
                <span>Last updated: {lastUpdate?.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
              <div className="lg:col-span-12">
                <div className="bg-card border border-border rounded-lg p-4 md:p-6 space-y-4 md:space-y-6">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4 md:gap-6">
                    <PatientSelector 
                      selectedPatient={selectedPatient}
                      onPatientChange={setSelectedPatient}
                    />
                    
                    <div className="flex-1">
                      <TimeRangePicker 
                        selectedRange={timeRange}
                        onRangeChange={setTimeRange}
                      />
                    </div>

                    <button 
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-200 font-medium"
                      onClick={handleExportPDF}
                    >
                      <Icon name="Download" size={18} />
                      <span className="hidden md:inline">Export PDF</span>
                      <span className="md:hidden">Export</span>
                    </button>
                  </div>

                  <VitalSignsToggle 
                    activeVitals={activeVitals}
                    onToggle={handleVitalToggle}
                  />
                </div>
              </div>

              <div className="lg:col-span-12">
                <div className="bg-card border border-border rounded-lg p-4 md:p-6">
                  <div className="mb-4 md:mb-6">
                    <h2 className="text-lg md:text-xl font-semibold text-foreground mb-2">
                      Multi-Parameter Vital Signs Trends
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      Interactive chart with medical thresholds and alert zones
                    </p>
                  </div>
                  <TrendsChart 
                    data={chartData}
                    activeVitals={activeVitals}
                    onDataPointClick={handleDataPointClick}
                  />
                </div>
              </div>

              <div className="lg:col-span-12">
                <VitalStatistics 
                  data={chartData}
                  activeVitals={activeVitals}
                />
              </div>

              <div className="lg:col-span-12">
                <DataTable 
                  data={chartData}
                  activeVitals={activeVitals}
                />
              </div>

              <div className="lg:col-span-12">
                <AlertCorrelation data={chartData} />
              </div>
            </div>
          </div>
        </main>

        <DetailPanel 
          isOpen={isPanelOpen}
          onClose={() => setIsPanelOpen(false)}
          selectedData={selectedDataPoint}
        />
      </div>
    </NavigationProvider>
  );
};

export default PatientVitalTrends;