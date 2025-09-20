import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MdWaterDrop, MdChevronLeft, MdChevronRight, MdLocationOn, MdSchedule } from 'react-icons/md';

export function NWSDBInterruptions() {
  const { t } = useTranslation();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const monthNames = t('nwsdb.hardcoded_translations.months', { returnObjects: true }) as string[] || ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const daysOfWeek = t('nwsdb.hardcoded_translations.days_short', { returnObjects: true }) as string[] || ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  // Mock interruption data
  const interruptions = {
    "2025-08-21": [
      {
        id: 1,
        title: t('nwsdb.water_supply_interruption'),
        area: t('nwsdb.hardcoded_translations.whole_dehiwala_ratmalana'),
        reason: "RATMALANA-KALUTARA",
        duration: "3 Hours",
        time: "9:00 AM - 12:00 PM",
        status: "scheduled"
      }
    ],
    "2025-08-23": [
      {
        id: 2,
        title: t('nwsdb.maintenance_work'),
        area: "Colombo 03, Kollupitiya",
        reason: "Pipeline Maintenance",
        duration: "4 Hours",
        time: "8:00 AM - 12:00 PM",
        status: "scheduled"
      }
    ]
  };

  const generateCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    return days;
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  const formatDateKey = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const hasInterruption = (date: Date | null) => {
    if (!date) return false;
    const dateKey = formatDateKey(date);
    return interruptions[dateKey as keyof typeof interruptions] !== undefined;
  };

  const getInterruptionsForDate = (date: Date) => {
    const dateKey = formatDateKey(date);
    return interruptions[dateKey as keyof typeof interruptions] || [];
  };

  const isToday = (date: Date | null) => {
    if (!date) return false;
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date: Date | null) => {
    if (!date || !selectedDate) return false;
    return date.toDateString() === selectedDate.toDateString();
  };

  const calendarDays = generateCalendarDays();

  return (
    <div className="space-y-4 p-4">
      {/* Calendar Header */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-base">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigateMonth('prev')}
            >
              <MdChevronLeft className="h-4 w-4" />
            </Button>
            <span>
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigateMonth('next')}
            >
              <MdChevronRight className="h-4 w-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Days of the week */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {daysOfWeek.map((day) => (
              <div key={day} className="text-center text-[10px] sm:text-xs font-medium text-muted-foreground p-1 sm:p-2 break-words">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar days */}
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((date, index) => (
              <button
                key={index}
                onClick={() => date && setSelectedDate(date)}
                className={`
                  aspect-square p-1 text-xs rounded transition-colors relative
                  ${!date ? 'invisible' : ''}
                  ${isToday(date) ? 'bg-primary text-primary-foreground font-bold' : ''}
                  ${isSelected(date) ? 'bg-accent text-accent-foreground' : ''}
                  ${date && !isToday(date) && !isSelected(date) ? 'hover:bg-muted' : ''}
                  ${date && currentDate.getMonth() !== date.getMonth() ? 'text-muted-foreground' : ''}
                `}
              >
                {date && date.getDate()}
                {hasInterruption(date) && (
                  <div className="absolute bottom-0.5 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-destructive rounded-full"></div>
                )}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-destructive rounded-full"></div>
              <span className="text-muted-foreground">{t('nwsdb.interruption_scheduled')}</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span className="text-muted-foreground">{t('nwsdb.today')}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Selected Date Details */}
      {selectedDate && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              {selectedDate.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {getInterruptionsForDate(selectedDate).length > 0 ? (
              <div className="space-y-3">
                {getInterruptionsForDate(selectedDate).map((interruption) => (
                  <div key={interruption.id} className="p-3 border border-destructive/20 bg-destructive/5 rounded-lg">
                    <div className="flex items-start justify-between mb-2 gap-2">
                      <h4 className="font-medium text-destructive text-xs sm:text-sm break-words flex-1">{interruption.title}</h4>
                      <Badge variant="destructive" className="text-[10px] sm:text-xs whitespace-nowrap flex-shrink-0">
                        {interruption.status}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex items-start space-x-2">
                        <MdLocationOn className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground text-xs sm:text-sm break-words overflow-wrap-anywhere">{interruption.area}</span>
                      </div>
                      
                      <div className="flex items-start space-x-2 flex-wrap gap-1">
                        <div className="flex items-center space-x-1">
                          <MdSchedule className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                          <span className="text-muted-foreground text-xs sm:text-sm break-words">{interruption.time}</span>
                        </div>
                        <span className="text-[10px] sm:text-xs bg-muted px-2 py-1 rounded whitespace-nowrap">
                          {interruption.duration}
                        </span>
                      </div>
                      
                      <div className="mt-2 pt-2 border-t border-destructive/20">
                        <p className="text-[10px] sm:text-xs text-muted-foreground break-words overflow-wrap-anywhere">
                          <strong>Reason:</strong> {interruption.reason}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6">
                <MdWaterDrop className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">No water interruptions scheduled for this date</p>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Quick Navigation */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t('nwsdb.upcoming_interruptions')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 bg-muted/50 rounded">
              <div>
                <p className="text-sm font-medium">{t('nwsdb.hardcoded_translations.aug_21_2025')}</p>
                <p className="text-xs text-muted-foreground">{t('nwsdb.hardcoded_translations.dehiwala_ratmalana')}</p>
              </div>
              <Badge variant="destructive" className="text-xs">{t('nwsdb.hardcoded_translations.3_hours')}</Badge>
            </div>
            <div className="flex items-center justify-between p-2 bg-muted/50 rounded">
              <div>
                <p className="text-sm font-medium">{t('nwsdb.hardcoded_translations.aug_23_2025')}</p>
                <p className="text-xs text-muted-foreground">{t('nwsdb.hardcoded_translations.colombo_03')}</p>
              </div>
              <Badge variant="destructive" className="text-xs">{t('nwsdb.hardcoded_translations.4_hours')}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}