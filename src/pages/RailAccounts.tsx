import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { RailHome } from '@/components/rail/RailHome';
import { GeneralPassengerBooking } from '@/components/rail/GeneralPassengerBooking';
import { WarrantPassengerBooking } from '@/components/rail/WarrantPassengerBooking';
import { PensionWarrantBooking } from '@/components/rail/PensionWarrantBooking';
import { RailCirculars } from '@/components/rail/RailCirculars';
import { RailHelp } from '@/components/rail/RailHelp';
import { MdTrain, MdPerson, MdDescription, MdAccessible, MdGavel, MdHelp } from 'react-icons/md';

export default function RailAccounts() {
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
            <MdTrain className="h-5 w-5 text-primary" />
          </div>
          <h1 className="text-lg font-bold text-foreground">
            {t('transport.rail_title')}
          </h1>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col min-h-0">
          {/* Compact Tab Navigation */}
          <TabsList className="grid w-full grid-cols-6 mb-2 h-14 p-1">
            <TabsTrigger value="home" className="flex flex-col p-1 h-auto min-h-0">
              <MdTrain className="h-3 w-3 mb-1" />
              <span className="text-[10px] leading-none">Home</span>
            </TabsTrigger>
            <TabsTrigger value="general" className="flex flex-col p-1 h-auto min-h-0">
              <MdPerson className="h-3 w-3 mb-1" />
              <span className="text-[10px] leading-none">General</span>
            </TabsTrigger>
            <TabsTrigger value="warrant" className="flex flex-col p-1 h-auto min-h-0">
              <MdDescription className="h-3 w-3 mb-1" />
              <span className="text-[10px] leading-none">Warrant</span>
            </TabsTrigger>
            <TabsTrigger value="pension" className="flex flex-col p-1 h-auto min-h-0">
              <MdAccessible className="h-3 w-3 mb-1" />
              <span className="text-[10px] leading-none">Pension</span>
            </TabsTrigger>
            <TabsTrigger value="circulars" className="flex flex-col p-1 h-auto min-h-0">
              <MdGavel className="h-3 w-3 mb-1" />
              <span className="text-[10px] leading-none">Circulars</span>
            </TabsTrigger>
            <TabsTrigger value="help" className="flex flex-col p-1 h-auto min-h-0">
              <MdHelp className="h-3 w-3 mb-1" />
              <span className="text-[10px] leading-none">Help</span>
            </TabsTrigger>
          </TabsList>

          {/* Scrollable Content Area */}
          <div className="flex-1 min-h-0">
            <TabsContent value="home" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <RailHome />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="general" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <GeneralPassengerBooking />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="warrant" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <WarrantPassengerBooking />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="pension" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <PensionWarrantBooking />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="circulars" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <RailCirculars />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="help" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <RailHelp />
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