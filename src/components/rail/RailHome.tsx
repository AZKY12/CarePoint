import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { MdTrain, MdPerson, MdDescription, MdAccessible, MdInfo, MdDirectionsBus } from 'react-icons/md';

export function RailHome() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="p-4 space-y-4">
      {/* Welcome Section */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <MdTrain className="h-5 w-5 text-primary" />
            {t('rail.railway_description')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            Book your train seats through Sri Lanka Railways official reservation system.
          </p>
          
          {/* Important Notice */}
          <Alert>
            <MdInfo className="h-4 w-4" />
            <AlertDescription>
              {t('rail.important_notice')}
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>

      {/* Booking Options */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{t('rail.book_seat')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button
            variant="outline"
            className="w-full justify-start h-auto py-3"
            onClick={() => {}} // This will be handled by parent tab switching
          >
            <div className="flex items-center gap-3">
              <MdPerson className="h-5 w-5 text-primary" />
              <div className="text-left">
                <div className="font-medium">{t('rail.general_passenger')}</div>
                <div className="text-xs text-muted-foreground">Regular train seat booking</div>
              </div>
            </div>
          </Button>

          <Button
            variant="outline"
            className="w-full justify-start h-auto py-3"
            onClick={() => {}} // This will be handled by parent tab switching
          >
            <div className="flex items-center gap-3">
              <MdDescription className="h-5 w-5 text-primary" />
              <div className="text-left">
                <div className="font-medium">{t('rail.warrant_passenger')}</div>
                <div className="text-xs text-muted-foreground">Booking with railway warrant</div>
              </div>
            </div>
          </Button>

          <Button
            variant="outline"
            className="w-full justify-start h-auto py-3"
            onClick={() => {}} // This will be handled by parent tab switching
          >
            <div className="flex items-center gap-3">
              <MdAccessible className="h-5 w-5 text-primary" />
              <div className="text-left">
                <div className="font-medium">{t('rail.pension_warrant')}</div>
                <div className="text-xs text-muted-foreground">Pensioner warrant verification</div>
              </div>
            </div>
          </Button>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Service Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <div className="text-center p-3 bg-green-50 dark:bg-green-950 rounded-lg">
              <div className="text-lg font-bold text-green-600 dark:text-green-400">Online</div>
              <div className="text-xs text-green-600/80 dark:text-green-400/80">Booking System</div>
            </div>
            <div className="text-center p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
              <div className="text-lg font-bold text-blue-600 dark:text-blue-400">24/7</div>
              <div className="text-xs text-blue-600/80 dark:text-blue-400/80">Available</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Links */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Quick Links</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/bookings')}
            className="w-full justify-start text-sm"
          >
            <MdTrain className="h-4 w-4 mr-2" />
            {t('rail.my_bookings')}
          </Button>
          
          <Button 
            variant="ghost" 
            onClick={() => navigate('/bus')}
            className="w-full justify-start text-sm"
          >
            <MdDirectionsBus className="h-4 w-4 mr-2" />
            {t('rail.bus_booking')}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}