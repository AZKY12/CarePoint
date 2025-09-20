import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MdCalculate, MdInfo } from 'react-icons/md';

export function NWSDBCalculator() {
  const { t } = useTranslation();
  const [usage, setUsage] = useState<string>('');
  const [category, setCategory] = useState<string>('domestic');
  const [calculation, setCalculation] = useState<any>(null);

  const tariffRates = {
    domestic: [
      { min: 0, max: 5, rate: 7.50, description: "First 5 m³" },
      { min: 6, max: 15, rate: 22.50, description: "Next 10 m³ (6-15)" },
      { min: 16, max: 25, rate: 40.50, description: "Next 10 m³ (16-25)" },
      { min: 26, max: 50, rate: 67.50, description: "Next 25 m³ (26-50)" },
      { min: 51, max: Infinity, rate: 110.00, description: "Above 50 m³" }
    ],
    commercial: [
      { min: 0, max: 10, rate: 45.00, description: "First 10 m³" },
      { min: 11, max: Infinity, rate: 90.00, description: "Above 10 m³" }
    ]
  };

  const fixedCharges = {
    domestic: 200.00,
    commercial: 500.00
  };

  const calculateBill = () => {
    const units = parseFloat(usage);
    if (isNaN(units) || units < 0) return;

    const rates = tariffRates[category as keyof typeof tariffRates];
    const fixedCharge = fixedCharges[category as keyof typeof fixedCharges];
    
    let totalWaterCharge = 0;
    let breakdown: any[] = [];
    let remainingUnits = units;

    for (const tier of rates) {
      if (remainingUnits <= 0) break;
      
      const tierMin = tier.min;
      const tierMax = tier.max === Infinity ? remainingUnits + tierMin - 1 : tier.max;
      const tierUnits = Math.min(remainingUnits, tierMax - tierMin + 1);
      
      if (units > tierMin - 1) {
        const tierCharge = tierUnits * tier.rate;
        totalWaterCharge += tierCharge;
        
        breakdown.push({
          description: tier.description,
          units: tierUnits,
          rate: tier.rate,
          amount: tierCharge
        });
        
        remainingUnits -= tierUnits;
      }
    }

    const totalAmount = fixedCharge + totalWaterCharge;

    setCalculation({
      units,
      category,
      fixedCharge,
      waterCharge: totalWaterCharge,
      totalAmount,
      breakdown
    });
  };

  return (
    <div className="space-y-4 p-4">
      {/* Calculator Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-base">
            <MdCalculate className="h-5 w-5" />
            <span>{t('nwsdb.bill_calculator')}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="category">{t('nwsdb.consumer_category')}</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder={t('nwsdb.consumer_category')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="domestic">{t('nwsdb.domestic')}</SelectItem>
                <SelectItem value="commercial">{t('nwsdb.commercial')}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="usage">{t('nwsdb.water_usage_input')}</Label>
            <Input
              id="usage"
              type="number"
              placeholder={t('nwsdb.enter_water_usage')}
              value={usage}
              onChange={(e) => setUsage(e.target.value)}
            />
          </div>

          <Button onClick={calculateBill} className="w-full" disabled={!usage}>
            {t('nwsdb.calculate_bill')}
          </Button>
        </CardContent>
      </Card>

      {/* Calculation Result */}
      {calculation && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t('nwsdb.bill_calculation_result')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center py-4 bg-primary/5 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">{t('nwsdb.estimated_total_amount')}</p>
              <p className="text-3xl font-bold text-primary">
                Rs. {calculation.totalAmount.toFixed(2)}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {t('nwsdb.for_usage', { units: calculation.units, category: t(`nwsdb.${calculation.category}`) })}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-start gap-2 text-sm">
                <span className="text-muted-foreground text-xs sm:text-sm break-words">{t('bills.fixed_charge')}:</span>
                <span className="font-medium text-xs sm:text-sm text-right">Rs. {calculation.fixedCharge.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-start gap-2 text-sm">
                <span className="text-muted-foreground text-xs sm:text-sm break-words">{t('bills.water_charge')}:</span>
                <span className="font-medium text-xs sm:text-sm text-right">Rs. {calculation.waterCharge.toFixed(2)}</span>
              </div>
              <div className="border-t pt-2">
                <div className="flex justify-between items-start gap-2 font-medium">
                  <span className="text-xs sm:text-sm break-words">{t('nwsdb.total_amount_due')}:</span>
                  <span className="text-xs sm:text-sm text-right">Rs. {calculation.totalAmount.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Breakdown */}
            <div className="space-y-2">
              <h4 className="font-medium text-sm">{t('nwsdb.tariff_breakdown')}:</h4>
              {calculation.breakdown.map((item: any, index: number) => (
                <div key={index} className="text-xs bg-muted/50 p-2 rounded">
                  <div className="flex justify-between items-center">
                    <span>{item.description}</span>
                    <span className="font-medium">Rs. {item.amount.toFixed(2)}</span>
                  </div>
                  <div className="text-muted-foreground mt-1">
                    {item.units} m³ × Rs. {item.rate} = Rs. {item.amount.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Tariff Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-base">
            <MdInfo className="h-5 w-5" />
            <span>{t('nwsdb.tariff_information')}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div>
              <h4 className="font-medium mb-2">{t('nwsdb.domestic_tariff')}:</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• {t('nwsdb.first_tier')}</li>
                <li>• {t('nwsdb.second_tier')}</li>
                <li>• {t('nwsdb.third_tier')}</li>
                <li>• {t('nwsdb.fourth_tier')}</li>
                <li>• {t('nwsdb.fifth_tier')}</li>
                <li>• {t('nwsdb.domestic_fixed')}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">{t('nwsdb.commercial_tariff')}:</h4>
              <ul className="space-y-1 text-muted-foreground">
                <li>• {t('nwsdb.commercial_first')}</li>
                <li>• {t('nwsdb.commercial_above')}</li>
                <li>• {t('nwsdb.commercial_fixed')}</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}