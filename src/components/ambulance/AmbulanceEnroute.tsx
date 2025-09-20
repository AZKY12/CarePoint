import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { MdLocalHospital, MdPhone, MdLocationOn, MdTimer } from 'react-icons/md';

interface AmbulanceEnrouteProps {
  onTabChange: (tab: string) => void;
}

export function AmbulanceEnroute({ onTabChange }: AmbulanceEnrouteProps) {
  const { t } = useTranslation();
  const [ambulanceData, setAmbulanceData] = useState<any>(null);
  const [shareWithFamily, setShareWithFamily] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem('ambulanceCall');
    if (data) {
      setAmbulanceData(JSON.parse(data));
    } else {
      // If no data, redirect back to home
      onTabChange('home');
    }
  }, [onTabChange]);

  const callDispatcher = () => {
    window.open('tel:+94112691111');
  };

  const endCall = () => {
    localStorage.removeItem('ambulanceCall');
    onTabChange('home');
  };

  const provideFeedback = (feedback: 'ok' | 'followup') => {
    console.log('Feedback:', feedback);
    endCall();
  };

  if (!ambulanceData) {
    return (
      <div className="p-4 flex items-center justify-center min-h-full">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      {/* Status Header */}
      <Card className="bg-success/5">
        <CardContent className="p-4 text-center">
          <div className="bg-success/20 rounded-full p-3 w-14 h-14 mx-auto mb-3 flex items-center justify-center">
            <MdLocalHospital className="h-6 w-6 text-success" />
          </div>
          <h1 className="text-lg font-bold text-success mb-1">
            {t('ambulance.enroute')}
          </h1>
          <Badge variant="secondary" className="text-xs">
            {t('ambulance.ambulance_dispatched')}
          </Badge>
        </CardContent>
      </Card>

      {/* ETA Information */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-3 mb-3">
            <div className="bg-primary/20 rounded-full p-2">
              <MdTimer className="h-4 w-4 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-foreground">{t('ambulance.estimated_arrival')}</h3>
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success mb-1">
              {ambulanceData.etaMinutes} minutes
            </div>
            <p className="text-xs text-muted-foreground">
              {t('ambulance.unit_dispatched')}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Dispatcher Info */}
      <Card>
        <CardContent className="p-4">
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-xs text-muted-foreground">{t('common.dispatcher', 'Dispatcher')}:</span>
              <span className="text-xs font-medium">{ambulanceData.dispatcher}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs text-muted-foreground">{t('common.unit_id', 'Unit ID')}:</span>
              <span className="text-xs font-medium">AMB-{ambulanceData.unitId || '001'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-xs text-muted-foreground">{t('common.call_id', 'Call ID')}:</span>
              <span className="text-xs font-medium">{ambulanceData.callId || 'EC-2025-001'}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Location Details */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-3 mb-2">
            <div className="bg-accent/20 rounded-full p-2">
              <MdLocationOn className="h-4 w-4 text-accent" />
            </div>
            <h3 className="text-sm font-semibold text-foreground">{t('ambulance.your_location')}</h3>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">
              Lat: {ambulanceData.location.lat.toFixed(4)}
            </p>
            <p className="text-xs text-muted-foreground">
              Lng: {ambulanceData.location.lng.toFixed(4)}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Family Sharing */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h3 className="text-xs font-medium text-foreground">{t('ambulance.share_with_family')}</h3>
              <p className="text-xs text-muted-foreground">{t('ambulance.notify_emergency_contacts')}</p>
            </div>
            <Switch 
              checked={shareWithFamily}
              onCheckedChange={setShareWithFamily}
            />
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="space-y-3">
        <Button
          onClick={callDispatcher}
          className="w-full h-12 bg-primary hover:bg-primary/90"
        >
          <MdPhone className="h-4 w-4 mr-2" />
          {t('ambulance.call_dispatcher')}
        </Button>

        {/* Feedback Section */}
        <Card>
          <CardContent className="p-4">
            <h3 className="text-sm font-semibold mb-3">{t('ambulance.how_is_everything')}</h3>
            <div className="space-y-2">
              <Button
                onClick={() => provideFeedback('ok')}
                className="w-full h-10 bg-success hover:bg-success/90 text-success-foreground"
              >
                {t('ambulance.everything_ok')}
              </Button>
              <Button
                variant="outline"
                onClick={() => provideFeedback('followup')}
                className="w-full h-10"
              >
                {t('ambulance.requires_followup')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}