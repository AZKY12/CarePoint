import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MdBookmark, MdAdd } from 'react-icons/md';
import { toast } from 'sonner';

export function BusBookings() {
  const { t } = useTranslation();
  
  const handleNewBooking = () => {
    toast.info(t('bus.bookings.redirecting'));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary via-accent to-primary">
      {/* Compact Header */}
      <div className="bg-primary text-primary-foreground p-3 sm:p-4">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-primary-foreground/20 rounded-lg flex items-center justify-center">
            <MdBookmark className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <h1 className="text-lg sm:text-xl font-semibold truncate">{t('bus.bookings.title')}</h1>
        </div>
      </div>

      <div className="container mx-auto px-3 sm:px-4 py-6 sm:py-8">
        {/* Empty State */}
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
          <div className="w-16 h-16 sm:w-24 sm:h-24 bg-primary-foreground/10 rounded-full flex items-center justify-center mb-4 sm:mb-6">
            <MdBookmark className="h-8 w-8 sm:h-12 sm:w-12 text-primary-foreground/50" />
          </div>
          
          <h2 className="text-xl sm:text-2xl font-bold text-primary-foreground mb-2 truncate">{t('bus.bookings.no_bookings')}</h2>
          <p className="text-primary-foreground/70 mb-6 sm:mb-8 max-w-md text-sm sm:text-base px-4 break-words whitespace-normal">
            {t('bus.bookings.no_bookings_message')}
          </p>
          
          <Button
            onClick={handleNewBooking}
            className="bg-warning hover:bg-warning/90 text-warning-foreground px-6 sm:px-8 py-2 sm:py-3 rounded-xl font-semibold text-sm sm:text-base"
          >
            <MdAdd className="h-4 w-4 sm:h-5 sm:w-5 mr-2" />
            {t('bus.bookings.make_new_booking')}
          </Button>
        </div>

        {/* Future: Booking List would go here */}
        {/* 
        <div className="space-y-4">
          <Card className="bg-card/95 backdrop-blur-sm">
            <CardContent className="p-4">
              // Booking details would be rendered here
            </CardContent>
          </Card>
        </div>
        */}
      </div>
    </div>
  );
}