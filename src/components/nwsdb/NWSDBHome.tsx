import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MdWaterDrop, MdNotifications, MdLocationOn } from 'react-icons/md';
import { toast } from 'sonner';

export function NWSDBHome() {
  const { t } = useTranslation();
  const [selectedAccount] = useState({
    id: "nwsdb-001",
    name: "Home - Silva",
    accountNumber: "WB-7195283615",
    dueAmount: 890.00,
    dueDate: "2025-08-18",
    lastPayment: "2025-07-15",
    usage: 12,
    fixedCharge: 200.00,
    waterCharge: 690.00,
    address: "No. 123, Galle Road, Colombo 03"
  });

  const notifications = [
    {
      id: 1,
      title: t('nwsdb.bill_due_reminder'),
      message: "Your water bill of Rs. 890.00 is due on 18th August",
      type: "warning",
      date: "2025-08-16"
    },
    {
      id: 2,
      title: t('nwsdb.maintenance_notice'),
      message: "Scheduled maintenance on 20th August from 9 AM to 2 PM",
      type: "info",
      date: "2025-08-15"
    }
  ];

  const isOverdue = new Date(selectedAccount.dueDate) < new Date();

  return (
    <div className="space-y-3 p-2">
      {/* Notifications */}
      {notifications.length > 0 && (
        <Card className="border-blue-200 bg-blue-50/50">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center space-x-2 text-sm">
              <MdNotifications className="h-4 w-4 text-blue-600" />
              <span>{t('nwsdb.notifications')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {notifications.map((notification) => (
              <div key={notification.id} className="text-sm">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{notification.title}</p>
                    <p className="text-muted-foreground text-xs mt-1">{notification.message}</p>
                  </div>
                  <Badge variant={notification.type === 'warning' ? 'destructive' : 'secondary'} className="text-xs">
                    {t(`nwsdb.notification_type.${notification.type}`)}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Account Summary */}
      <Card className={isOverdue ? 'border-destructive/50 bg-destructive/5' : ''}>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <MdWaterDrop className="h-5 w-5 text-primary" />
              <span className="text-base">{selectedAccount.name}</span>
            </div>
            <Badge variant={isOverdue ? 'destructive' : 'default'}>
              {t(`nwsdb.status.${isOverdue ? 'overdue' : 'due'}`)}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center py-4">
            <p className="text-sm text-muted-foreground mb-2">{t('nwsdb.current_bill_amount')}</p>
            <p className={`text-3xl font-bold ${isOverdue ? 'text-destructive' : 'text-primary'}`}>
              Rs. {selectedAccount.dueAmount.toFixed(2)}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {t('bills.due_date')}: {new Date(selectedAccount.dueDate).toLocaleDateString()}
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{t('nwsdb.account_number')}:</span>
              <span className="font-medium">{selectedAccount.accountNumber}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{t('nwsdb.water_usage')}:</span>
              <span className="font-medium">{selectedAccount.usage} m³</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{t('bills.fixed_charge')}:</span>
              <span className="font-medium">Rs. {selectedAccount.fixedCharge.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">{t('bills.water_charge')}:</span>
              <span className="font-medium">Rs. {selectedAccount.waterCharge.toFixed(2)}</span>
            </div>
          </div>

          <div className="pt-4 border-t">
            <div className="flex items-start space-x-2 text-sm">
              <MdLocationOn className="h-4 w-4 text-muted-foreground mt-0.5" />
              <span className="text-muted-foreground">{selectedAccount.address}</span>
            </div>
          </div>

          <Button 
            className="w-full"
            variant={isOverdue ? "destructive" : "default"}
            onClick={() => toast.success(t('nwsdb.success_messages.redirecting_payment'))}
          >
            {t('bills.pay_now')} - Rs. {selectedAccount.dueAmount.toFixed(2)}
          </Button>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t('nwsdb.quick_actions')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" className="h-16 px-1 flex items-center justify-center text-center">
              <span className="text-[9px] xs:text-[10px] sm:text-xs leading-tight text-center break-words hyphens-auto max-w-full">
                {t('nwsdb.submit_meter_reading')}
              </span>
            </Button>
            <Button variant="outline" className="h-16 px-1 flex items-center justify-center text-center">
              <span className="text-[9px] xs:text-[10px] sm:text-xs leading-tight text-center break-words hyphens-auto max-w-full">
                {t('nwsdb.report_water_leak')}
              </span>
            </Button>
            <Button variant="outline" className="h-16 px-1 flex items-center justify-center text-center">
              <span className="text-[9px] xs:text-[10px] sm:text-xs leading-tight text-center break-words hyphens-auto max-w-full">
                {t('nwsdb.new_connection')}
              </span>
            </Button>
            <Button variant="outline" className="h-16 px-1 flex items-center justify-center text-center">
              <span className="text-[9px] xs:text-[10px] sm:text-xs leading-tight text-center break-words hyphens-auto max-w-full">
                {t('nwsdb.customer_support')}
              </span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}