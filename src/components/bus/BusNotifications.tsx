import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MdNotifications, MdSettings, MdArrowBack } from 'react-icons/md';
import { toast } from 'sonner';

export function BusNotifications() {
  const { t } = useTranslation();
  
  const handleNotificationSettings = () => {
    toast.info(t('bus.notifications.settings_coming_soon'));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary via-accent to-primary">
      {/* Compact Header */}
      <div className="bg-primary text-primary-foreground p-3 sm:p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <h1 className="text-lg sm:text-xl font-semibold truncate">{t('bus.notifications.title')}</h1>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleNotificationSettings}
            className="text-primary-foreground hover:bg-primary-foreground/20 p-2"
          >
            <MdSettings className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-3 sm:px-4 py-6 sm:py-8">
        {/* Empty State */}
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
          <div className="w-16 h-16 sm:w-24 sm:h-24 bg-primary-foreground/10 rounded-full flex items-center justify-center mb-4 sm:mb-6">
            <MdNotifications className="h-8 w-8 sm:h-12 sm:w-12 text-primary-foreground/50" />
          </div>
          
          <h2 className="text-xl sm:text-2xl font-bold text-primary-foreground mb-2 truncate">{t('bus.notifications.no_notifications')}</h2>
          <p className="text-primary-foreground/70 mb-6 sm:mb-8 max-w-md text-sm sm:text-base px-4 break-words whitespace-normal">
            {t('bus.notifications.no_notifications_message')}
          </p>
          
          <Button
            onClick={handleNotificationSettings}
            variant="outline"
            className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-4 sm:px-6 py-2 text-sm sm:text-base"
          >
            <MdSettings className="h-4 w-4 mr-2" />
            {t('bus.notifications.notification_settings')}
          </Button>
        </div>

        {/* Future: Notification List would go here */}
        {/* 
        <div className="space-y-4">
          <Card className="bg-card/95 backdrop-blur-sm">
            <CardContent className="p-4">
              // Notification items would be rendered here
            </CardContent>
          </Card>
        </div>
        */}
      </div>
    </div>
  );
}