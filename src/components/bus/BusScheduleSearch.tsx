import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MdLocationOn, MdAccessTime, MdDirectionsBus } from 'react-icons/md';
import { toast } from 'sonner';

export function BusScheduleSearch() {
  const { t } = useTranslation();
  const [searchForm, setSearchForm] = useState({
    from: '',
    to: '',
    startTime: '',
    endTime: '',
    busType: 'any'
  });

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
    { key: 'batticaloa', value: 'Batticaloa' }
  ];

  const timeSlots = [
    { key: '05_00', value: '05:00 AM' },
    { key: '06_00', value: '06:00 AM' },
    { key: '07_00', value: '07:00 AM' },
    { key: '08_00', value: '08:00 AM' },
    { key: '09_00', value: '09:00 AM' },
    { key: '10_00', value: '10:00 AM' },
    { key: '11_00', value: '11:00 AM' },
    { key: '12_00', value: '12:00 PM' },
    { key: '13_00', value: '01:00 PM' },
    { key: '14_00', value: '02:00 PM' },
    { key: '15_00', value: '03:00 PM' },
    { key: '16_00', value: '04:00 PM' },
    { key: '17_00', value: '05:00 PM' },
    { key: '18_00', value: '06:00 PM' },
    { key: '19_00', value: '07:00 PM' },
    { key: '20_00', value: '08:00 PM' },
    { key: '21_00', value: '09:00 PM' },
    { key: '22_00', value: '10:00 PM' }
  ];

  const busTypes = [
    { key: 'any', value: 'any' },
    { key: 'express', value: 'express' },
    { key: 'semi_express', value: 'semi_express' },
    { key: 'normal', value: 'normal' },
    { key: 'intercity_express', value: 'intercity_express' },
    { key: 'highway_express', value: 'highway_express' },
    { key: 'air_conditioned', value: 'air_conditioned' },
    { key: 'super_luxury', value: 'super_luxury' }
  ];

  const handleSearch = () => {
    if (!searchForm.from || !searchForm.to) {
      toast.error(t('bus.schedules.select_stations'));
      return;
    }
    toast.success(t('bus.schedules.searching'));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary via-accent to-primary">
      {/* Compact Header */}
      <div className="bg-primary text-primary-foreground p-3 sm:p-4">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-primary-foreground/20 rounded-lg flex items-center justify-center">
            <MdDirectionsBus className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <h1 className="text-lg sm:text-xl font-semibold">{t('bus.schedules.title')}</h1>
        </div>
      </div>

      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-6">
        {/* Compact Search Form */}
        <div className="space-y-3 sm:space-y-4">
          {/* From */}
          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-3 sm:p-4">
            <div className="flex items-center gap-3 text-primary-foreground">
              <MdLocationOn className="h-4 w-4 sm:h-5 sm:w-5" />
              <Select value={searchForm.from} onValueChange={(value) => setSearchForm(prev => ({ ...prev, from: value }))}>
                <SelectTrigger className="border-0 bg-transparent text-primary-foreground placeholder:text-primary-foreground/70 text-base sm:text-lg h-auto p-0 min-w-0">
                  <SelectValue placeholder={t('bus.schedules.from')} />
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
          </div>

          {/* To */}
          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-3 sm:p-4">
            <div className="flex items-center gap-3 text-primary-foreground">
              <MdLocationOn className="h-4 w-4 sm:h-5 sm:w-5" />
              <Select value={searchForm.to} onValueChange={(value) => setSearchForm(prev => ({ ...prev, to: value }))}>
                <SelectTrigger className="border-0 bg-transparent text-primary-foreground placeholder:text-primary-foreground/70 text-base sm:text-lg h-auto p-0 min-w-0">
                  <SelectValue placeholder={t('bus.schedules.to')} />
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
          </div>

          {/* Time Selection Row */}
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-3 sm:p-4">
              <div className="flex items-center gap-2 text-primary-foreground">
                <MdAccessTime className="h-4 w-4 sm:h-5 sm:w-5" />
                <Select value={searchForm.startTime} onValueChange={(value) => setSearchForm(prev => ({ ...prev, startTime: value }))}>
                  <SelectTrigger className="border-0 bg-transparent text-primary-foreground placeholder:text-primary-foreground/70 text-sm sm:text-base h-auto p-0 min-w-0">
                    <SelectValue placeholder={t('bus.schedules.start_time')} />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((time) => (
                      <SelectItem key={time.key} value={time.value} className="whitespace-normal">
                        <span className="block whitespace-normal">{t(`bus.schedules.time_slots.${time.key}`)}</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-3 sm:p-4">
              <div className="flex items-center gap-2 text-primary-foreground">
                <MdAccessTime className="h-4 w-4 sm:h-5 sm:w-5" />
                <Select value={searchForm.endTime} onValueChange={(value) => setSearchForm(prev => ({ ...prev, endTime: value }))}>
                  <SelectTrigger className="border-0 bg-transparent text-primary-foreground placeholder:text-primary-foreground/70 text-sm sm:text-base h-auto p-0 min-w-0">
                    <SelectValue placeholder={t('bus.schedules.end_time')} />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((time) => (
                      <SelectItem key={time.key} value={time.value} className="whitespace-normal">
                        <span className="block whitespace-normal">{t(`bus.schedules.time_slots.${time.key}`)}</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Bus Type */}
          <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-3 sm:p-4">
            <div className="flex items-center gap-3 text-primary-foreground">
              <MdDirectionsBus className="h-4 w-4 sm:h-5 sm:w-5" />
              <Select value={searchForm.busType} onValueChange={(value) => setSearchForm(prev => ({ ...prev, busType: value }))}>
                <SelectTrigger className="border-0 bg-transparent text-primary-foreground placeholder:text-primary-foreground/70 text-base sm:text-lg h-auto p-0 min-w-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {busTypes.map((type) => (
                    <SelectItem key={type.key} value={type.value} className="whitespace-normal break-words">
                      <span className="block whitespace-normal break-words">{t(`bus.schedules.bus_types.${type.key}`)}</span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-warning text-warning-foreground p-3 sm:p-4 rounded-lg">
          <p className="text-center font-medium text-sm sm:text-base">
            {t('bus.schedules.info_message')}
          </p>
        </div>

        {/* Search Button */}
        <Button
          onClick={handleSearch}
          className="w-full h-12 sm:h-14 text-base sm:text-lg font-semibold bg-warning hover:bg-warning/90 text-warning-foreground rounded-lg"
        >
          {t('bus.schedules.search_schedules')}
        </Button>
      </div>
    </div>
  );
}