import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { TicketCard } from '@/components/ui/TicketCard';
import { MdBookmarks } from 'react-icons/md';
import { getBookings } from '@/api/mockApi';

export default function MyBookings() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const data = await getBookings();
        setBookings(data);
      } catch (error) {
        console.error('Failed to load bookings:', error);
      } finally {
        setLoading(false);
      }
    };

    loadBookings();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-6 max-w-md flex items-center justify-center min-h-[50vh]">
          <div className="loading-spinner"></div>
        </main>
      </div>
    );
  }

  return (
    <div className="h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-3 max-w-md flex flex-col">
        <div className="text-center mb-4">
          <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-2 flex items-center justify-center">
            <MdBookmarks className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-xl font-bold text-foreground">
            {t('booking.title')}
          </h1>
        </div>

        {bookings.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <p className="text-muted-foreground mb-4">
              {t('booking.no_bookings')}
            </p>
            <button
              onClick={() => navigate('/')}
              className="text-primary hover:underline"
            >
              Book your first trip
            </button>
          </div>
        ) : (
          <div className="flex-1 space-y-3 overflow-y-auto">
            {bookings.map((booking) => (
              <TicketCard
                key={booking.id}
                booking={booking}
              />
            ))}
          </div>
        )}

        {/* Back Button */}
        <div className="mt-3">
          <button
            onClick={() => navigate('/')}
            className="w-full py-2 text-muted-foreground hover:text-primary transition-colors text-sm"
          >
            {t('common.back')}
          </button>
        </div>
      </main>
    </div>
  );
}