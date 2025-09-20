import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from "sonner";
import { SearchIcon, InfoIcon } from 'lucide-react';

interface PensionForm {
  pensionerTripId: string;
  nicNumber: string;
}

export function PensionWarrantBooking() {
  const { t } = useTranslation();
  const [form, setForm] = useState<PensionForm>({
    pensionerTripId: '',
    nicNumber: ''
  });

  const [verifyStatus, setVerifyStatus] = useState<'idle' | 'verifying' | 'verified' | 'failed'>('idle');

  const handleVerify = async () => {
    if (!form.pensionerTripId || !form.nicNumber) {
      toast.error(t('rail.errors.fill_both_fields'));
      return;
    }

    setVerifyStatus('verifying');
    
    // Simulate verification process
    setTimeout(() => {
      // Simulate random success/failure for demo
      const isValid = Math.random() > 0.3; // 70% success rate
      
      if (isValid) {
        setVerifyStatus('verified');
        toast.success(t('rail.success.pension_verified'));
      } else {
        setVerifyStatus('failed');
        toast.error(t('rail.errors.invalid_pension_info'));
      }
    }, 2000);
  };

  const handleReset = () => {
    setForm({
      pensionerTripId: '',
      nicNumber: ''
    });
    setVerifyStatus('idle');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm sm:text-base">
            <InfoIcon className="h-4 w-4 sm:h-5 sm:w-5" />
            {t('rail.pension.pension_warrant_info')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="pensionerTripId" className="text-xs sm:text-sm break-words">
                {t('rail.pension.pensioner_trip_id')} *
                <InfoIcon className="inline h-3 w-3 ml-1 text-muted-foreground" />
              </Label>
              <Input
                id="pensionerTripId"
                placeholder={t('rail.pension.pensioner_trip_id')}
                value={form.pensionerTripId}
                onChange={(e) => setForm(prev => ({ ...prev, pensionerTripId: e.target.value }))}
                disabled={verifyStatus === 'verified'}
                className="text-xs sm:text-sm"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="nicNumber" className="text-xs sm:text-sm break-words">
                {t('rail.pension.nic_pension_holder')} *
                <InfoIcon className="inline h-3 w-3 ml-1 text-muted-foreground" />
              </Label>
              <Input
                id="nicNumber"
                placeholder={t('rail.pension.nic_number')}
                value={form.nicNumber}
                onChange={(e) => setForm(prev => ({ ...prev, nicNumber: e.target.value }))}
                disabled={verifyStatus === 'verified'}
                className="text-xs sm:text-sm"
              />
            </div>
          </div>

          {/* Status Display */}
          {verifyStatus === 'verified' && (
            <div className="p-3 sm:p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="default" className="bg-green-100 text-green-800 text-xs">
                  ✓ {t('rail.actions.verified')}
                </Badge>
                <span className="text-xs sm:text-sm font-medium text-green-800">
                  {t('rail.success.pension_warrant_verified')}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-green-700">
                {t('rail.success.pension_warrant_proceed')}
              </p>
            </div>
          )}

          {verifyStatus === 'failed' && (
            <div className="p-3 sm:p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="destructive" className="text-xs">
                  ✗ {t('rail.errors.verification_failed')}
                </Badge>
                <span className="text-xs sm:text-sm font-medium text-red-800">
                  {t('rail.errors.invalid_information')}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-red-700">
                {t('rail.errors.pension_warrant_not_verified')}
              </p>
            </div>
          )}

          {/* Information Note */}
          <div className="p-3 sm:p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2 text-xs sm:text-sm">{t('rail.pension.important_info')}</h4>
            <ul className="text-xs sm:text-sm text-blue-800 space-y-1">
              <li>• {t('rail.pension.info_items.benefits')}</li>
              <li>• {t('rail.pension.info_items.trip_id')}</li>
              <li>• {t('rail.pension.info_items.nic_match')}</li>
              <li>• {t('rail.pension.info_items.verification_required')}</li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            {verifyStatus !== 'verified' ? (
              <>
                <Button 
                  onClick={handleVerify} 
                  disabled={verifyStatus === 'verifying' || !form.pensionerTripId || !form.nicNumber}
                  className="flex-1 text-xs sm:text-sm"
                  size="lg"
                >
                  {verifyStatus === 'verifying' ? t('rail.actions.verifying') : t('rail.actions.verify')}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={handleReset}
                  className="flex-1 text-xs sm:text-sm"
                  size="lg"
                >
                  {t('rail.actions.reset')}
                </Button>
              </>
            ) : (
              <>
                <Button 
                  className="flex-1 text-xs sm:text-sm"
                  size="lg"
                  onClick={() => toast.success(t('rail.success.proceeding_to_journey'))}
                >
                  <SearchIcon className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                  {t('rail.actions.continue_to_booking')}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={handleReset}
                  className="flex-1 text-xs sm:text-sm"
                  size="lg"
                >
                  {t('rail.actions.start_over')}
                </Button>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Help Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">{t('rail.help.need_help')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <p className="text-xs sm:text-sm text-muted-foreground">
              {t('rail.help.pension_trouble')}
            </p>
            <ul className="text-xs sm:text-sm space-y-1 text-muted-foreground">
              <li>• {t('rail.help.contact_pensions_dept')}</li>
              <li>• {t('rail.help.email_pensions')}</li>
              <li>• {t('rail.help.visit_secretariat')}</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}