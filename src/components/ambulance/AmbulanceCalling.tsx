import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MdLocalHospital, MdLocationOn } from 'react-icons/md';
import { callAmbulance } from '@/api/mockApi';

interface AmbulanceCallingProps {
  onTabChange: (tab: string) => void;
}

export function AmbulanceCalling({ onTabChange }: AmbulanceCallingProps) {
  const { t } = useTranslation();
  const [isConnecting, setIsConnecting] = useState(true);
  const [connectionStep, setConnectionStep] = useState(1);

  useEffect(() => {
    const steps = [
      { step: 1, message: "Locating your position...", delay: 1000 },
      { step: 2, message: "Connecting to emergency services...", delay: 2000 },
      { step: 3, message: "Dispatching ambulance...", delay: 1000 }
    ];

    let currentStepIndex = 0;

    const stepTimer = () => {
      if (currentStepIndex < steps.length) {
        const currentStep = steps[currentStepIndex];
        setConnectionStep(currentStep.step);
        
        setTimeout(() => {
          currentStepIndex++;
          if (currentStepIndex < steps.length) {
            stepTimer();
          } else {
            // Complete the connection process
            completeConnection();
          }
        }, currentStep.delay);
      }
    };

    const completeConnection = async () => {
      try {
        const location = { lat: 6.9271, lng: 79.8612 }; // Colombo
        const profile = { name: 'A. Silva' };
        
        const response = await callAmbulance(profile, location);
        localStorage.setItem('ambulanceCall', JSON.stringify(response));
        
        setIsConnecting(false);
        onTabChange('enroute');
      } catch (error) {
        console.error('Failed to connect:', error);
        setIsConnecting(false);
      }
    };

    stepTimer();
  }, [onTabChange]);

  const cancelCall = () => {
    onTabChange('home');
  };

  const getStepMessage = () => {
    switch (connectionStep) {
      case 1: return t('ambulance.locating', 'Locating your position...');
      case 2: return t('ambulance.connecting', 'Connecting to emergency services...');
      case 3: return t('ambulance.dispatching', 'Dispatching ambulance...');
      default: return t('ambulance.connecting', 'Connecting...');
    }
  };

  return (
    <div className="p-4 space-y-4 flex flex-col min-h-full">
      {/* Status Card */}
      <Card className="bg-emergency/5">
        <CardContent className="p-6 text-center">
          <div className="bg-emergency/20 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center animate-pulse">
            <MdLocalHospital className="h-8 w-8 text-emergency" />
          </div>
          
          <h1 className="text-xl font-bold text-foreground mb-2">
            {t('ambulance.calling')}
          </h1>
          
          <div className="space-y-2">
            <div className="loading-spinner mx-auto mb-3"></div>
            <p className="text-sm text-muted-foreground">{getStepMessage()}</p>
          </div>
        </CardContent>
      </Card>

      {/* Location Info */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-primary/20 rounded-full p-2">
              <MdLocationOn className="h-4 w-4 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">{t('ambulance.your_location')}</p>
              <p className="text-xs text-muted-foreground">Colombo 7, Sri Lanka</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Service Info */}
      <Card>
        <CardContent className="p-4">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-xs text-muted-foreground">{t('common.service', 'Service')}:</span>
              <span className="text-xs font-medium">{t('ambulance.service_number', '1990 Emergency Ambulance')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs text-muted-foreground">{t('common.priority', 'Priority')}:</span>
              <span className="text-xs font-medium text-emergency">{t('common.emergency', 'Emergency')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs text-muted-foreground">{t('common.status', 'Status')}:</span>
              <span className="text-xs font-medium">{t('ambulance.dispatching', 'Dispatching...')}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Progress Indicators */}
      <Card>
        <CardContent className="p-4">
          <div className="space-y-3">
            <div className={`flex items-center space-x-2 ${connectionStep >= 1 ? 'text-success' : 'text-muted-foreground'}`}>
              <div className={`w-2 h-2 rounded-full ${connectionStep >= 1 ? 'bg-success' : 'bg-muted'}`}></div>
              <span className="text-xs">{t('ambulance.location_confirmed')}</span>
            </div>
            <div className={`flex items-center space-x-2 ${connectionStep >= 2 ? 'text-success' : 'text-muted-foreground'}`}>
              <div className={`w-2 h-2 rounded-full ${connectionStep >= 2 ? 'bg-success' : 'bg-muted'}`}></div>
              <span className="text-xs">{t('ambulance.services_contacted')}</span>
            </div>
            <div className={`flex items-center space-x-2 ${connectionStep >= 3 ? 'text-success' : 'text-muted-foreground'}`}>
              <div className={`w-2 h-2 rounded-full ${connectionStep >= 3 ? 'bg-success' : 'bg-muted'}`}></div>
              <span className="text-xs">{t('ambulance.ambulance_dispatched')}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cancel button - spacer to push to bottom */}
      <div className="flex-1"></div>
      
      <Button
        variant="outline"
        onClick={cancelCall}
        disabled={!isConnecting}
        className="w-full h-12 border-destructive text-destructive hover:bg-destructive/10"
      >
        {t('ambulance.cancel')}
      </Button>
    </div>
  );
}