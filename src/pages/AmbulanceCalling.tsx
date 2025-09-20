import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { MdLocalHospital } from 'react-icons/md';
import { callAmbulance } from '@/api/mockApi';

export default function AmbulanceCalling() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isConnecting, setIsConnecting] = useState(true);

  useEffect(() => {
    // Simulate ambulance call connection
    const timer = setTimeout(async () => {
      try {
        // Mock location
        const location = { lat: 6.9271, lng: 79.8612 }; // Colombo
        const profile = { name: 'A. Silva' };
        
        const response = await callAmbulance(profile, location);
        
        // Store ambulance data for the next screen
        localStorage.setItem('ambulanceCall', JSON.stringify(response));
        
        setIsConnecting(false);
        navigate('/ambulance/enroute');
      } catch (error) {
        console.error('Failed to connect:', error);
        setIsConnecting(false);
      }
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  const cancelCall = () => {
    navigate('/ambulance');
  };

  return (
    <div className="h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-3 max-w-md flex flex-col items-center justify-center">
        <div className="text-center flex-1 flex flex-col justify-center">
          {/* Animated calling indicator */}
          <div className="bg-emergency/10 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center animate-pulse">
            <MdLocalHospital className="h-12 w-12 text-emergency" />
          </div>
          
          <h1 className="text-xl font-bold text-foreground mb-3">
            {t('ambulance.calling')}
          </h1>
          
          <div className="space-y-3 text-center">
            <div className="loading-spinner mx-auto mb-3"></div>
            
            <p className="text-sm text-muted-foreground">
              Connecting to emergency services...
            </p>
            
            <p className="text-xs text-muted-foreground">
              Your location: Colombo 7<br />
              Service: 1990 Emergency Ambulance
            </p>
          </div>
        </div>

        {/* Cancel button - only active for first 10 seconds */}
        <div className="mt-3 w-full">
          <PrimaryButton
            variant="accent"
            onClick={cancelCall}
            disabled={!isConnecting}
            className="h-10 text-sm"
          >
            {t('ambulance.cancel')}
          </PrimaryButton>
        </div>
      </main>
    </div>
  );
}