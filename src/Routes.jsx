import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import PatientVitalTrends from './pages/patient-vital-trends';
import ICUPatientOverview from './pages/icu-patient-overview';
import CriticalAlertMonitor from './pages/critical-alert-monitor';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<ICUPatientOverview />} />
        <Route path="/patient-vital-trends" element={<PatientVitalTrends />} />
        <Route path="/icu-patient-overview" element={<ICUPatientOverview />} />
        <Route path="/critical-alert-monitor" element={<CriticalAlertMonitor />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
