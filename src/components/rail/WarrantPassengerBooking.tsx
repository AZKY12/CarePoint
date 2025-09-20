import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from "sonner";
import { CalendarIcon, SearchIcon, InfoIcon } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const stations = [
  'Colombo Fort', 'Maradana', 'Dematagoda', 'Kelaniya', 'Hunupitiya', 'Endagama',
  'Ragama', 'Gampaha', 'Daraluwa', 'Bemmulla', 'Magelegoda', 'Heendeniya-Pattigoda',
  'Kochchikade', 'Alawathupitiya', 'Bulugahagoda', 'Mirigama', 'Wijayarajadahana',
  'Botale', 'Ambepussa', 'Yatagama', 'Bujjomuwa', 'Alawwa', 'Walakumbura',
  'Polgahawela', 'Rambukkana', 'Kadigamuwa', 'Gangoda', 'Ihalakotte', 'Gelioya',
  'Gampola', 'Nawalapitiya', 'Inguruoya', 'Galaboda', 'Hatton', 'Kotagala',
  'Watawala', 'Rozella', 'Nanu-Oya', 'Pattipola', 'Ohiya', 'Idalgashinna',
  'Haputale', 'Diyatalawa', 'Bandarawela', 'Kinigama', 'Heeloya', 'Kitalella',
  'Ella', 'Demodara', 'Uduwara', 'Haliela', 'Badulla', 'Kandy'
];

interface WarrantForm {
  warrantNumber: string;
  departmentCode: string;
  classType: string;
  issuedDate: Date | undefined;
  proposedTravelDate: Date | undefined;
  nic: string;
  title: string;
  firstName: string;
  lastName: string;
  gender: string;
  mobile: string;
  from: string;
  to: string;
  date: Date | undefined;
  passengers: number;
}

