import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MdLocationOn, MdSwapVert } from 'react-icons/md';
import { toast } from 'sonner';

export function BusBookingForm() {
  const { t } = useTranslation();
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [travelDate, setTravelDate] = useState('today');

  const busStations = [
    { key: 'colombo_fort', value: 'Colombo Fort' },
    { key: 'kandy', value: 'Kandy' },
    { key: 'galle', value: 'Galle' },
    { key: 'matara', value: 'Matara' },
    { key: 'negombo', value: 'Negombo' },
    { key: 'kurunegala', value: 'Kurunegala' },
    { key: 'anuradhapura', value: 'Anuradhapura' },
    { key: 'polonnaruwa', value: 'Polonnaruwa' },
    { key: 'badulla', value: 'Badulla' },
    { key: 'ratnapura', value: 'Ratnapura' },
    { key: 'kegalle', value: 'Kegalle' },
    { key: 'chilaw', value: 'Chilaw' },
    { key: 'puttalam', value: 'Puttalam' },
    { key: 'mannar', value: 'Mannar' },
    { key: 'vavuniya', value: 'Vavuniya' },
    { key: 'trincomalee', value: 'Trincomalee' },
    { key: 'batticaloa', value: 'Batticaloa' },
    { key: 'ampara', value: 'Ampara' },
    { key: 'monaragala', value: 'Monaragala' },
    { key: 'hambantota', value: 'Hambantota' },
    { key: 'tissamaharama', value: 'Tissamaharama' },
    { key: 'kataragama', value: 'Kataragama' }
  ];

  const handleSwapStations = () => {
    const temp = from;
    setFrom(to);
    setTo(temp);
  };

  const handleSearch = () => {
    if (!from || !to) {
      toast.error(t('bus.booking_form.select_departure'));
      return;
    }
    if (from === to) {
      toast.error(t('bus.booking_form.same_stations'));
      return;
    }
    toast.success(t('bus.booking_form.searching_buses'));
  };

  const getCurrentDate = () => {
    const today = new Date();
    return {
      date: today.getDate(),
      day: today.toLocaleDateString('en-US', { weekday: 'long' }),
      month: today.toLocaleDateString('en-US', { month: 'short' }),
      year: today.getFullYear()
    };
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return {
      date: tomorrow.getDate(),
      day: tomorrow.toLocaleDateString('en-US', { weekday: 'long' }),
      month: tomorrow.toLocaleDateString('en-US', { month: 'short' }),
      year: tomorrow.getFullYear()
    };
  };

  const today = getCurrentDate();
  const tomorrow = getTomorrowDate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary via-accent to-primary">
      <div className="container mx-auto px-3 sm:px-4 pt-3 sm:pt-4 pb-20">
        {/* Compact Header */}
        {/* <div className="text-center mb-4 sm:mb-6">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-primary to-accent rounded-full"></div>
            <span className="text-primary-foreground font-bold text-lg sm:text-xl">{t('bus.booking_form.title')}</span>
          </div> */}
          
          {/* Compact SLTB Logo */}
          {/* <div className="mb-4">
            <div className="inline-flex items-center justify-center w-24 h-12 sm:w-32 sm:h-16 bg-accent rounded-full mx-auto mb-2">
              <div className="text-accent-foreground font-bold text-xs text-center">
                <div>ශ්‍රී ලංකා</div>
                <div>S.L.T.B</div>
              </div>
            </div>
          </div>
        </div> */}

        {/* Compact Booking Form */}
        <Card className="mx-auto max-w-sm bg-card/95 backdrop-blur-sm shadow-lg">
          <CardContent className="p-4 sm:p-6 space-y-3 sm:space-y-4">
            {/* From Station */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MdLocationOn className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="text-sm font-medium truncate">{t('bus.booking_form.from')}</span>
              </div>
              <Select value={from} onValueChange={setFrom}>
                <SelectTrigger className="h-10 sm:h-12 text-base sm:text-lg min-w-0">
                  <SelectValue placeholder={t('bus.booking_form.departure')} />
                </SelectTrigger>
                <SelectContent>
                  {busStations.map((station) => (
                    <SelectItem key={station.key} value={station.value} className="whitespace-normal break-words">
                      <span className="block whitespace-normal break-words">{t(`bus.booking_form.stations.${station.key}`)}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleSwapStations}
                className="p-2 rounded-full hover:bg-muted"
              >
                <MdSwapVert className="h-5 w-5" />
              </Button>
            </div>

            {/* To Station */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MdLocationOn className="h-4 w-4 sm:h-5 sm:w-5" />
                <span className="text-sm font-medium">{t('bus.booking_form.to')}</span>
              </div>
              <Select value={to} onValueChange={setTo}>
                <SelectTrigger className="h-10 sm:h-12 text-base sm:text-lg min-w-0">
                  <SelectValue placeholder={t('bus.booking_form.arrival')} />
                </SelectTrigger>
                <SelectContent>
                  {busStations.map((station) => (
                    <SelectItem key={station.key} value={station.value} className="whitespace-normal break-words">
                      <span className="block whitespace-normal break-words">{t(`bus.booking_form.stations.${station.key}`)}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Travel Date */}
            <div className="space-y-2 sm:space-y-3">
              <span className="text-sm font-medium text-muted-foreground truncate">{t('bus.booking_form.travel_date')}</span>
              <div className="flex items-center gap-2">
                <div className="text-3xl sm:text-4xl font-bold text-emergency mr-2">
                  {today.date}
                </div>
                <div className="flex-1">
                  <div className="text-sm text-muted-foreground">{today.day}</div>
                  <div className="text-sm text-muted-foreground">{today.month} {today.year}</div>
                </div>
                <div className="flex flex-col gap-1 sm:gap-2">
                  <Button
                    variant={travelDate === 'today' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setTravelDate('today')}
                    className={`px-3 sm:px-4 text-xs sm:text-sm ${travelDate === 'today' ? 'bg-emergency hover:bg-emergency-hover' : ''}`}
                  >
                    {t('bus.booking_form.today')}
                  </Button>
                  <Button
                    variant={travelDate === 'tomorrow' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setTravelDate('tomorrow')}
                    className={`px-3 sm:px-4 text-xs sm:text-sm ${travelDate === 'tomorrow' ? 'bg-accent hover:bg-accent-hover' : ''}`}
                  >
                    {t('bus.booking_form.tomorrow')}
                  </Button>
                </div>
              </div>
            </div>

            {/* Search Button */}
            <Button
              onClick={handleSearch}
              className="w-full h-12 sm:h-14 text-base sm:text-lg font-semibold bg-warning hover:bg-warning/90 text-warning-foreground"
            >
              {t('bus.booking_form.search_buses')}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}