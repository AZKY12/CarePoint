import React from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAppStore } from "./store/useAppStore";

// Pages
import HomeDashboard from "./pages/HomeDashboard";
import AmbulanceAccounts from "./pages/AmbulanceAccounts";
import AmbulanceHome from "./pages/AmbulanceHome";
import UserRegistration from "./pages/UserRegistration";
import CEBAccounts from "./pages/CEBAccounts";
import CEBBillDetails from "./pages/CEBBillDetails";
import NWSDBAccounts from "./pages/NWSDBAccounts";
import ProfileSettings from "./pages/ProfileSettings";
import Help from "./pages/Help";
import MyBookings from "./pages/MyBookings";
import RailAccounts from "./pages/RailAccounts";
import BusAccounts from "./pages/BusAccounts";
import NotFound from "./pages/NotFound";

// i18n setup
import './i18n';
import i18n from './i18n';

const queryClient = new QueryClient();

// Registration Guard Component
function RegistrationGuard({ children }: { children: React.ReactNode }) {
  const { isRegistered, isEmergencyMode } = useAppStore();
  
  // In emergency mode, allow access to ambulance service directly
  if (isEmergencyMode) {
    return <>{children}</>;
  }
  
  // For non-emergency access, check registration
  if (!isRegistered) {
    return <Navigate to="/register" replace />;
  }
  
  return <>{children}</>;
}

// Emergency Access Component
function EmergencyAccess() {
  const { setEmergencyMode } = useAppStore();
  
  // Set emergency mode and allow access
  React.useEffect(() => {
    setEmergencyMode(true);
  }, [setEmergencyMode]);
  
  return <AmbulanceHome />;
}

// Language Sync Component
function LanguageSync() {
  const { settings } = useAppStore();
  
  React.useEffect(() => {
    i18n.changeLanguage(settings.language);
  }, [settings.language]);
  
  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageSync />
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Registration route - accessible without registration */}
          <Route path="/register" element={<UserRegistration />} />
          
          {/* Emergency access - bypasses registration requirement */}
          <Route path="/emergency" element={<EmergencyAccess />} />
          
          {/* Protected routes - require registration */}
          <Route path="/" element={
            <RegistrationGuard>
              <HomeDashboard />
            </RegistrationGuard>
          } />
          <Route path="/ambulance" element={
            <RegistrationGuard>
              <AmbulanceAccounts />
            </RegistrationGuard>
          } />
          <Route path="/ceb" element={
            <RegistrationGuard>
              <CEBAccounts />
            </RegistrationGuard>
          } />
          <Route path="/ceb/:accountId" element={
            <RegistrationGuard>
              <CEBBillDetails />
            </RegistrationGuard>
          } />
          <Route path="/nwsdb" element={
            <RegistrationGuard>
              <NWSDBAccounts />
            </RegistrationGuard>
          } />
          <Route path="/profile" element={
            <RegistrationGuard>
              <ProfileSettings />
            </RegistrationGuard>
          } />
          <Route path="/help" element={
            <RegistrationGuard>
              <Help />
            </RegistrationGuard>
          } />
          <Route path="/bookings" element={
            <RegistrationGuard>
              <MyBookings />
            </RegistrationGuard>
          } />
          <Route path="/rail" element={
            <RegistrationGuard>
              <RailAccounts />
            </RegistrationGuard>
          } />
          <Route path="/bus" element={
            <RegistrationGuard>
              <BusAccounts />
            </RegistrationGuard>
          } />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;