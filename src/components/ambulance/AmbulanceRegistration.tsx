import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { MdPerson, MdMedicalServices, MdLocationOn, MdSecurity } from 'react-icons/md';

interface RegistrationData {
  name: string;
  nic: string;
  mobile: string;
  email: string;
  address: string;
  emergencyContact: string;
  allergies: string;
  chronicConditions: string;
  consentLocation: boolean;
  consentMedical: boolean;
}

interface AmbulanceRegistrationProps {
  onTabChange: (tab: string) => void;
}

export function AmbulanceRegistration({ onTabChange }: AmbulanceRegistrationProps) {
  const { t } = useTranslation();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState<RegistrationData>({
    name: '',
    nic: '',
    mobile: '',
    email: '',
    address: '',
    emergencyContact: '',
    allergies: '',
    chronicConditions: '',
    consentLocation: true,
    consentMedical: true
  });

  const handleInputChange = (field: keyof RegistrationData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    if (!formData.name || !formData.mobile) {
      toast({
        title: t('common.error'),
        description: t('ambulance.name_mobile_required'),
        variant: 'destructive'
      });
      return;
    }

    localStorage.setItem('ambulanceProfile', JSON.stringify(formData));
    
    toast({
      title: t('common.success'),
      description: t('ambulance.profile_saved')
    });
    
    onTabChange('home');
  };

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <Card className="bg-primary/5">
        <CardContent className="p-4 text-center">
          <div className="bg-primary/20 rounded-full p-2 w-12 h-12 mx-auto mb-2 flex items-center justify-center">
            <MdPerson className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-lg font-bold text-foreground">{t('ambulance.register_title')}</h2>
          <p className="text-sm text-muted-foreground">{t('ambulance.register_profile_desc')}</p>
        </CardContent>
      </Card>

      {/* Essential Information */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center mb-3">
            <div className="w-2 h-2 bg-emergency rounded-full mr-2"></div>
            <h3 className="text-sm font-semibold text-foreground">{t('ambulance.essential_information')}</h3>
          </div>
          
          <div className="space-y-3">
            <div>
              <Label htmlFor="name" className="text-xs font-medium">{t('ambulance.full_name')} *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Enter your full name"
                className="mt-1 h-10 text-sm"
              />
            </div>

            <div>
              <Label htmlFor="mobile" className="text-xs font-medium">{t('ambulance.mobile_number')} *</Label>
              <Input
                id="mobile"
                type="tel"
                value={formData.mobile}
                onChange={(e) => handleInputChange('mobile', e.target.value)}
                placeholder="07X XXX XXXX"
                className="mt-1 h-10 text-sm"
              />
            </div>

            <div>
              <Label htmlFor="emergency_contact" className="text-xs font-medium">{t('ambulance.emergency_contact')}</Label>
              <Input
                id="emergency_contact"
                type="tel"
                value={formData.emergencyContact}
                onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                placeholder="Family member's number"
                className="mt-1 h-10 text-sm"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Medical Information */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center mb-3">
            <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
            <h3 className="text-sm font-semibold text-foreground">{t('ambulance.medical_information')}</h3>
          </div>
          
          <div className="space-y-3">
            <div>
              <Label htmlFor="allergies" className="text-xs font-medium">{t('ambulance.allergies_medications')}</Label>
              <Textarea
                id="allergies"
                value={formData.allergies}
                onChange={(e) => handleInputChange('allergies', e.target.value)}
                placeholder="List any allergies or medications..."
                className="mt-1 min-h-16 text-sm resize-none"
              />
            </div>

            <div>
              <Label htmlFor="chronic_conditions" className="text-xs font-medium">{t('ambulance.medical_conditions')}</Label>
              <Textarea
                id="chronic_conditions"
                value={formData.chronicConditions}
                onChange={(e) => handleInputChange('chronicConditions', e.target.value)}
                placeholder="Diabetes, heart condition, etc..."
                className="mt-1 min-h-16 text-sm resize-none"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Additional Details */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center mb-3">
            <div className="w-2 h-2 bg-accent rounded-full mr-2"></div>
            <h3 className="text-sm font-semibold text-foreground">{t('ambulance.additional_details')}</h3>
          </div>
          
          <div className="space-y-3">
            <div>
              <Label htmlFor="address" className="text-xs font-medium">{t('ambulance.home_address')}</Label>
              <Textarea
                id="address"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="Your home address"
                className="mt-1 min-h-16 text-sm resize-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3">
              <div>
                <Label htmlFor="nic" className="text-xs font-medium">{t('ambulance.nic_number')} ({t('common.optional', 'Optional')})</Label>
                <Input
                  id="nic"
                  value={formData.nic}
                  onChange={(e) => handleInputChange('nic', e.target.value)}
                  placeholder="200XXXXXXXXX"
                  className="mt-1 h-10 text-sm"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-xs font-medium">{t('ambulance.email_optional')}</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="your.email@example.com"
                  className="mt-1 h-10 text-sm"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Privacy Settings */}
      <Card>
        <CardContent className="p-4">
          <h3 className="text-sm font-semibold text-foreground mb-3">{t('ambulance.privacy_settings')}</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg">
              <div className="flex-1">
                <Label className="text-xs font-medium">{t('ambulance.share_location_data')}</Label>
                <p className="text-xs text-muted-foreground">{t('ambulance.share_location_desc')}</p>
              </div>
              <Switch
                checked={formData.consentLocation}
                onCheckedChange={(checked) => handleInputChange('consentLocation', checked)}
              />
            </div>

            <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg">
              <div className="flex-1">
                <Label className="text-xs font-medium">{t('ambulance.share_medical_info')}</Label>
                <p className="text-xs text-muted-foreground">{t('ambulance.share_medical_desc')}</p>
              </div>
              <Switch
                checked={formData.consentMedical}
                onCheckedChange={(checked) => handleInputChange('consentMedical', checked)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <Button
        onClick={handleSave}
        className="w-full h-12 bg-emergency hover:bg-emergency/90 text-emergency-foreground"
      >
        {t('ambulance.save_profile')}
      </Button>
    </div>
  );
}