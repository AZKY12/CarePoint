import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MdDownload, MdPrint, MdShare, MdWaterDrop } from 'react-icons/md';
import { toast } from 'sonner';

export function NWSDBBillDetails() {
  const { t } = useTranslation();
  
  const billDetails = {
    accountNumber: "WB-7195283615",
    accountName: "Home - Silva",
    address: "No. 123, Galle Road, Colombo 03",
    billMonth: "July 2025",
    billDate: "2025-07-28",
    dueDate: "2025-08-18",
    dueAmount: 890.00,
    lastReading: 1248,
    currentReading: 1260,
    usage: 12,
    tariff: "Domestic",
    charges: {
      fixedCharge: 200.00,
      firstTier: 37.50, // 5 m³ × 7.50
      secondTier: 157.50, // 7 m³ × 22.50
      waterCharge: 195.00,
      total: 395.00,
      arrears: 495.00,
      totalDue: 890.00
    }
  };

  const handleDownload = () => {
    toast.success(t('nwsdb.success_messages.bill_downloaded'));
  };

  const handlePrint = () => {
    toast.success(t('nwsdb.success_messages.print_dialog'));
  };

  const handleShare = () => {
    toast.success(t('nwsdb.success_messages.bill_shared'));
  };

  const isOverdue = new Date(billDetails.dueDate) < new Date();

  return (
    <div className="space-y-4 p-4">
      {/* Bill Header */}
      <Card className={isOverdue ? 'border-destructive/50 bg-destructive/5' : ''}>
        <CardHeader>
          <CardTitle className="flex items-center justify-between text-base">
            <div className="flex items-center space-x-2">
              <MdWaterDrop className="h-5 w-5 text-primary" />
              <span>{t('nwsdb.water_bill_details')}</span>
            </div>
            <Badge variant={isOverdue ? 'destructive' : 'default'}>
              {t(`nwsdb.status.${isOverdue ? 'overdue' : 'due'}`)}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center py-4">
            <p className="text-sm text-muted-foreground mb-1">{t('bills.due_amount')}</p>
            <p className={`text-3xl font-bold ${isOverdue ? 'text-destructive' : 'text-primary'}`}>
              Rs. {billDetails.dueAmount.toFixed(2)}
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {t('bills.due_date')}: {new Date(billDetails.dueDate).toLocaleDateString()}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-1 sm:gap-2">
            <Button variant="outline" size="sm" onClick={handleDownload} className="h-8 px-1 text-[10px] sm:text-xs">
              <MdDownload className="h-3 w-3 sm:h-4 sm:w-4 mr-0.5 sm:mr-1 flex-shrink-0" />
              <span className="truncate">{t('nwsdb.download')}</span>
            </Button>
            <Button variant="outline" size="sm" onClick={handlePrint} className="h-8 px-1 text-[10px] sm:text-xs">
              <MdPrint className="h-3 w-3 sm:h-4 sm:w-4 mr-0.5 sm:mr-1 flex-shrink-0" />
              <span className="truncate">{t('nwsdb.print')}</span>
            </Button>
            <Button variant="outline" size="sm" onClick={handleShare} className="h-8 px-1 text-[10px] sm:text-xs">
              <MdShare className="h-3 w-3 sm:h-4 sm:w-4 mr-0.5 sm:mr-1 flex-shrink-0" />
              <span className="truncate">{t('nwsdb.share')}</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Account Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t('nwsdb.account_information')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-1 gap-3 text-sm">
            <div className="flex justify-between items-start gap-2">
              <span className="text-muted-foreground text-xs sm:text-sm break-words">{t('nwsdb.account_number')}:</span>
              <span className="font-medium text-xs sm:text-sm text-right break-all">{billDetails.accountNumber}</span>
            </div>
            <div className="flex justify-between items-start gap-2">
              <span className="text-muted-foreground text-xs sm:text-sm break-words">{t('nwsdb.account_name')}:</span>
              <span className="font-medium text-xs sm:text-sm text-right break-words">{billDetails.accountName}</span>
            </div>
            <div className="flex justify-between items-start gap-2">
              <span className="text-muted-foreground text-xs sm:text-sm break-words">{t('nwsdb.bill_month')}:</span>
              <span className="font-medium text-xs sm:text-sm text-right break-words">{billDetails.billMonth}</span>
            </div>
            <div className="flex justify-between items-start gap-2">
              <span className="text-muted-foreground text-xs sm:text-sm break-words">{t('nwsdb.bill_date')}:</span>
              <span className="font-medium text-xs sm:text-sm text-right">
                {new Date(billDetails.billDate).toLocaleDateString()}
              </span>
            </div>
            <div className="flex justify-between items-start gap-2">
              <span className="text-muted-foreground text-xs sm:text-sm break-words">{t('nwsdb.tariff_category')}:</span>
              <span className="font-medium text-xs sm:text-sm text-right break-words">{billDetails.tariff}</span>
            </div>
          </div>
          <div className="pt-3 border-t text-sm">
            <p className="text-muted-foreground mb-1">{t('nwsdb.service_address')}:</p>
            <p className="text-foreground">{billDetails.address}</p>
          </div>
        </CardContent>
      </Card>

      {/* Usage Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t('nwsdb.water_usage')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-3 bg-muted/50 rounded-lg">
              <p className="text-lg font-bold text-primary">{billDetails.usage}</p>
              <p className="text-xs text-muted-foreground">{t('nwsdb.m3_used')}</p>
            </div>
            <div className="p-3 bg-muted/50 rounded-lg">
              <p className="text-lg font-bold text-primary">{billDetails.currentReading}</p>
              <p className="text-xs text-muted-foreground">{t('nwsdb.current_reading')}</p>
            </div>
          </div>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('nwsdb.previous_reading')}:</span>
              <span className="font-medium">{billDetails.lastReading}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('nwsdb.current_reading')}:</span>
              <span className="font-medium">{billDetails.currentReading}</span>
            </div>
            <div className="flex justify-between font-medium">
              <span>{t('nwsdb.total_usage')}:</span>
              <span>{billDetails.usage} m³</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Bill Calculation */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t('nwsdb.bill_calculation')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('bills.fixed_charge')}:</span>
              <span className="font-medium">Rs. {billDetails.charges.fixedCharge.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('nwsdb.first_5_m3')}:</span>
              <span className="font-medium">Rs. {billDetails.charges.firstTier.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('nwsdb.next_7_m3')}:</span>
              <span className="font-medium">Rs. {billDetails.charges.secondTier.toFixed(2)}</span>
            </div>
            <div className="border-t pt-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t('bills.water_charge')}:</span>
                <span className="font-medium">Rs. {billDetails.charges.waterCharge.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t('nwsdb.current_bill')}:</span>
                <span className="font-medium">Rs. {billDetails.charges.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t('nwsdb.previous_arrears')}:</span>
                <span className="font-medium text-destructive">Rs. {billDetails.charges.arrears.toFixed(2)}</span>
              </div>
            </div>
            <div className="border-t pt-2">
              <div className="flex justify-between font-bold text-base">
                <span>{t('nwsdb.total_amount_due')}:</span>
                <span className={isOverdue ? 'text-destructive' : 'text-primary'}>
                  Rs. {billDetails.charges.totalDue.toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Pay Now Button */}
      <div className="pt-4">
        <Button 
          className="w-full h-12"
          variant={isOverdue ? "destructive" : "default"}
          onClick={() => toast.success(t('nwsdb.success_messages.redirecting_payment'))}
        >
          {t('bills.pay_now')} - Rs. {billDetails.dueAmount.toFixed(2)}
        </Button>
      </div>
    </div>
  );
}