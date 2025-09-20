import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

export function CEBBillPayment() {
  const { t } = useTranslation();
  const [selectedAccount, setSelectedAccount] = useState('');
  const [amount, setAmount] = useState('');
  const [email, setEmail] = useState('azkysarafath@gmail.com');

  const accounts = [
    { id: '1', number: '1234567890', name: 'A.M. AJWATH', balance: 3170.01 },
    { id: '2', number: '0987654321', name: 'Main Account', balance: 2500.00 },
  ];

  const paymentHistory = [
    { date: "2025-JUL-21", amount: "3,600.00", mode: "SUCCESS", location: "7135" },
    { date: "2025-JUN-16", amount: "5,000.00", mode: "SUCCESS", location: "7135" },
    { date: "2025-MAY-13", amount: "3,000.00", mode: "SUCCESS", location: "7135" },
    { date: "2025-APR-23", amount: "2,000.00", mode: "SUCCESS", location: "7135" },
  ];

  const handleProceedPayment = () => {
    if (!selectedAccount || !amount || !email) {
      toast.error(t('ceb.payment.required_fields'));
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      toast.error(t('ceb.payment.invalid_amount'));
      return;
    }

    toast.success(t('ceb.payment.redirect_payment'));
  };

  const selectedAccountData = accounts.find(acc => acc.number === selectedAccount);

  return (
    <div className="p-4 max-w-md mx-auto space-y-4">
      {/* Online Payment Form */}
      <Card>
        <CardHeader>
          <CardTitle>{t('ceb.payment.online_payment')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-emergency">{t('ceb.payment.account_to_pay')}</Label>
            <Select value={selectedAccount} onValueChange={setSelectedAccount}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select an account" />
              </SelectTrigger>
              <SelectContent>
                {accounts.map((account) => (
                  <SelectItem key={account.id} value={account.number}>
                    {account.number} - {account.name} (Rs {account.balance.toFixed(2)})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-emergency">{t('ceb.payment.amount_to_pay')}</Label>
            <Input
              type="number"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder={t('ceb.payment.amount_to_pay')}
              className="mt-1"
            />
            {selectedAccountData && (
              <p className="text-sm text-muted-foreground mt-1">
                {t('ceb.payment.outstanding_balance', { balance: selectedAccountData.balance.toFixed(2) })}
              </p>
            )}
          </div>

          <div>
            <Label className="text-emergency">{t('ceb.payment.email_address')}</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1"
            />
          </div>

          <Button 
            onClick={handleProceedPayment}
            className="w-full bg-emergency hover:bg-emergency-hover text-emergency-foreground rounded-full py-6"
          >
            {t('ceb.payment.proceed')}
          </Button>
        </CardContent>
      </Card>

      {/* Payment Note */}
      <Card className="bg-muted">
        <CardContent className="p-4">
          <h5 className="text-emergency font-medium mb-2">{t('ceb.payment.note')}</h5>
          <p className="text-emergency text-sm">
            {t('ceb.payment.note_email')}
          </p>
        </CardContent>
      </Card>

      <Separator />

      {/* Payment History */}
      <Card>
        <CardHeader>
          <CardTitle>{t('ceb.payment.recent_payments')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="grid grid-cols-4 gap-2 text-xs font-medium text-muted-foreground pb-2 border-b">
              <span>{t('ceb.payment.date')}</span>
              <span>{t('ceb.payment.amount')}</span>
              <span>{t('ceb.payment.status')}</span>
              <span>{t('ceb.payment.location')}</span>
            </div>
            {paymentHistory.map((payment, index) => (
              <div key={index} className="grid grid-cols-4 gap-2 text-sm">
                <span className="text-foreground">{payment.date}</span>
                <span className="text-foreground">{payment.amount}</span>
                <span className="text-success font-medium">{t('ceb.payment.success')}</span>
                <span className="text-muted-foreground">{payment.location}</span>
              </div>
            ))}
          </div>
          <p className="text-emergency text-xs italic mt-4 text-center">
            {t('ceb.payment.payment_note')}
          </p>
        </CardContent>
      </Card>

      {/* Quick Amount Buttons */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">{t('ceb.payment.quick_amount')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-2">
            {[1000, 2000, 3000, 5000, 10000].map((quickAmount) => (
              <Button
                key={quickAmount}
                variant="outline"
                size="sm"
                onClick={() => setAmount(quickAmount.toString())}
                className="text-xs"
              >
                Rs {quickAmount}
              </Button>
            ))}
            {selectedAccountData && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setAmount(selectedAccountData.balance.toString())}
                className="text-xs bg-warning/10 border-warning/50 text-warning hover:bg-warning/20"
              >
                {t('ceb.payment.full_amount')}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}