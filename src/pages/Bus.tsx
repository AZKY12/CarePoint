import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { BusLoadingScreen } from '@/components/ui/BusLoadingScreen';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { MdHome, MdBookmark, MdSchedule, MdHelp, MdPerson, MdNotifications } from 'react-icons/md';
import { BusBookingForm } from '@/components/bus/BusBookingForm';
import { BusScheduleSearch } from '@/components/bus/BusScheduleSearch';
import { BusProfile } from '@/components/bus/BusProfile';
import { BusHelp } from '@/components/bus/BusHelp';
import { BusBookings } from '@/components/bus/BusBookings';
import { BusNotifications } from '@/components/bus/BusNotifications';

export default function Bus() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [showLoading, setShowLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('home');

  const handleLoadingComplete = () => {
    setShowLoading(false);
  };

  if (showLoading) {
    return <BusLoadingScreen onComplete={handleLoadingComplete} duration={4000} />;
  }

  return (
    <div className="h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 overflow-hidden">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
          <div className="flex-1 overflow-auto">
            <TabsContent value="home" className="mt-0 h-full">
              <BusBookingForm />
            </TabsContent>
            
            <TabsContent value="bookings" className="mt-0 h-full">
              <BusBookings />
            </TabsContent>
            
            <TabsContent value="schedules" className="mt-0 h-full">
              <BusScheduleSearch />
            </TabsContent>
            
            <TabsContent value="help" className="mt-0 h-full">
              <BusHelp />
            </TabsContent>
            
            <TabsContent value="profile" className="mt-0 h-full">
              <BusProfile />
            </TabsContent>

            <TabsContent value="notifications" className="mt-0 h-full">
              <BusNotifications />
            </TabsContent>
          </div>

          {/* Bottom Navigation */}
          <div className="bg-primary text-primary-foreground p-1 safe-area-bottom">
            <TabsList className="grid w-full grid-cols-6 bg-primary/20 border-0 gap-1 p-1">
              <TabsTrigger 
                value="home" 
                className="min-w-0 w-full flex flex-col items-center justify-center p-2 h-auto min-h-[56px] text-center data-[state=active]:bg-primary-foreground/20 data-[state=active]:text-primary-foreground text-primary-foreground/70"
              >
                <MdHome className="h-4 w-4 mb-1 flex-shrink-0" />
                <span className="text-xs leading-tight font-medium break-words whitespace-normal text-center line-clamp-2">{t('bus.nav.home')}</span>
              </TabsTrigger>
              
              <TabsTrigger 
                value="bookings"
                className="min-w-0 w-full flex flex-col items-center justify-center p-2 h-auto min-h-[56px] text-center data-[state=active]:bg-primary-foreground/20 data-[state=active]:text-primary-foreground text-primary-foreground/70"
              >
                <MdBookmark className="h-4 w-4 mb-1 flex-shrink-0" />
                <span className="text-xs leading-tight font-medium break-words whitespace-normal text-center line-clamp-2">{t('bus.nav.bookings')}</span>
              </TabsTrigger>
              
              <TabsTrigger 
                value="schedules"
                className="min-w-0 w-full flex flex-col items-center justify-center p-2 h-auto min-h-[56px] text-center data-[state=active]:bg-primary-foreground/20 data-[state=active]:text-primary-foreground text-primary-foreground/70"
              >
                <MdSchedule className="h-4 w-4 mb-1 flex-shrink-0" />
                <span className="text-xs leading-tight font-medium break-words whitespace-normal text-center line-clamp-2">{t('bus.nav.schedules')}</span>
              </TabsTrigger>
              
              <TabsTrigger 
                value="help"
                className="min-w-0 w-full flex flex-col items-center justify-center p-2 h-auto min-h-[56px] text-center data-[state=active]:bg-primary-foreground/20 data-[state=active]:text-primary-foreground text-primary-foreground/70"
              >
                <MdHelp className="h-4 w-4 mb-1 flex-shrink-0" />
                <span className="text-xs leading-tight font-medium break-words whitespace-normal text-center line-clamp-2">{t('bus.nav.help')}</span>
              </TabsTrigger>
              
              <TabsTrigger 
                value="profile"
                className="min-w-0 w-full flex flex-col items-center justify-center p-2 h-auto min-h-[56px] text-center data-[state=active]:bg-primary-foreground/20 data-[state=active]:text-primary-foreground text-primary-foreground/70"
              >
                <MdPerson className="h-4 w-4 mb-1 flex-shrink-0" />
                <span className="text-xs leading-tight font-medium break-words whitespace-normal text-center line-clamp-2">{t('bus.nav.profile')}</span>
              </TabsTrigger>

              <TabsTrigger 
                value="notifications"
                className="min-w-0 w-full flex flex-col items-center justify-center p-2 h-auto min-h-[56px] text-center data-[state=active]:bg-primary-foreground/20 data-[state=active]:text-primary-foreground text-primary-foreground/70"
              >
                <div className="relative">
                  <MdNotifications className="h-4 w-4 mb-1 flex-shrink-0" />
                  <Badge className="absolute -top-1.5 -right-1.5 h-3 w-3 p-0 text-[8px] bg-emergency text-emergency-foreground flex items-center justify-center">
                    3
                  </Badge>
                </div>
                <span className="text-xs leading-tight font-medium break-words whitespace-normal text-center line-clamp-2">{t('bus.nav.alerts')}</span>
              </TabsTrigger>
            </TabsList>
          </div>
        </Tabs>
      </main>
    </div>
  );
}