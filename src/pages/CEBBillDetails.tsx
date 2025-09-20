import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { Card, CardContent } from '@/components/ui/card';
import { MdElectricBolt } from 'react-icons/md';
import { getCebBillDetails } from '@/api/mockApi';

export default function CEBBillDetails() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { accountId } = useParams();
  const [account, setAccount] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBillDetails = async () => {
      if (!accountId) return;
      
      try {
        const data = await getCebBillDetails(accountId);
        setAccount(data);
      } catch (error) {
        console.error('Failed to load bill details:', error);
      } finally {
        setLoading(false);
      }
    };

    loadBillDetails();
  }, [accountId]);

  const handlePayment = () => {
    // Navigate to OTP payment flow
    navigate(`/payment/ceb/${accountId}`, { 
      state: { account, type: 'ceb' } 
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-6 max-w-md flex items-center justify-center min-h-[50vh]">
          <div className="loading-spinner"></div>
        </main>
      </div>
    );
  }

  if (!account) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-6 max-w-md">
          <p className="text-center text-muted-foreground">Account not found</p>
        </main>
      </div>
    );
  }

  const formatCurrency = (amount: number) => `Rs. ${amount.toFixed(2)}`;
  const isOverdue = new Date(account.dueDate) < new Date();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6 max-w-md">
        <div className="text-center mb-8">
          <div className="bg-accent/10 rounded-full p-6 w-24 h-24 mx-auto mb-4 flex items-center justify-center">
            <MdElectricBolt className="h-12 w-12 text-accent" />
          </div>
          <h1 className="text-xl font-bold text-foreground mb-2">
            {account.name}
          </h1>
          <p className="text-sm text-muted-foreground">
            Account: {account.accountNumber}
          </p>
        </div>

        {/* Total Amount */}
        <Card className={`mb-6 ${isOverdue ? 'border-destructive/50' : ''}`}>
          <CardContent className="p-6 text-center">
            <p className="text-sm text-muted-foreground mb-2">
              {t('bills.due_amount')}
            </p>
            <p className={`text-3xl font-bold mb-2 ${
              isOverdue ? 'text-destructive' : 'text-foreground'
            }`}>
              {formatCurrency(account.dueAmount)}
            </p>
            <p className="text-sm text-muted-foreground">
              Due: {new Date(account.dueDate).toLocaleDateString('en-GB')}
            </p>
            {isOverdue && (
              <p className="text-sm text-destructive font-medium mt-1">
                Overdue
              </p>
            )}
          </CardContent>
        </Card>

        {/* Bill Breakdown */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <h3 className="font-semibold mb-4">Bill Breakdown</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {t('bills.usage', { amount: account.usage })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {t('bills.fixed_charge')}
                </span>
                <span>{formatCurrency(account.fixedCharge)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">
                  {t('bills.energy_charge')}
                </span>
                <span>{formatCurrency(account.energyCharge)}</span>
              </div>
              <div className="border-t border-border pt-3 flex justify-between font-semibold">
                <span>Total</span>
                <span>{formatCurrency(account.dueAmount)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment Button */}
        <div className="space-y-4">
          <PrimaryButton
            variant={isOverdue ? "emergency" : "accent"}
            onClick={handlePayment}
          >
            {t('bills.pay_now')}
          </PrimaryButton>

          <button
            onClick={() => navigate('/ceb')}
            className="w-full py-3 text-muted-foreground hover:text-primary transition-colors"
          >
            {t('common.back')}
          </button>
        </div>
      </main>
    </div>
  );
}