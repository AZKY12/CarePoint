import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { MdAdd, MdDelete } from 'react-icons/md';
import { toast } from 'sonner';

export function CEBComplaints() {
  const { t } = useTranslation();
  const [complaintLocation, setComplaintLocation] = useState('account');
  const [selectedAccount, setSelectedAccount] = useState('');
  const [complaintType, setComplaintType] = useState('');
  const [mobilePhone, setMobilePhone] = useState('0768809150');
  const [landPhone, setLandPhone] = useState('');
  const [additionalDetails, setAdditionalDetails] = useState('');

  const complaintTypes = [
    t('ceb.complaint_form.types.power_outage'),
    t('ceb.complaint_form.types.voltage_issues'),
    t('ceb.complaint_form.types.billing_inquiry'),
    t('ceb.complaint_form.types.meter_problems'),
    t('ceb.complaint_form.types.line_damage'),
    t('ceb.complaint_form.types.other')
  ];

  const accounts = [
    { id: '1', number: '1234567890', name: 'A.M. AJWATH' },
    { id: '2', number: '0987654321', name: 'Main Account' },
  ];

  const previousComplaints = [
    {
      id: 'CMP001',
      type: 'Power Outage',
      date: '2025-08-15',
      status: 'In Progress',
      account: '1234567890'
    },
    {
      id: 'CMP002',
      type: 'Voltage Issues',
      date: '2025-08-10',
      status: 'Resolved',
      account: '1234567890'
    }
  ];

  const handleSubmitComplaint = () => {
    if (!selectedAccount || !complaintType) {
      toast.error(t('ceb.complaint_form.required_fields'));
      return;
    }

    toast.success(t('ceb.complaint_form.success'));
    // Reset form
    setSelectedAccount('');
    setComplaintType('');
    setAdditionalDetails('');
  };

  return (
    <div className="p-4 max-w-md mx-auto">
      <Tabs defaultValue="new" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-4">
          <TabsTrigger value="new">{t('ceb.complaint_form.new_complaint')}</TabsTrigger>
          <TabsTrigger value="previous">{t('ceb.complaint_form.previous_complaints')}</TabsTrigger>
        </TabsList>

        <TabsContent value="new" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-emergency">{t('ceb.complaint_form.complaint_location')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <RadioGroup value={complaintLocation} onValueChange={setComplaintLocation}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="account" id="account" />
                  <Label htmlFor="account">{t('ceb.complaint_form.electricity_account')}</Label>
                  <span className="text-muted-foreground">{t('common.or', 'Or')}</span>
                  <RadioGroupItem value="map" id="map" />
                  <Label htmlFor="map">{t('ceb.complaint_form.show_on_map')}</Label>
                </div>
              </RadioGroup>

              {complaintLocation === 'account' && (
                <Select value={selectedAccount} onValueChange={setSelectedAccount}>
                  <SelectTrigger>
                    <SelectValue placeholder={t('ceb.complaint_form.select_account')} />
                  </SelectTrigger>
                  <SelectContent>
                    {accounts.map((account) => (
                      <SelectItem key={account.id} value={account.number}>
                        {account.number} - {account.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-emergency">{t('ceb.complaint_form.complaint')}</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={complaintType} onValueChange={setComplaintType}>
                <SelectTrigger>
                  <SelectValue placeholder={t('ceb.complaint_form.select_complaint_type')} />
                </SelectTrigger>
                <SelectContent>
                  {complaintTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-emergency">{t('ceb.complaint_form.contact_details')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-muted-foreground">{t('ceb.complaint_form.mobile_phone')}</Label>
                <Input
                  value={mobilePhone}
                  onChange={(e) => setMobilePhone(e.target.value)}
                  placeholder={t('ceb.complaint_form.mobile_phone')}
                />
              </div>
              <div>
                <Label className="text-muted-foreground">{t('ceb.complaint_form.land_phone')}</Label>
                <Input
                  value={landPhone}
                  onChange={(e) => setLandPhone(e.target.value)}
                  placeholder={t('ceb.complaint_form.land_phone')}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-emergency flex items-center justify-between">
                {t('ceb.complaint_form.attachments')}
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <MdAdd className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <MdDelete className="h-4 w-4" />
                  </Button>
                </div>
              </CardTitle>
            </CardHeader>
          </Card>

          <Card>
            <CardContent className="p-4">
              <Textarea
                value={additionalDetails}
                onChange={(e) => setAdditionalDetails(e.target.value)}
                placeholder={t('ceb.complaint_form.additional_details')}
                className="min-h-[80px]"
              />
            </CardContent>
          </Card>

          <Button
            onClick={handleSubmitComplaint}
            className="w-full bg-emergency hover:bg-emergency-hover text-emergency-foreground rounded-full py-6"
          >
            {t('ceb.complaint_form.lodge_complaint')}
          </Button>

          <Card className="bg-muted">
            <CardContent className="p-4">
              <h5 className="text-emergency font-medium mb-2">{t('ceb.complaint_form.note')}</h5>
              <div className="space-y-1 text-sm text-emergency">
                <p>{t('ceb.complaint_form.note_processing')}</p>
                <p>{t('ceb.complaint_form.note_notification')}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="previous" className="space-y-4">
          {previousComplaints.map((complaint) => (
            <Card key={complaint.id}>
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">#{complaint.id}</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      complaint.status === 'Resolved' 
                        ? 'bg-success/20 text-success' 
                        : 'bg-warning/20 text-warning'
                    }`}>
                      {complaint.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{complaint.type}</p>
                  <p className="text-xs text-muted-foreground">
                    Account: {complaint.account} | Date: {complaint.date}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}