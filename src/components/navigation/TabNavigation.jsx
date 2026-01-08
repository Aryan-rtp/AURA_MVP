import React, { useState, useEffect, createContext, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import AlertBadge from './AlertBadge';
import ConnectionStatus from './ConnectionStatus';
import PatientContext from './PatientContext';

const NavigationContext = createContext();

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within NavigationProvider');
  }
  return context;
};

export const NavigationProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState('/icu-patient-overview');
  const [alertCounts, setAlertCounts] = useState({
    critical: 0,
    warning: 0,
    total: 0
  });
  const [connectionStatus, setConnectionStatus] = useState({
    status: 'connected',
    lastUpdate: new Date(),
    quality: 100
  });
  const [selectedPatient, setSelectedPatient] = useState({
    id: 'P-2026-001',
    name: 'Krishna',
    mrn: 'MRN-458923',
    room: 'ICU-204',
    initials: 'SJ'
  });

  useEffect(() => {
    const alertInterval = setInterval(() => {
      setAlertCounts(prev => ({
        critical: Math.floor(Math.random() * 5),
        warning: Math.floor(Math.random() * 8),
        total: Math.floor(Math.random() * 13)
      }));
    }, 30000);

    const connectionInterval = setInterval(() => {
      const statuses = ['connected', 'degraded', 'disconnected'];
      const randomStatus = statuses?.[Math.floor(Math.random() * statuses?.length)];
      setConnectionStatus({
        status: randomStatus,
        lastUpdate: new Date(),
        quality: randomStatus === 'connected' ? 100 : randomStatus === 'degraded' ? 75 : 0
      });
    }, 5000);

    return () => {
      clearInterval(alertInterval);
      clearInterval(connectionInterval);
    };
  }, []);

  const value = {
    activeTab,
    setActiveTab,
    alertCounts,
    setAlertCounts,
    connectionStatus,
    setConnectionStatus,
    selectedPatient,
    setSelectedPatient
  };

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
};

const TabNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { activeTab, setActiveTab, alertCounts, connectionStatus, selectedPatient } = useNavigation();

  const tabs = [
    {
      id: 'overview',
      label: 'Patient Overview',
      path: '/icu-patient-overview',
      icon: 'Activity',
      alertCount: 0
    },
    {
      id: 'trends',
      label: 'Vital Trends',
      path: '/patient-vital-trends',
      icon: 'TrendingUp',
      alertCount: 0
    },
    {
      id: 'alerts',
      label: 'Critical Alerts',
      path: '/critical-alert-monitor',
      icon: 'AlertTriangle',
      alertCount: alertCounts?.total
    }
  ];

  useEffect(() => {
    setActiveTab(location?.pathname);
  }, [location?.pathname, setActiveTab]);

  const handleTabClick = (tab) => {
    setActiveTab(tab?.path);
    navigate(tab?.path);
  };

  const handleKeyDown = (e, tab) => {
    if (e?.key === 'Enter' || e?.key === ' ') {
      e?.preventDefault();
      handleTabClick(tab);
    }
  };

  return (
    <nav className="tab-navigation" role="navigation" aria-label="Primary navigation">
      <div className="tab-navigation-container">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg">
                <Icon name="Heart" size={24} color="var(--color-primary)" />
              </div>
              <div className="hidden md:block">
                <h1 className="text-lg font-semibold text-foreground">ICU Monitor</h1>
                <p className="text-xs text-muted-foreground">Real-time Patient Monitoring</p>
              </div>
            </div>

            <div className="hidden lg:block">
              <PatientContext patient={selectedPatient} />
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="tab-list" role="tablist">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  role="tab"
                  aria-selected={activeTab === tab?.path}
                  aria-controls={`${tab?.id}-panel`}
                  tabIndex={activeTab === tab?.path ? 0 : -1}
                  className={`tab-item ${activeTab === tab?.path ? 'active' : ''}`}
                  onClick={() => handleTabClick(tab)}
                  onKeyDown={(e) => handleKeyDown(e, tab)}
                >
                  <Icon name={tab?.icon} size={20} />
                  <span className="hidden lg:inline">{tab?.label}</span>
                  {tab?.alertCount > 0 && (
                    <AlertBadge count={tab?.alertCount} isNew={tab?.id === 'alerts'} />
                  )}
                </button>
              ))}
            </div>

            <ConnectionStatus status={connectionStatus} />
          </div>
        </div>
      </div>
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border z-[100]">
        <div className="tab-list" role="tablist">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              role="tab"
              aria-selected={activeTab === tab?.path}
              aria-controls={`${tab?.id}-panel`}
              tabIndex={activeTab === tab?.path ? 0 : -1}
              className={`tab-item ${activeTab === tab?.path ? 'active' : ''}`}
              onClick={() => handleTabClick(tab)}
              onKeyDown={(e) => handleKeyDown(e, tab)}
            >
              <Icon name={tab?.icon} size={20} />
              <span className="text-xs">{tab?.label?.split(' ')?.[0]}</span>
              {tab?.alertCount > 0 && (
                <AlertBadge count={tab?.alertCount} isNew={tab?.id === 'alerts'} />
              )}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default TabNavigation;