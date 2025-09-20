import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { MdLocalHospital, MdPhone, MdShare } from 'react-icons/md';

export default function AmbulanceEnroute() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [ambulanceData, setAmbulanceData] = useState<any>(null);
  const [shareWithFamily, setShareWithFamily] = useState(false);

  useEffect(() => {
    // Get ambulance call data from localStorage
    const data = localStorage.getItem('ambulanceCall');
    if (data) {
      setAmbulanceData(JSON.parse(data));
    } else {
      // If no data, redirect back to ambulance home
      navigate('/ambulance');
    }
  }, [navigate]);

  const callDispatcher = () => {
    window.open('tel:+94112691111'); // Mock dispatcher number
  };

  const endCall = () => {
    // Clear ambulance data and return home
    localStorage.removeItem('ambulanceCall');
    navigate('/');
  };

  const provideFeedback = (feedback: 'ok' | 'followup') => {
    // In a real app, this would send feedback to the system
    console.log('Feedback:', feedback);
    endCall();
  };

  if (!ambulanceData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-3 max-w-md flex flex-col">
        <div className="text-center mb-4">
          <div className="bg-success/10 rounded-full p-4 w-16 h-16 mx-auto mb-2 flex items-center justify-center">
            <MdLocalHospital className="h-8 w-8 text-success" />
          </div>
          <h1 className="text-xl font-bold text-success">
            {t('ambulance.enroute')}
          </h1>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto">
          {/* Status Information */}
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="space-y-3">
              <div>
                <p className="text-base font-semibold text-success">
                  {t('ambulance.eta', { minutes: ambulanceData.etaMinutes })}
                </p>
              </div>
              
              <div>
                <p className="text-xs text-muted-foreground">
                  {t('ambulance.dispatcher', { name: ambulanceData.dispatcher })}
                </p>
              </div>
              
              <div className="pt-2 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  <strong>Your Location:</strong><br />
                  Lat: {ambulanceData.location.lat.toFixed(4)}<br />
                  Lng: {ambulanceData.location.lng.toFixed(4)}
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-card border border-border rounded-lg">
              <label htmlFor="share-family" className="text-xs font-medium">
                {t('ambulance.share_family')}
              </label>
              <Switch 
                id="share-family"
                checked={shareWithFamily}
                onCheckedChange={setShareWithFamily}
              />
            </div>

            <PrimaryButton
              variant="accent"
              onClick={callDispatcher}
              className="flex items-center justify-center space-x-2 h-10 text-sm"
            >
              <MdPhone className="h-4 w-4" />
              <span>{t('ambulance.call_dispatcher')}</span>
            </PrimaryButton>
          </div>

          {/* Feedback Section */}
          <div className="bg-muted/50 rounded-lg p-4">
            <h3 className="text-base font-semibold mb-3">How is everything?</h3>
            <div className="space-y-2">
              <PrimaryButton
                variant="success"
                onClick={() => provideFeedback('ok')}
                className="h-9 text-sm"
              >
                Everything OK
              </PrimaryButton>
              <Button
                variant="outline"
                onClick={() => provideFeedback('followup')}
                className="w-full h-9 text-sm"
              >
                Requires Follow-up
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}