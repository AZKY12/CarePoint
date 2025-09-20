import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MdTrain, MdDirectionsBus, MdQrCode, MdLocationOn } from 'react-icons/md';

interface TicketCardProps {
  booking: {
    id: string;
    type: 'rail' | 'bus';
    date: string;
    details: any;
    transactionId: string;
  };
}

export function TicketCard({ booking }: TicketCardProps) {
  const { t } = useTranslation();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB');
  };

  const showTicket = () => {
    // In a real app, this would show the QR code and ticket details
    alert(`Ticket ID: ${booking.id}\nTransaction: ${booking.transactionId}`);
  };

  const trackVehicle = () => {
    // In a real app, this would show real-time tracking
    alert('Tracking feature will be available soon');
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              {booking.type === 'rail' ? (
                <MdTrain className="h-6 w-6" />
              ) : (
                <MdDirectionsBus className="h-6 w-6" />
              )}
            </div>
            <div>
              <h3 className="font-semibold">
                {booking.type === 'rail' ? 'Train Booking' : 'Bus Booking'}
              </h3>
              <p className="text-sm text-muted-foreground">
                {formatDate(booking.date)}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Booking ID</p>
            <p className="text-sm font-mono">{booking.id.slice(-6).toUpperCase()}</p>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center space-x-2 text-sm">
            <MdLocationOn className="h-4 w-4 text-muted-foreground" />
            <span>
              {booking.details.from} → {booking.details.to}
            </span>
          </div>
          {booking.details.departure && (
            <p className="text-sm text-muted-foreground">
              Departure: {booking.details.departure}
            </p>
          )}
          {booking.details.seatNumber && (
            <p className="text-sm text-muted-foreground">
              Seat: {booking.details.seatNumber}
            </p>
          )}
        </div>

        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={showTicket}
            className="flex-1 flex items-center justify-center space-x-2"
          >
            <MdQrCode className="h-4 w-4" />
            <span>{t('booking.view_ticket')}</span>
          </Button>
          
          {booking.type === 'bus' && (
            <Button
              variant="outline"
              size="sm"
              onClick={trackVehicle}
              className="flex-1"
            >
              {t('booking.track')}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}