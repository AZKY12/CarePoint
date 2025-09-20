import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { BusBookingForm } from '@/components/bus/BusBookingForm';
import { BusBookings } from '@/components/bus/BusBookings';
import { BusScheduleSearch } from '@/components/bus/BusScheduleSearch';
import { BusHelp } from '@/components/bus/BusHelp';
import { BusProfile } from '@/components/bus/BusProfile';
import { BusNotifications } from '@/components/bus/BusNotifications';
import { MdDirectionsBus, MdBookmark, MdSchedule, MdHelp, MdPerson, MdNotifications } from 'react-icons/md';
import { Badge } from '@/components/ui/badge';

export default function BusAccounts() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-2 py-2 max-w-md flex flex-col overflow-hidden">
        {/* Compact Header */}
        <div className="text-center mb-3">
          <div className="bg-primary/10 rounded-full p-2 w-10 h-10 mx-auto mb-2 flex items-center justify-center">
            <MdDirectionsBus className="h-5 w-5 text-primary" />
          </div>
          <h1 className="text-lg font-bold text-foreground">
            {t('bus.title')}
          </h1>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col min-h-0">
          {/* Compact Tab Navigation */}
          <TabsList className="grid w-full grid-cols-6 mb-2 h-14 p-1">
            <TabsTrigger value="home" className="flex flex-col p-1 h-auto min-h-0 min-w-0">
              <MdDirectionsBus className="h-3 w-3 mb-1" />
              <span className="text-[10px] leading-tight truncate">{t('bus.nav.home')}</span>
            </TabsTrigger>
            <TabsTrigger value="bookings" className="flex flex-col p-1 h-auto min-h-0 min-w-0">
              <MdBookmark className="h-3 w-3 mb-1" />
              <span className="text-[10px] leading-tight truncate">{t('bus.nav.bookings')}</span>
            </TabsTrigger>
            <TabsTrigger value="schedules" className="flex flex-col p-1 h-auto min-h-0 min-w-0">
              <MdSchedule className="h-3 w-3 mb-1" />
              <span className="text-[10px] leading-tight truncate">{t('bus.nav.schedules')}</span>
            </TabsTrigger>
            <TabsTrigger value="help" className="flex flex-col p-1 h-auto min-h-0 min-w-0">
              <MdHelp className="h-3 w-3 mb-1" />
              <span className="text-[10px] leading-tight truncate">{t('bus.nav.help')}</span>
            </TabsTrigger>
            <TabsTrigger value="profile" className="flex flex-col p-1 h-auto min-h-0 min-w-0">
              <MdPerson className="h-3 w-3 mb-1" />
              <span className="text-[10px] leading-tight truncate">{t('bus.nav.profile')}</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex flex-col p-1 h-auto min-h-0 min-w-0 relative">
              <MdNotifications className="h-3 w-3 mb-1" />
              <span className="text-[10px] leading-tight truncate">{t('bus.nav.alerts')}</span>
              <Badge className="absolute -top-1 -right-1 h-3 w-3 p-0 text-[6px] bg-emergency text-emergency-foreground flex items-center justify-center">3</Badge>
            </TabsTrigger>
          </TabsList>

          {/* Scrollable Content Area */}
          <div className="flex-1 min-h-0">
            <TabsContent value="home" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <BusBookingForm />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="bookings" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <BusBookings />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="schedules" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <BusScheduleSearch />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="help" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <BusHelp />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="profile" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <BusProfile />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="notifications" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <BusNotifications />
              </ScrollArea>
            </TabsContent>
          </div>
        </Tabs>

        {/* Compact Back Button */}
        <div className="mt-2 pt-2 border-t border-border/50">
          <button
            onClick={() => navigate('/')}
            className="w-full py-1.5 text-muted-foreground hover:text-primary transition-colors text-xs"
          >
            {t('common.back')}
          </button>
        </div>
      </main>
    </div>
  );
}