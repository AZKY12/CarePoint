import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { MdLocalHospital } from 'react-icons/md';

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

export default function AmbulanceRegistration() {
  const { t } = useTranslation();
  const navigate = useNavigate();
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
        description: 'Name and mobile number are required',
        variant: 'destructive'
      });
      return;
    }

    // Save to localStorage
    localStorage.setItem('ambulanceProfile', JSON.stringify(formData));
    
    toast({
      title: t('common.success'),
      description: 'Profile saved successfully'
    });
    
    navigate('/ambulance');
  };

  const handleSkip = () => {
    navigate('/ambulance');
  };

  return (
    <div className="h-screen bg-gradient-to-br from-emergency/5 via-white to-primary/5 flex flex-col">
      <Header />
      {/* Emergency Header */}
      <div className="bg-emergency text-emergency-foreground text-center py-3 shadow-md">
        <div className="flex items-center justify-center space-x-3">
          <div className="bg-white/20 rounded-lg p-2">
            <MdLocalHospital className="h-5 w-5" />
          </div>
          <div className="text-lg font-bold">1990</div>
        </div>
        <div className="text-sm font-medium mt-1">
          {t('ambulance.emergency_header', 'Emergency Medical Services')}
        </div>
      </div>

      <main className="flex-1 container mx-auto px-6 py-4 max-w-lg flex flex-col">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/30">
            <h1 className="text-2xl font-bold text-foreground mb-2">
              {t('registration.title', 'Register Profile')}
            </h1>
            <p className="text-base text-muted-foreground">
              Save your details for faster emergency response
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Essential Information Card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/30 mb-4">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center">
              <div className="w-3 h-3 bg-emergency rounded-full mr-3"></div>
              Essential Information
            </h2>
            
            <div className="space-y-5">
              <div>
                <Label htmlFor="name" className="text-base font-medium text-foreground block mb-2">
                  Full Name *
                </Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="h-12 text-base border-2 focus:border-emergency rounded-xl"
                />
              </div>

              <div>
                <Label htmlFor="mobile" className="text-base font-medium text-foreground block mb-2">
                  Mobile Number *
                </Label>
                <Input
                  id="mobile"
                  type="tel"
                  placeholder="07X XXX XXXX"
                  value={formData.mobile}
                  onChange={(e) => handleInputChange('mobile', e.target.value)}
                  className="h-12 text-base border-2 focus:border-emergency rounded-xl"
                />
              </div>

              <div>
                <Label htmlFor="emergency_contact" className="text-base font-medium text-foreground block mb-2">
                  Emergency Contact
                </Label>
                <Input
                  id="emergency_contact"
                  type="tel"
                  placeholder="Family member or friend's number"
                  value={formData.emergencyContact}
                  onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                  className="h-12 text-base border-2 focus:border-primary rounded-xl"
                />
              </div>
            </div>
          </div>

          {/* Medical Information Card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/30 mb-4">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center">
              <div className="w-3 h-3 bg-primary rounded-full mr-3"></div>
              Medical Information
            </h2>
            
            <div className="space-y-5">
              <div>
                <Label htmlFor="allergies" className="text-base font-medium text-foreground block mb-2">
                  Allergies & Medications
                </Label>
                <Textarea
                  id="allergies"
                  placeholder="List any allergies or current medications..."
                  value={formData.allergies}
                  onChange={(e) => handleInputChange('allergies', e.target.value)}
                  className="min-h-16 text-base border-2 focus:border-primary rounded-xl resize-none"
                />
              </div>

              <div>
                <Label htmlFor="chronic_conditions" className="text-base font-medium text-foreground block mb-2">
                  Medical Conditions
                </Label>
                <Textarea
                  id="chronic_conditions"
                  placeholder="Diabetes, heart condition, etc..."
                  value={formData.chronicConditions}
                  onChange={(e) => handleInputChange('chronicConditions', e.target.value)}
                  className="min-h-16 text-base border-2 focus:border-primary rounded-xl resize-none"
                />
              </div>
            </div>
          </div>

          {/* Additional Details Card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/30 mb-4">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center">
              <div className="w-3 h-3 bg-accent rounded-full mr-3"></div>
              Additional Details
            </h2>
            
            <div className="space-y-5">
              <div>
                <Label htmlFor="address" className="text-base font-medium text-foreground block mb-2">
                  Home Address
                </Label>
                <Textarea
                  id="address"
                  placeholder="Your home address for emergency response"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  className="min-h-16 text-base border-2 focus:border-accent rounded-xl resize-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-5">
                <div>
                  <Label htmlFor="nic" className="text-base font-medium text-foreground block mb-2">
                    NIC Number (Optional)
                  </Label>
                  <Input
                    id="nic"
                    type="text"
                    placeholder="200XXXXXXXXX"
                    value={formData.nic}
                    onChange={(e) => handleInputChange('nic', e.target.value)}
                    className="h-12 text-base border-2 focus:border-accent rounded-xl"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-base font-medium text-foreground block mb-2">
                    Email (Optional)
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="h-12 text-base border-2 focus:border-accent rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Consent Options Card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/30 mb-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Privacy Settings</h2>
            
            <div className="space-y-4">
              <div className="flex items-start justify-between p-4 bg-primary/5 rounded-xl border border-primary/20">
                <div className="flex-1 mr-4">
                  <Label htmlFor="consent_location" className="text-base font-medium text-foreground block mb-1">
                    Share Location Data
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Allow emergency services to access your location for faster response
                  </p>
                </div>
                <Switch
                  id="consent_location"
                  checked={formData.consentLocation}
                  onCheckedChange={(checked) => handleInputChange('consentLocation', checked)}
                  className="flex-shrink-0"
                />
              </div>

              <div className="flex items-start justify-between p-4 bg-primary/5 rounded-xl border border-primary/20">
                <div className="flex-1 mr-4">
                  <Label htmlFor="consent_medical" className="text-base font-medium text-foreground block mb-1">
                    Share Medical Information
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Allow medical personnel to access your health information during emergencies
                  </p>
                </div>
                <Switch
                  id="consent_medical"
                  checked={formData.consentMedical}
                  onCheckedChange={(checked) => handleInputChange('consentMedical', checked)}
                  className="flex-shrink-0"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-4">
          <Button
            onClick={handleSave}
            className="w-full h-14 text-lg font-semibold bg-emergency hover:bg-emergency/90 text-emergency-foreground rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
          >
            Save Profile
          </Button>

          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              onClick={handleSkip}
              className="h-12 text-base font-medium rounded-xl border-2 hover:bg-muted"
            >
              Skip for Now
            </Button>

            <Button
              variant="ghost"
              onClick={() => navigate('/ambulance')}
              className="h-12 text-base font-medium rounded-xl hover:bg-muted"
            >
              Go Back
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}