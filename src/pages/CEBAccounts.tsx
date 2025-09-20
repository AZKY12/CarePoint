import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MdHome, MdError, MdMap, MdCalendarToday, MdPayment, MdPerson, MdElectricBolt } from 'react-icons/md';
import { CEBHome } from '@/components/ceb/CEBHome';
import { CEBComplaints } from '@/components/ceb/CEBComplaints';
import { CEBOutageMap } from '@/components/ceb/CEBOutageMap';
import { CEBInterruptionCalendar } from '@/components/ceb/CEBInterruptionCalendar';
import { CEBBillPayment } from '@/components/ceb/CEBBillPayment';
import { CEBProfile } from '@/components/ceb/CEBProfile';

export default function CEBAccounts() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-2 py-2 max-w-md flex flex-col overflow-hidden">
        {/* Enhanced Header */}
        <div className="text-center mb-4">
          <div className="bg-emergency/10 rounded-full p-3 w-12 h-12 mx-auto mb-3 flex items-center justify-center">
            <MdElectricBolt className="h-6 w-6 text-emergency" />
          </div>
          <h1 className="text-xl font-bold text-foreground mb-1">
            {t('bills.ceb_title')}
          </h1>
          <p className="text-sm text-muted-foreground">
            {t('home.electricity_desc')}
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col min-h-0">
          {/* Enhanced Tab Navigation */}
          <TabsList className="grid w-full grid-cols-3 sm:grid-cols-4 md:grid-cols-6 mb-3 h-auto p-1 gap-1">
            <TabsTrigger value="home" className="min-w-0 w-full flex flex-col items-center justify-center p-2 h-auto min-h-[56px] text-center">
              <MdHome className="h-4 w-4 mb-1 flex-shrink-0" />
              <span className="text-xs leading-tight font-medium break-words whitespace-normal text-center line-clamp-2">{t('ceb.home')}</span>
            </TabsTrigger>
            <TabsTrigger value="complaints" className="min-w-0 w-full flex flex-col items-center justify-center p-2 h-auto min-h-[56px] text-center">
              <MdError className="h-4 w-4 mb-1 flex-shrink-0" />
              <span className="text-xs leading-tight font-medium break-words whitespace-normal text-center line-clamp-2">{t('ceb.complaints')}</span>
            </TabsTrigger>
            <TabsTrigger value="outage" className="min-w-0 w-full flex flex-col items-center justify-center p-2 h-auto min-h-[56px] text-center">
              <MdMap className="h-4 w-4 mb-1 flex-shrink-0" />
              <span className="text-xs leading-tight font-medium break-words whitespace-normal text-center line-clamp-2">{t('ceb.outage_map')}</span>
            </TabsTrigger>
            <TabsTrigger value="calendar" className="min-w-0 w-full flex flex-col items-center justify-center p-2 h-auto min-h-[56px] text-center">
              <MdCalendarToday className="h-4 w-4 mb-1 flex-shrink-0" />
              <span className="text-xs leading-tight font-medium break-words whitespace-normal text-center line-clamp-2">{t('ceb.calendar')}</span>
            </TabsTrigger>
            <TabsTrigger value="payment" className="min-w-0 w-full flex flex-col items-center justify-center p-2 h-auto min-h-[56px] text-center">
              <MdPayment className="h-4 w-4 mb-1 flex-shrink-0" />
              <span className="text-xs leading-tight font-medium break-words whitespace-normal text-center line-clamp-2">{t('ceb.bill_payment')}</span>
            </TabsTrigger>
            <TabsTrigger value="profile" className="min-w-0 w-full flex flex-col items-center justify-center p-2 h-auto min-h-[56px] text-center">
              <MdPerson className="h-4 w-4 mb-1 flex-shrink-0" />
              <span className="text-xs leading-tight font-medium break-words whitespace-normal text-center line-clamp-2">{t('ceb.my_profile')}</span>
            </TabsTrigger>
          </TabsList>

          {/* Scrollable Content Area */}
          <div className="flex-1 min-h-0">
            <TabsContent value="home" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <CEBHome />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="complaints" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <CEBComplaints />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="outage" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <CEBOutageMap />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="calendar" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <CEBInterruptionCalendar />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="payment" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <CEBBillPayment />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="profile" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <CEBProfile />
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