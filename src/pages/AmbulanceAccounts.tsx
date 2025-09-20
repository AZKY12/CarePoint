import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AmbulanceHome } from '@/components/ambulance/AmbulanceHome';
import { AmbulanceRegistration } from '@/components/ambulance/AmbulanceRegistration';
import { AmbulanceCalling } from '@/components/ambulance/AmbulanceCalling';
import { AmbulanceEnroute } from '@/components/ambulance/AmbulanceEnroute';
import { MdLocalHospital, MdPerson, MdPhone, MdDirections } from 'react-icons/md';

export default function AmbulanceAccounts() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('home');

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam && ['home', 'register', 'calling', 'enroute'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  return (
    <div className="h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-2 py-2 max-w-md flex flex-col overflow-hidden">
        {/* Compact Header */}
        <div className="text-center mb-3">
          <div className="bg-emergency/10 rounded-full p-2 w-10 h-10 mx-auto mb-2 flex items-center justify-center">
            <MdLocalHospital className="h-5 w-5 text-emergency" />
          </div>
          <h1 className="text-lg font-bold text-foreground">
            {t('ambulance.emergency_header')}
          </h1>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col min-h-0">
          {/* Compact Tab Navigation */}
          <TabsList className="grid w-full grid-cols-4 mb-2 h-14 p-1">
            <TabsTrigger value="home" className="flex flex-col p-1 h-auto min-h-0">
              <MdLocalHospital className="h-3 w-3 mb-1" />
              <span className="text-[10px] leading-none">Home</span>
            </TabsTrigger>
            <TabsTrigger value="register" className="flex flex-col p-1 h-auto min-h-0">
              <MdPerson className="h-3 w-3 mb-1" />
              <span className="text-[10px] leading-none">Profile</span>
            </TabsTrigger>
            <TabsTrigger value="calling" className="flex flex-col p-1 h-auto min-h-0">
              <MdPhone className="h-3 w-3 mb-1" />
              <span className="text-[10px] leading-none">Call</span>
            </TabsTrigger>
            <TabsTrigger value="enroute" className="flex flex-col p-1 h-auto min-h-0">
              <MdDirections className="h-3 w-3 mb-1" />
              <span className="text-[10px] leading-none">Status</span>
            </TabsTrigger>
          </TabsList>

          {/* Scrollable Content Area */}
          <div className="flex-1 min-h-0">
            <TabsContent value="home" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <AmbulanceHome onTabChange={setActiveTab} />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="register" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <AmbulanceRegistration onTabChange={setActiveTab} />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="calling" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <AmbulanceCalling onTabChange={setActiveTab} />
              </ScrollArea>
            </TabsContent>

            <TabsContent value="enroute" className="mt-0 h-full">
              <ScrollArea className="h-full">
                <AmbulanceEnroute onTabChange={setActiveTab} />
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