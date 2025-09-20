import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function CEBInterruptionCalendar() {
  const { t } = useTranslation();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(16); // Aug 16 as shown in screenshot

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

  // Generate calendar days for current month
  const generateCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - (firstDay.getDay() + 6) % 7);

    const days = [];
    for (let i = 0; i < 42; i++) {
      const day = new Date(startDate);
      day.setDate(startDate.getDate() + i);
      days.push(day);
    }
    return days;
  };

  const calendarDays = generateCalendarDays();

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + (direction === 'next' ? 1 : -1));
    setCurrentDate(newDate);
  };

  const getEventsForDate = (date: number) => {
    // Mock data - in real app this would come from API
    const events: Record<number, string[]> = {
      20: [t('ceb.calendar_events.planned_outage', { time: '9:00 AM - 2:00 PM' })],
      25: [t('ceb.calendar_events.maintenance', { time: '10:00 AM - 12:00 PM' })],
    };
    return events[date] || [];
  };

  return (
    <div className="p-4 max-w-md mx-auto space-y-4">
      {/* Calendar Header */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="sm" onClick={() => navigateMonth('prev')}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <CardTitle className="text-lg font-semibold">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => navigateMonth('next')}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Calendar Grid */}
      <Card>
        <CardContent className="p-4">
          {/* Calendar Header - Days of Week */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {daysOfWeek.map((day, index) => (
              <div 
                key={index} 
                className="h-8 flex items-center justify-center bg-emergency text-emergency-foreground text-sm font-medium"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7 gap-1">
            {calendarDays.map((day, index) => {
              const isCurrentMonth = day.getMonth() === currentDate.getMonth();
              const dayNumber = day.getDate();
              const isSelected = isCurrentMonth && dayNumber === selectedDate;
              const hasEvents = isCurrentMonth && getEventsForDate(dayNumber).length > 0;

              return (
                <Button
                  key={index}
                  variant="ghost"
                  className={`h-10 p-0 text-sm relative ${
                    !isCurrentMonth 
                      ? 'text-muted-foreground opacity-50' 
                      : isSelected 
                        ? 'bg-emergency text-emergency-foreground' 
                        : hasEvents 
                          ? 'bg-warning/20 text-warning' 
                          : 'hover:bg-muted'
                  }`}
                  onClick={() => isCurrentMonth && setSelectedDate(dayNumber)}
                >
                  {dayNumber}
                  {hasEvents && (
                    <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-warning rounded-full" />
                  )}
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Selected Date Events */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center">
            <div className="bg-emergency text-emergency-foreground rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
              {selectedDate}
            </div>
            <div className="text-sm text-muted-foreground">
              {daysOfWeek[new Date(currentDate.getFullYear(), currentDate.getMonth(), selectedDate).getDay()]}
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          {getEventsForDate(selectedDate).length > 0 ? (
            <div className="space-y-2">
              {getEventsForDate(selectedDate).map((event, index) => (
                <div key={index} className="p-3 bg-warning/10 rounded-lg">
                  <p className="text-sm font-medium text-warning">{event}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">{t('ceb.calendar_events.no_events')}</p>
          )}
        </CardContent>
      </Card>

      {/* Quick Navigation */}
      <div className="grid grid-cols-4 gap-2">
        {[17, 18, 19, 20].map((date) => (
          <Card key={date} className="cursor-pointer hover:bg-muted/50">
            <CardContent className="p-2 text-center">
              <div className="text-lg font-bold text-muted-foreground">{date}</div>
              <div className="text-xs text-muted-foreground">
                {['Sun', 'Mon', 'Tue', 'Wed'][date - 17]}
              </div>
              <div className="text-xs text-center">
                {getEventsForDate(date).length > 0 ? (
                  <span className="text-warning">Events</span>
                ) : (
                  <span className="text-muted-foreground">{t('ceb.calendar_events.no_events')}</span>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}