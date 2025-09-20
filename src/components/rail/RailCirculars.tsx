import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { TermsModal } from './TermsModal';
import { MdGavel, MdDescription } from 'react-icons/md';

export function RailCirculars() {
  const { t } = useTranslation();
  const [showTerms, setShowTerms] = useState(false);

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <MdGavel className="h-5 w-5 text-primary" />
            {t('rail.government_circulars')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Official government circulars and regulations for railway services.
          </p>
        </CardContent>
      </Card>

      {/* Circulars List */}
      <div className="space-y-3">
        <Button 
          variant="outline" 
          className="w-full justify-start text-left h-auto py-4"
          onClick={() => setShowTerms(true)}
        >
          <div className="flex items-start gap-3">
            <MdDescription className="h-5 w-5 text-primary mt-0.5" />
            <div>
              <div className="font-medium text-sm">{t('rail.establishment_code_xiii')}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {t('rail.establishment_code_xiii_desc')}
              </div>
            </div>
          </div>
        </Button>
        
        <Button 
          variant="outline" 
          className="w-full justify-start text-left h-auto py-4"
          onClick={() => setShowTerms(true)}
        >
          <div className="flex items-start gap-3">
            <MdDescription className="h-5 w-5 text-primary mt-0.5" />
            <div>
              <div className="font-medium text-sm">{t('rail.establishment_code_xvi')}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {t('rail.establishment_code_xvi_desc')}
              </div>
            </div>
          </div>
        </Button>
        
        <Button 
          variant="outline" 
          className="w-full justify-start text-left h-auto py-4"
          onClick={() => setShowTerms(true)}
        >
          <div className="flex items-start gap-3">
            <MdDescription className="h-5 w-5 text-primary mt-0.5" />
            <div>
              <div className="font-medium text-sm">{t('rail.circular_amendments')}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {t('rail.circular_amendments_desc')}
              </div>
            </div>
          </div>
        </Button>

        <Button 
          variant="outline" 
          className="w-full justify-start text-left h-auto py-4"
        >
          <div className="flex items-start gap-3">
            <MdDescription className="h-5 w-5 text-primary mt-0.5" />
            <div>
              <div className="font-medium text-sm">{t('rail.terms_conditions')}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {t('rail.terms_conditions_desc')}
              </div>
            </div>
          </div>
        </Button>

        <Button 
          variant="outline" 
          className="w-full justify-start text-left h-auto py-4"
        >
          <div className="flex items-start gap-3">
            <MdDescription className="h-5 w-5 text-primary mt-0.5" />
            <div>
              <div className="font-medium text-sm">{t('rail.guidelines')}</div>
              <div className="text-xs text-muted-foreground mt-1">
                {t('rail.guidelines_desc')}
              </div>
            </div>
          </div>
        </Button>
      </div>

      {/* Terms Modal */}
      <TermsModal open={showTerms} onOpenChange={setShowTerms} />
    </div>
  );
}