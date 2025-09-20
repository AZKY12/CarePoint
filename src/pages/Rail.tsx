import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { MdTrain, MdInfo, MdDirectionsBus } from 'react-icons/md';
import { GeneralPassengerBooking } from '@/components/rail/GeneralPassengerBooking';
import { WarrantPassengerBooking } from '@/components/rail/WarrantPassengerBooking';
import { PensionWarrantBooking } from '@/components/rail/PensionWarrantBooking';
import { TermsModal } from '@/components/rail/TermsModal';

export default function Rail() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState('general');
  const [showTerms, setShowTerms] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Header Section */}
        <div className="text-center mb-6">
          <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-3 flex items-center justify-center">
            <MdTrain className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            {t('transport.rail_title')}
          </h1>
          <p className="text-muted-foreground">
            {t('rail.railway_description')}
          </p>
        </div>

        {/* Important Notice */}
        <Alert className="mb-6">
          <MdInfo className="h-4 w-4" />
          <AlertDescription>
            {t('rail.important_notice')}
          </AlertDescription>
        </Alert>

        {/* Booking Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MdTrain className="h-5 w-5" />
              {t('rail.book_seat')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="general">{t('rail.general_passenger')}</TabsTrigger>
                <TabsTrigger value="warrant">{t('rail.warrant_passenger')}</TabsTrigger>
                <TabsTrigger value="pension">{t('rail.pension_warrant')}</TabsTrigger>
              </TabsList>
              
              <TabsContent value="general" className="space-y-4">
                <GeneralPassengerBooking />
              </TabsContent>
              
              <TabsContent value="warrant" className="space-y-4">
                <WarrantPassengerBooking />
              </TabsContent>
              
              <TabsContent value="pension" className="space-y-4">
                <PensionWarrantBooking />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Government Circulars Section */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>{t('rail.government_circulars')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              variant="outline" 
              className="w-full justify-start text-left h-auto py-3"
              onClick={() => setShowTerms(true)}
            >
              <div>
                <div className="font-medium">{t('rail.establishment_code_xiii')}</div>
                <div className="text-sm text-muted-foreground">{t('rail.establishment_code_xiii_desc')}</div>
              </div>
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full justify-start text-left h-auto py-3"
              onClick={() => setShowTerms(true)}
            >
              <div>
                <div className="font-medium">{t('rail.establishment_code_xvi')}</div>
                <div className="text-sm text-muted-foreground">{t('rail.establishment_code_xvi_desc')}</div>
              </div>
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full justify-start text-left h-auto py-3"
              onClick={() => setShowTerms(true)}
            >
              <div>
                <div className="font-medium">{t('rail.circular_amendments')}</div>
                <div className="text-sm text-muted-foreground">{t('rail.circular_amendments_desc')}</div>
              </div>
            </Button>

            <Button 
              variant="outline" 
              className="w-full justify-start text-left h-auto py-3"
            >
              <div>
                <div className="font-medium">{t('rail.terms_conditions')}</div>
                <div className="text-sm text-muted-foreground">{t('rail.terms_conditions_desc')}</div>
              </div>
            </Button>

            <Button 
              variant="outline" 
              className="w-full justify-start text-left h-auto py-3"
            >
              <div>
                <div className="font-medium">{t('rail.guidelines')}</div>
                <div className="text-sm text-muted-foreground">{t('rail.guidelines_desc')}</div>
              </div>
            </Button>
          </CardContent>
        </Card>

        {/* Quick Links */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <Button 
            variant="outline" 
            onClick={() => navigate('/bookings')}
            className="h-16 flex flex-col items-center justify-center"
          >
            <MdTrain className="h-6 w-6 mb-1" />
            <span className="text-sm">{t('rail.my_bookings')}</span>
          </Button>
          
          <Button 
            variant="outline" 
            onClick={() => navigate('/bus')}
            className="h-16 flex flex-col items-center justify-center"
          >
            <MdDirectionsBus className="h-6 w-6 mb-1" />
            <span className="text-sm">{t('rail.bus_booking')}</span>
          </Button>
        </div>

        {/* Back Button */}
        <div className="mt-6">
          <Button
            variant="outline"
            onClick={() => navigate('/')}
            className="w-full"
          >
            {t('common.back')}
          </Button>
        </div>
      </main>

      {/* Terms Modal */}
      <TermsModal open={showTerms} onOpenChange={setShowTerms} />
    </div>
  );
}