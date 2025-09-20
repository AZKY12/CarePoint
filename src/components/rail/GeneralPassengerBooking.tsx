import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from "sonner";
import { CalendarIcon, SearchIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { searchTrains, createBooking } from '@/api/mockApi';
import { TrainResults } from './TrainResults';

const stations = [
  'Colombo Fort', 'Maradana', 'Dematagoda', 'Kelaniya', 'Hunupitiya', 'Endagama',
  'Ragama', 'Gampaha', 'Daraluwa', 'Bemmulla', 'Magelegoda', 'Heendeniya-Pattigoda',
  'Kochchikade', 'Alawathupitiya', 'Bulugahagoda', 'Mirigama', 'Wijayarajadahana',
  'Botale', 'Ambepussa', 'Yatagama', 'Bujjomuwa', 'Alawwa', 'Walakumbura',
  'Polgahawela', 'Rambukkana', 'Kadigamuwa', 'Gangoda', 'Ihalakotte', 'Gelioya',
  'Gampola', 'Nawalapitiya', 'Inguruoya', 'Galaboda', 'Hatton', 'Kotagala',
  'Watawala', 'Rozella', 'Nanu-Oya', 'Pattipola', 'Ohiya', 'Idalgashinna',
  'Haputale', 'Diyatalawa', 'Bandarawela', 'Kinigama', 'Heeloya', 'Kitalella',
  'Ella', 'Demodara', 'Uduwara', 'Haliela', 'Badulla', 'Kandy'
];

interface TrainSearchForm {
  from: string;
  to: string;
  date: Date | undefined;
  passengers: number;
  class: string;
}

export function GeneralPassengerBooking() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchForm, setSearchForm] = useState<TrainSearchForm>({
    from: '',
    to: '',
    date: undefined,
    passengers: 1,
    class: '2nd'
  });
  const [trains, setTrains] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = async () => {
    if (!searchForm.from || !searchForm.to || !searchForm.date) {
      toast.error(t('rail.errors.fill_required_fields'));
      return;
    }

    setLoading(true);
    try {
      const results = await searchTrains(
        searchForm.from,
        searchForm.to,
        searchForm.date.toISOString()
      );
      setTrains(results);
      setShowResults(true);
      if (results.length === 0) {
        toast.info(t('rail.info.no_trains_found'));
      }
    } catch (error) {
      toast.error(t('rail.errors.failed_to_search'));
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (train: any, seatNumber: string) => {
    try {
      const booking = await createBooking('rail', {
        ...searchForm,
        train,
        seatNumber,
        passengerType: 'general'
      });
      
      toast.success(t('rail.success.booking_created'));
      navigate('/bookings');
    } catch (error) {
      toast.error(t('rail.errors.failed_to_create_booking'));
    }
  };

  if (showResults) {
    return (
      <TrainResults
        trains={trains}
        searchForm={searchForm}
        onBack={() => setShowResults(false)}
        onBook={handleBooking}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* From Station */}
        <div className="space-y-2">
          <Label htmlFor="from">{t('transport.from')} *</Label>
          <Select value={searchForm.from} onValueChange={(value) => setSearchForm(prev => ({ ...prev, from: value }))}>
            <SelectTrigger>
              <SelectValue placeholder={t('rail.choose_station')} />
            </SelectTrigger>
            <SelectContent>
              {stations.map((station) => (
                <SelectItem key={station} value={station}>
                  {station}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* To Station */}
        <div className="space-y-2">
          <Label htmlFor="to">{t('transport.to')} *</Label>
          <Select value={searchForm.to} onValueChange={(value) => setSearchForm(prev => ({ ...prev, to: value }))}>
            <SelectTrigger>
              <SelectValue placeholder={t('rail.choose_station')} />
            </SelectTrigger>
            <SelectContent>
              {stations.map((station) => (
                <SelectItem key={station} value={station}>
                  {station}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Date */}
        <div className="space-y-2">
          <Label>{t('transport.date')} *</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !searchForm.date && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {searchForm.date ? format(searchForm.date, "PPP") : t('rail.select_date')}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={searchForm.date}
                onSelect={(date) => setSearchForm(prev => ({ ...prev, date }))}
                disabled={(date) => date < new Date()}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* Passengers */}
        <div className="space-y-2">
          <Label htmlFor="passengers" className="text-xs sm:text-sm">{t('rail.passengers.no_of_passengers')} *</Label>
          <Select 
            value={searchForm.passengers.toString()} 
            onValueChange={(value) => setSearchForm(prev => ({ ...prev, passengers: parseInt(value) }))}
          >
            <SelectTrigger className="text-xs sm:text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[1,2,3,4,5,6].map((num) => (
                <SelectItem key={num} value={num.toString()} className="text-xs sm:text-sm">
                  {num} {num === 1 ? t('rail.passengers.passenger') : t('rail.passengers.passengers')}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Class */}
        <div className="space-y-2">
          <Label htmlFor="class" className="text-xs sm:text-sm">{t('rail.class.class_type')}</Label>
          <Select value={searchForm.class} onValueChange={(value) => setSearchForm(prev => ({ ...prev, class: value }))}>
            <SelectTrigger className="text-xs sm:text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1st">{t('rail.class.first')}</SelectItem>
              <SelectItem value="2nd">{t('rail.class.second')}</SelectItem>
              <SelectItem value="3rd">{t('rail.class.third')}</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Search Button */}
      <Button 
        onClick={handleSearch} 
        disabled={loading}
        className="w-full text-xs sm:text-sm"
        size="lg"
      >
        <SearchIcon className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
        {loading ? t('rail.actions.searching') : t('rail.actions.search_trains')}
      </Button>
    </div>
  );
}