export function WarrantPassengerBooking() {
  const { t } = useTranslation();
  const [form, setForm] = useState<WarrantForm>({
    warrantNumber: '',
    departmentCode: '',
    classType: '',
    issuedDate: undefined,
    proposedTravelDate: undefined,
    nic: '',
    title: 'Mr.',
    firstName: '',
    lastName: '',
    gender: '',
    mobile: '',
    from: '',
    to: '',
    date: undefined,
    passengers: 1
  });

  const [verifyStatus, setVerifyStatus] = useState<'idle' | 'verifying' | 'verified' | 'failed'>('idle');

  const handleVerify = async () => {
    if (!form.mobile) {
      toast.error(t('rail.errors.enter_mobile'));
      return;
    }

    setVerifyStatus('verifying');
    // Simulate verification
    setTimeout(() => {
      setVerifyStatus('verified');
      toast.success(t('rail.success.mobile_verified'));
    }, 2000);
  };

  const handleSearch = () => {
    if (!form.warrantNumber || !form.departmentCode || !form.from || !form.to || !form.date) {
      toast.error(t('rail.errors.fill_required_fields'));
      return;
    }
    
    if (verifyStatus !== 'verified') {
      toast.error(t('rail.errors.verify_mobile_first'));
      return;
    }

    toast.success(t('rail.success.searching_trains_warrant'));
  };

  return (
    <div className="space-y-6">
      {/* Warrant Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm sm:text-base">
            <InfoIcon className="h-4 w-4 sm:h-5 sm:w-5" />
            {t('rail.warrant.warrant_information')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="warrantNumber" className="text-xs sm:text-sm break-words">
                {t('rail.warrant.warrant_number')} *
                <InfoIcon className="inline h-3 w-3 ml-1 text-muted-foreground" />
              </Label>
              <Input
                id="warrantNumber"
                placeholder={t('rail.warrant.warrant_number')}
                value={form.warrantNumber}
                onChange={(e) => setForm(prev => ({ ...prev, warrantNumber: e.target.value }))}
                className="text-xs sm:text-sm"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="departmentCode" className="text-xs sm:text-sm break-words">
                {t('rail.warrant.department_code')} *
                <InfoIcon className="inline h-3 w-3 ml-1 text-muted-foreground" />
              </Label>
              <Input
                id="departmentCode"
                placeholder={t('rail.warrant.department_code')}
                value={form.departmentCode}
                onChange={(e) => setForm(prev => ({ ...prev, departmentCode: e.target.value }))}
                className="text-xs sm:text-sm"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="classType" className="text-xs sm:text-sm break-words">
                {t('rail.warrant.class_type')} *
                <InfoIcon className="inline h-3 w-3 ml-1 text-muted-foreground" />
              </Label>
              <Select value={form.classType} onValueChange={(value) => setForm(prev => ({ ...prev, classType: value }))}>
                <SelectTrigger className="text-xs sm:text-sm">
                  <SelectValue placeholder={t('rail.warrant.class_type')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1st">{t('rail.class.first')}</SelectItem>
                  <SelectItem value="2nd">{t('rail.class.second')}</SelectItem>
                  <SelectItem value="3rd">{t('rail.class.third')}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="text-xs sm:text-sm break-words">
                {t('rail.warrant.warrant_issued_date')} *
                <InfoIcon className="inline h-3 w-3 ml-1 text-muted-foreground" />
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal text-xs sm:text-sm",
                      !form.issuedDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                    {form.issuedDate ? format(form.issuedDate, "PPP") : t('rail.warrant.issued_date')}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={form.issuedDate}
                    onSelect={(date) => setForm(prev => ({ ...prev, issuedDate: date }))}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label className="text-xs sm:text-sm break-words">
                {t('rail.warrant.proposed_travel_date')} *
                <InfoIcon className="inline h-3 w-3 ml-1 text-muted-foreground" />
              </Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal text-xs sm:text-sm",
                      !form.proposedTravelDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                    {form.proposedTravelDate ? format(form.proposedTravelDate, "PPP") : t('rail.warrant.proposed_travel_date')}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={form.proposedTravelDate}
                    onSelect={(date) => setForm(prev => ({ ...prev, proposedTravelDate: date }))}
                    disabled={(date) => date < new Date()}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label htmlFor="nic" className="text-xs sm:text-sm break-words">
                {t('rail.warrant.nic_warrant_holder')} *
                <InfoIcon className="inline h-3 w-3 ml-1 text-muted-foreground" />
              </Label>
              <Input
                id="nic"
                placeholder={t('rail.warrant.nic')}
                value={form.nic}
                onChange={(e) => setForm(prev => ({ ...prev, nic: e.target.value }))}
                className="text-xs sm:text-sm"
              />
            </div>
          </div>

          {/* Personal Information */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="text-xs sm:text-sm">{t('rail.personal.title')}</Label>
              <Select value={form.title} onValueChange={(value) => setForm(prev => ({ ...prev, title: value }))}>
                <SelectTrigger className="text-xs sm:text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Mr.">{t('rail.personal.titles.mr')}</SelectItem>
                  <SelectItem value="Mrs.">{t('rail.personal.titles.mrs')}</SelectItem>
                  <SelectItem value="Miss">{t('rail.personal.titles.miss')}</SelectItem>
                  <SelectItem value="Dr.">{t('rail.personal.titles.dr')}</SelectItem>
                  <SelectItem value="Prof.">{t('rail.personal.titles.prof')}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-xs sm:text-sm">{t('rail.personal.first_name')}</Label>
              <Input
                placeholder={t('rail.personal.first_name')}
                value={form.firstName}
                onChange={(e) => setForm(prev => ({ ...prev, firstName: e.target.value }))}
                className="text-xs sm:text-sm"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs sm:text-sm">{t('rail.personal.last_name')}</Label>
              <Input
                placeholder={t('rail.personal.last_name')}
                value={form.lastName}
                onChange={(e) => setForm(prev => ({ ...prev, lastName: e.target.value }))}
                className="text-xs sm:text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-xs sm:text-sm">{t('rail.personal.gender')}</Label>
              <Select value={form.gender} onValueChange={(value) => setForm(prev => ({ ...prev, gender: value }))}>
                <SelectTrigger className="text-xs sm:text-sm">
                  <SelectValue placeholder={t('rail.personal.gender')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">{t('rail.personal.genders.male')}</SelectItem>
                  <SelectItem value="female">{t('rail.personal.genders.female')}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-xs sm:text-sm break-words">
                {t('rail.personal.mobile_number')} *
                <InfoIcon className="inline h-3 w-3 ml-1 text-muted-foreground" />
              </Label>
              <div className="flex gap-2">
                <Input
                  placeholder={t('rail.personal.mobile_placeholder')}
                  value={form.mobile}
                  onChange={(e) => setForm(prev => ({ ...prev, mobile: e.target.value }))}
                  className="flex-1 text-xs sm:text-sm"
                />
                <Button
                  onClick={handleVerify}
                  disabled={verifyStatus === 'verifying'}
                  variant={verifyStatus === 'verified' ? 'default' : 'outline'}
                  className="px-4 sm:px-6 text-xs sm:text-sm"
                >
                  {verifyStatus === 'verifying' ? t('rail.actions.verifying') : 
                   verifyStatus === 'verified' ? t('rail.actions.verified') : t('rail.actions.verify')}
                </Button>
              </div>
              {verifyStatus === 'verified' && (
                <Badge variant="default" className="text-xs">
                  ✓ {t('rail.success.mobile_number_verified')}
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Journey Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm sm:text-base">{t('rail.journey.journey_information')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="text-xs sm:text-sm">{t('transport.from')}</Label>
              <Select value={form.from} onValueChange={(value) => setForm(prev => ({ ...prev, from: value }))}>
                <SelectTrigger className="text-xs sm:text-sm">
                  <SelectValue placeholder={t('rail.choose_station')} />
                </SelectTrigger>
                <SelectContent>
                  {stations.map((station) => (
                    <SelectItem key={station} value={station}>
                      {station}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-xs sm:text-sm">{t('transport.to')}</Label>
              <Select value={form.to} onValueChange={(value) => setForm(prev => ({ ...prev, to: value }))}>
                <SelectTrigger className="text-xs sm:text-sm">
                  <SelectValue placeholder={t('rail.choose_station')} />
                </SelectTrigger>
                <SelectContent>
                  {stations.map((station) => (
                    <SelectItem key={station} value={station}>
                      {station}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-xs sm:text-sm">{t('transport.date')}</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal text-xs sm:text-sm",
                      !form.date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
                    {form.date ? format(form.date, "PPP") : t('transport.date')}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={form.date}
                    onSelect={(date) => setForm(prev => ({ ...prev, date }))}
                    disabled={(date) => date < new Date()}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-xs sm:text-sm">{t('rail.passengers.no_of_passengers')}</Label>
            <Input
              type="number"
              min="1"
              max="6"
              placeholder={t('rail.passengers.no_of_passengers')}
              value={form.passengers}
              onChange={(e) => setForm(prev => ({ ...prev, passengers: parseInt(e.target.value) || 1 }))}
              className="max-w-xs text-xs sm:text-sm"
            />
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button onClick={handleSearch} className="flex-1 text-xs sm:text-sm" size="lg">
          <SearchIcon className="mr-2 h-3 w-3 sm:h-4 sm:w-4" />
          {t('rail.actions.search')}
        </Button>
        <Button variant="outline" className="flex-1 text-xs sm:text-sm" size="lg">
          {t('rail.actions.reset')}
        </Button>
      </div>
    </div>
  );
}