import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { NWSDBHome } from '@/components/nwsdb/NWSDBHome';
import { NWSDBHistory } from '@/components/nwsdb/NWSDBHistory';
import { NWSDBCalculator } from '@/components/nwsdb/NWSDBCalculator';
import { NWSDBSettings } from '@/components/nwsdb/NWSDBSettings';
import { NWSDBBillDetails } from '@/components/nwsdb/NWSDBBillDetails';
import { NWSDBInterruptions } from '@/components/nwsdb/NWSDBInterruptions';
import { MdWaterDrop, MdHistory, MdCalculate, MdSettings, MdReceipt, MdSchedule } from 'react-icons/md';

export default function NWSDBAccounts() {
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
            <MdWaterDrop className="h-5 w-5 text-primary" />
          </div>
          <h1 className="text-lg font-bold text-foreground">
            {t('bills.nwsdb_title')}
          </h1>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col min-h-0">
          {/* Responsive Tab Navigation */}
          <TabsList className="grid w-full grid-cols-6 mb-2 h-16 p-1">
            <TabsTrigger value="home" className="flex flex-col p-1 h-auto min-h-0 min-w-0">
              <MdWaterDrop className="h-3 w-3 mb-1 flex-shrink-0" />
              <span className="text-[9px] leading-tight text-center truncate w-full">{t('nwsdb.home')}</span>
            </TabsTrigger>
            <TabsTrigger value="history" className="flex flex-col p-1 h-auto min-h-0 min-w-0">
              <MdHistory className="h-3 w-3 mb-1 flex-shrink-0" />
              <span className="text-[9px] leading-tight text-center truncate w-full">{t('nwsdb.history')}</span>
            </TabsTrigger>
            <TabsTrigger value="calculator" className="flex flex-col p-1 h-auto min-h-0 min-w-0">
              <MdCalculate className="h-3 w-3 mb-1 flex-shrink-0" />
              <span className="text-[9px] leading-tight text-center truncate w-full">{t('nwsdb.calculator')}</span>
            </TabsTrigger>
            <TabsTrigger value="details" className="flex flex-col p-1 h-auto min-h-0 min-w-0">
              <MdReceipt className="h-3 w-3 mb-1 flex-shrink-0" />
              <span className="text-[9px] leading-tight text-center truncate w-full">{t('nwsdb.details')}</span>
            </TabsTrigger>
            <TabsTrigger value="interruptions" className="flex flex-col p-1 h-auto min-h-0 min-w-0">
              <MdSchedule className="h-3 w-3 mb-1 flex-shrink-0" />
              <span className="text-[9px] leading-tight text-center truncate w-full">{t('nwsdb.schedule')}</span>
            </TabsTrigger>
            <TabsTrigger value="settings" className="flex flex-col p-1 h-auto min-h-0 min-w-0">
              <MdSettings className="h-3 w-3 mb-1 flex-shrink-0" />
              <span className="text-[9px] leading-tight text-center truncate w-full">{t('nwsdb.settings')}</span>
            </TabsTrigger>
          </TabsList>

          {/* Scrollable Content Area */}
          <div className="flex-1 min-h-0">
            <TabsContent value="home" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <NWSDBHome />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="history" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <NWSDBHistory />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="calculator" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <NWSDBCalculator />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="details" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <NWSDBBillDetails />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="interruptions" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <NWSDBInterruptions />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="settings" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <NWSDBSettings />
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