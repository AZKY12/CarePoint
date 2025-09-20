import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MdHelp, MdPhone, MdEmail, MdLocationOn, MdTrain, MdDirectionsBus, MdSchedule } from 'react-icons/md';

export function RailHelp() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <MdHelp className="h-5 w-5 text-primary" />
            {t('rail.help.title')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            {t('rail.help.description')}
          </p>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{t('rail.help.contact_railway')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
            <MdPhone className="h-5 w-5 text-primary" />
            <div>
              <div className="font-medium text-sm">{t('rail.help.hotline')}</div>
              <div className="text-sm text-muted-foreground">011-434-9999</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
            <MdEmail className="h-5 w-5 text-primary" />
            <div>
              <div className="font-medium text-sm">{t('rail.help.email_support')}</div>
              <div className="text-sm text-muted-foreground">info@railway.gov.lk</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
            <MdLocationOn className="h-5 w-5 text-primary" />
            <div>
              <div className="font-medium text-sm">{t('rail.help.head_office')}</div>
              <div className="text-sm text-muted-foreground">{t('rail.help.head_office_address')}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Services */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{t('rail.help.quick_services')}</CardTitle>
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

          <Button 
            variant="ghost" 
            onClick={() => navigate('/help')}
            className="w-full justify-start text-sm"
          >
            <MdHelp className="h-4 w-4 mr-2" />
            {t('rail.help.general_help')}
          </Button>
        </CardContent>
      </Card>

      {/* Service Hours */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <MdSchedule className="h-4 w-4" />
            {t('rail.help.service_hours')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between items-center py-2">
              <span className="text-sm">{t('rail.help.online_booking')}</span>
              <Badge variant="outline" className="text-xs">24/7</Badge>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm">{t('rail.help.phone_support')}</span>
              <Badge variant="outline" className="text-xs">6:00 AM - 10:00 PM</Badge>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm">{t('rail.help.station_counters')}</span>
              <Badge variant="outline" className="text-xs">5:30 AM - 9:30 PM</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* FAQ Section */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">{t('rail.help.frequently_asked')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="p-3 bg-muted/30 rounded-lg">
            <div className="font-medium text-sm mb-1">{t('rail.help.faq.booking_advance_q')}</div>
            <div className="text-xs text-muted-foreground">
              {t('rail.help.faq.booking_advance_a')}
            </div>
          </div>

          <div className="p-3 bg-muted/30 rounded-lg">
            <div className="font-medium text-sm mb-1">{t('rail.help.faq.cancel_booking_q')}</div>
            <div className="text-xs text-muted-foreground">
              {t('rail.help.faq.cancel_booking_a')}
            </div>
          </div>

          <div className="p-3 bg-muted/30 rounded-lg">
            <div className="font-medium text-sm mb-1">{t('rail.help.faq.documents_needed_q')}</div>
            <div className="text-xs text-muted-foreground">
              {t('rail.help.faq.documents_needed_a')}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}