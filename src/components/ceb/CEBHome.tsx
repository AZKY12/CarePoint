import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { MdElectricBolt, MdMoreVert, MdAttachFile, MdDelete } from 'react-icons/md';
import { toast } from 'sonner';

interface CebAccount {
  id: string;
  accountNumber: string;
  accountName: string;
  address: string;
  balance: number;
  lastBillMonth: string;
  outstandingDate: string;
  monthlyCharge: number;
  otherDebits: number;
  totalPayments: number;
  otherCredits: number;
}

export function CEBHome() {
  const { t } = useTranslation();
  const [showSelfReading, setShowSelfReading] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [meterReading, setMeterReading] = useState('');

  // Mock account data
  const selectedAccount: CebAccount = {
    id: '1',
    accountNumber: '1234567890',
    accountName: 'A.M. AJWATH',
    address: '586C KAFOOR ROAD, SAINTHAMARUTHU-16..',
    balance: 3170.01,
    lastBillMonth: '2025 AUG',
    outstandingDate: '2025-08-07',
    monthlyCharge: 3100.00,
    otherDebits: 79.49,
    totalPayments: 3600.00,
    otherCredits: 0.00
  };

  const notifications = [
    {
      id: 1,
      title: t('ceb.notifications.power_outage_title'),
      message: t('ceb.notifications.power_outage_message'),
      subtitle: t('ceb.notifications.power_outage_subtitle'),
      timestamp: "2025-08-16 11:44:04",
      type: "alert"
    },
    {
      id: 2,
      title: t('ceb.notifications.welcome_title'),
      message: t('ceb.notifications.welcome_message'),
      subtitle: t('ceb.notifications.welcome_subtitle'),
      timestamp: "2025-08-16 11:44:04",
      type: "welcome"
    }
  ];

  const handleSelfReading = () => {
    if (!meterReading.trim()) {
      toast.error(t('ceb.self_reading.enter_reading_error'));
      return;
    }
    toast.success(t('ceb.self_reading.success'));
    setMeterReading('');
    setShowSelfReading(false);
  };

  return (
    <div className="p-4 max-w-md mx-auto space-y-4">
      {/* Notifications Section */}
      <div className="space-y-3">
        {notifications.map((notification) => (
          <Card key={notification.id} className="bg-card shadow-sm border-l-4 border-l-emergency">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <div className="bg-warning/20 rounded-full p-2 flex-shrink-0">
                  <MdElectricBolt className="h-5 w-5 text-warning" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-semibold text-emergency">{notification.title}</h3>
                    <span className="text-xs text-muted-foreground">{notification.timestamp}</span>
                  </div>
                  <h4 className="text-sm font-medium text-foreground mt-1">{notification.message}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{notification.subtitle}</p>
                  {notification.type === 'alert' && (
                     <Button variant="outline" size="sm" className="mt-2 text-emergency border-emergency/30 hover:bg-emergency/10">
                      {t('ceb.account.lodge_complaint')}
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Account Header */}
      <Card className="bg-gradient-to-r from-emergency to-emergency/90 text-emergency-foreground">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h2 className="text-lg font-bold">{selectedAccount.accountName} ({selectedAccount.accountNumber})</h2>
              <p className="text-emergency-foreground/90 text-sm mt-1">{selectedAccount.address}</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAccountMenu(!showAccountMenu)}
              className="text-emergency-foreground hover:bg-emergency-foreground/20"
            >
              <MdMoreVert className="h-5 w-5" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Account Menu */}
      {showAccountMenu && (
        <Card className="bg-card shadow-lg">
          <CardContent className="p-2">
            <Button variant="ghost" className="w-full justify-start text-foreground" size="sm">
              {t('ceb.account.edit_account_name')}
            </Button>
            <Button variant="ghost" className="w-full justify-start text-foreground" size="sm">
              {t('ceb.account.remove_account')}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Self Reading Button */}
      <div>
        <Dialog open={showSelfReading} onOpenChange={setShowSelfReading}>
          <DialogTrigger asChild>
            <Button className="bg-emergency text-emergency-foreground border-0 hover:bg-emergency-hover rounded-full px-6">
              {t('ceb.self_reading.title')}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-center">
                <div className="bg-warning/20 rounded-full p-3 w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                  <MdElectricBolt className="h-8 w-8 text-warning" />
                </div>
                <h3 className="text-emergency font-semibold">{t('ceb.self_reading.account_number', { number: selectedAccount.accountNumber })}</h3>
                <h4 className="text-emergency font-medium mt-2">{t('ceb.self_reading.meter_readings')}</h4>
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted-foreground">{t('ceb.self_reading.reading')}</label>
                <Input
                  value={meterReading}
                  onChange={(e) => setMeterReading(e.target.value)}
                  placeholder={t('ceb.self_reading.enter_reading')}
                  className="mt-1"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-sm font-medium text-emergency">{t('ceb.self_reading.attachments')}</label>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <MdAttachFile className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <MdDelete className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
              <div className="bg-muted p-3 rounded-lg">
                <h5 className="text-emergency font-medium mb-1">{t('ceb.self_reading.note')}</h5>
                <p className="text-emergency text-sm">
                  {t('ceb.self_reading.note_description')}
                </p>
              </div>
              <div className="flex space-x-3">
                <Button variant="outline" onClick={() => setShowSelfReading(false)} className="flex-1">
                  {t('common.cancel')}
                </Button>
                <Button onClick={handleSelfReading} className="flex-1 bg-emergency hover:bg-emergency-hover">
                  {t('ceb.self_reading.send_reading')}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Current Balance Card */}
      <Card className="bg-card border border-border">
        <CardContent className="p-4">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-foreground mb-2">{t('ceb.account.current_balance')}</h3>
            <p className="text-3xl font-bold text-emergency">Rs {selectedAccount.balance.toFixed(2)}</p>
            <p className="text-sm text-muted-foreground mt-1">{t('ceb.account.due_date', { date: selectedAccount.outstandingDate })}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}