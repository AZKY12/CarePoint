import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MdDownload, MdReceipt } from 'react-icons/md';

export function NWSDBHistory() {
  const { t } = useTranslation();
  
  const paymentHistory = [
    {
      id: 1,
      date: "2025-07-15",
      amount: 847.50,
      units: 11,
      status: 'paid',
      billMonth: "June 2021",
      method: 'online'
    },
    {
      id: 2,
      date: "2025-06-12",
      amount: 923.75,
      units: 13,
      status: 'paid',
      billMonth: "May 2021", 
      method: 'bank'
    },
    {
      id: 3,
      date: "2025-05-18",
      amount: 695.25,
      units: 9,
      status: 'paid',
      billMonth: "April 2021",
      method: 'online'
    },
    {
      id: 4,
      date: "2025-04-20",
      amount: 778.00,
      units: 10,
      status: 'paid',
      billMonth: "March 2021",
      method: 'counter'
    },
    {
      id: 5,
      date: "2025-03-15",
      amount: 856.50,
      units: 12,
      status: 'paid',
      billMonth: "February 2021",
      method: 'online'
    },
    {
      id: 6,
      date: "2025-02-18",
      amount: 597.25,
      units: 8,
      status: 'paid',
      billMonth: "January 2021",
      method: 'bank'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'paid':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400';
      case 'overdue':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400';
    }
  };

  return (
    <div className="space-y-4 p-4 max-w-4xl mx-auto">
      {/* Summary Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">{t('nwsdb.payment_summary')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-2xl font-bold text-primary">6</p>
              <p className="text-sm text-muted-foreground break-words">{t('nwsdb.total_payments')}</p>
            </div>
            <div className="p-4 bg-muted/50 rounded-lg">
              <p className="text-2xl font-bold text-green-600">Rs. 4,698</p>
              <p className="text-sm text-muted-foreground break-words">{t('nwsdb.total_paid')}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment History */}
      <div className="space-y-3">
        <h3 className="font-semibold text-foreground text-base sm:text-lg break-words">
          {t('nwsdb.recent_payments')}
        </h3>
        
        {paymentHistory.map((payment) => (
          <Card key={payment.id} className="transition-all duration-200 hover:shadow-md">
            <CardContent className="p-4">
              {/* Header Section */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
                <div className="flex items-center space-x-3 min-w-0 flex-1">
                  <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                    <MdReceipt className="h-4 w-4 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-foreground break-words">{payment.billMonth}</p>
                    <p className="text-sm text-muted-foreground break-words">
                      {t('nwsdb.paid_on')} {new Date(payment.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <Badge className={`${getStatusColor(payment.status)} flex-shrink-0 text-xs px-2 py-1`}>
                  {t(`nwsdb.payment_status.${payment.status}`)}
                </Badge>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-muted sm:border-b-0">
                  <span className="text-muted-foreground break-words flex-shrink-0 mr-2">
                    {t('nwsdb.payment_amount')}:
                  </span>
                  <span className="font-medium break-words text-right">Rs. {payment.amount.toFixed(2)}</span>
                </div>
                
                <div className="flex justify-between items-center py-2 border-b border-muted sm:border-b-0">
                  <span className="text-muted-foreground break-words flex-shrink-0 mr-2">
                    {t('nwsdb.payment_units')}:
                  </span>
                  <span className="font-medium break-words text-right">{payment.units} m³</span>
                </div>
                
                <div className="flex justify-between items-center py-2 border-b border-muted sm:border-b-0">
                  <span className="text-muted-foreground break-words flex-shrink-0 mr-2">
                    {t('nwsdb.payment_method_title')}:
                  </span>
                  <span className="font-medium break-words text-right">
                    {t(`nwsdb.payment_method.${payment.method}`)}
                  </span>
                </div>
                
                <div className="flex justify-between items-center py-2">
                  <span className="text-muted-foreground break-words flex-shrink-0 mr-2">
                    {t('nwsdb.payment_receipt')}:
                  </span>
                  <Button variant="ghost" size="sm" className="h-8 px-3 flex-shrink-0">
                    <MdDownload className="h-3 w-3 mr-1" />
                    <span className="text-xs">{t('common.download')}</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center pt-4">
        <Button variant="outline" className="w-full sm:w-auto min-w-48">
          {t('nwsdb.load_more_history')}
        </Button>
      </div>
    </div>
  );
}