import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MdElectricBolt, MdWaterDrop } from 'react-icons/md';

interface AccountCardProps {
  account: {
    id: string;
    name: string;
    accountNumber: string;
    dueAmount: number;
    dueDate: string;
    lastPayment?: string;
  };
  type: 'ceb' | 'nwsdb';
  onClick: () => void;
}

export function AccountCard({ account, type, onClick }: AccountCardProps) {
  const { t } = useTranslation();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB');
  };

  const formatCurrency = (amount: number) => {
    return `Rs. ${amount.toFixed(2)}`;
  };

  const isOverdue = new Date(account.dueDate) < new Date();

  return (
    <Card 
      className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
        isOverdue ? 'border-destructive/50 bg-destructive/5' : ''
      }`}
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${
              type === 'ceb' ? 'bg-accent/10 text-accent' : 'bg-primary/10 text-primary'
            }`}>
              {type === 'ceb' ? (
                <MdElectricBolt className="h-6 w-6" />
              ) : (
                <MdWaterDrop className="h-6 w-6" />
              )}
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{account.name}</h3>
              <p className="text-sm text-muted-foreground">
                {t('bills.account')}: {account.accountNumber}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">
              {t('bills.due_amount')}
            </span>
            <span className={`text-lg font-bold ${
              isOverdue ? 'text-destructive' : 'text-foreground'
            }`}>
              {formatCurrency(account.dueAmount)}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">
              {t('bills.due_date')}
            </span>
            <span className={`text-sm font-medium ${
              isOverdue ? 'text-destructive' : 'text-foreground'
            }`}>
              {formatDate(account.dueDate)}
            </span>
          </div>

          {account.lastPayment && (
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                {t('bills.last_payment')}
              </span>
              <span className="text-sm text-muted-foreground">
                {formatDate(account.lastPayment)}
              </span>
            </div>
          )}
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <Button
            variant={isOverdue ? "destructive" : "default"}
            className="w-full button-large"
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
          >
            {isOverdue ? 'Pay Overdue Bill' : t('bills.pay_now')}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}