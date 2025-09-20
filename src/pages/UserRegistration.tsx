import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { useAppStore } from '@/store/useAppStore';
import { MdAccountCircle, MdSecurity, MdMedicalServices, MdDirectionsBus, MdElectricBolt, MdSettings } from 'react-icons/md';
import { EmergencyAccessButton } from '@/components/EmergencyAccessButton';
import { Header } from '@/components/layout/Header';

interface RegistrationData {
  firstName: string;
  lastName: string;
  name: string;
  nic: string;
  mobile: string;
  email: string;
  address: string;
  password: string;
  confirmPassword: string;
  emergencyContact: string;
  allergies: string;
  chronicConditions: string;
  // Additional fields from CEB registration
  landPhone: string;
  username: string;
  // Transportation preferences
  preferredTransport: string;
  frequentRoutes: string;
  // Utility services
  cebAccountNumber: string;
  nwsdbAccountNumber: string;
  // CEB Account subscription
  cebAccounts: Array<{
    accountName: string;
    accountNumber: string;
    premisesId: string;
  }>;
  // Service preferences
  preferredLanguage: string;
  notificationPreferences: string;
  serviceHistory: string;
  consentLocation: boolean;
  consentMedical: boolean;
  consentDataSharing: boolean;
  acceptTerms: boolean;
}

export default function UserRegistration() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { setRegistered, isEmergencyMode } = useAppStore();
  
  const [formData, setFormData] = useState<RegistrationData>({
    firstName: '',
    lastName: '',
    name: '',
    nic: '',
    mobile: '',
    email: '',
    address: '',
    password: '',
    confirmPassword: '',
    emergencyContact: '',
    allergies: '',
    chronicConditions: '',
    // Additional fields
    landPhone: '',
    username: '',
    // Transportation preferences
    preferredTransport: '',
    frequentRoutes: '',
    // Utility services
    cebAccountNumber: '',
    nwsdbAccountNumber: '',
    // CEB Account subscription
    cebAccounts: [],
    // Service preferences
    preferredLanguage: 'English',
    notificationPreferences: '',
    serviceHistory: '',
    consentLocation: true,
    consentMedical: true,
    consentDataSharing: true,
    acceptTerms: false
  });
  
  const handleInputChange = (field: keyof RegistrationData, value: string | boolean | Array<any>) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    // Validate required fields
    if (!formData.firstName || !formData.lastName || !formData.mobile || !formData.nic) {
      toast({
        title: t('common.error'),
        description: t('registration.errors.required_fields'),
        variant: 'destructive'
      });
      return;
    }

    // Validate email if provided
    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      toast({
        title: t('common.error'),
        description: t('registration.errors.invalid_email'),
        variant: 'destructive'
      });
      return;
    }

    // Validate password length
    if (formData.password && formData.password.length < 8) {
      toast({
        title: t('common.error'),
        description: t('registration.errors.password_length'),
        variant: 'destructive'
      });
      return;
    }

    // Validate password confirmation
    if (formData.password && formData.password !== formData.confirmPassword) {
      toast({
        title: t('common.error'),
        description: t('registration.errors.password_mismatch'),
        variant: 'destructive'
      });
      return;
    }

    // Validate username length
    if (formData.username && formData.username.length < 10) {
      toast({
        title: t('common.error'),
        description: t('registration.errors.username_length'),
        variant: 'destructive'
      });
      return;
    }

    // Validate address length
    if (formData.address && formData.address.length < 10) {
      toast({
        title: t('common.error'),
        description: t('registration.errors.address_length'),
        variant: 'destructive'
      });
      return;
    }

    // Validate terms acceptance for non-emergency registration
    if (!isEmergencyMode && !formData.acceptTerms) {
      toast({
        title: t('common.error'),
        description: t('registration.errors.accept_terms'),
        variant: 'destructive'
      });
      return;
    }

    // Combine first and last name for compatibility
    const profileData = {
      ...formData,
      name: `${formData.firstName} ${formData.lastName}`.trim()
    };

    // Save to localStorage as universal profile
    localStorage.setItem('userProfile', JSON.stringify(profileData));
    // Keep ambulance profile for backward compatibility
    localStorage.setItem('ambulanceProfile', JSON.stringify(profileData));
    
    setRegistered(true);
    
    toast({
      title: t('common.success'),
      description: t('registration.success.profile_saved')
    });
    
    // Navigate based on emergency mode
    navigate(isEmergencyMode ? '/ambulance' : '/');
  };

  const handleSkip = () => {
    // Still mark as registered but with minimal data
    const minimalProfile = { name: 'Guest User', mobile: '', registered: false };
    localStorage.setItem('userProfile', JSON.stringify(minimalProfile));
    setRegistered(true);
    
    navigate(isEmergencyMode ? '/ambulance' : '/');
  };

  return (
    <div className="h-screen bg-gradient-to-br from-primary/5 via-white to-accent/5 flex flex-col">
      <Header />
      {/* Emergency Status Banner */}
      <div className="bg-primary text-primary-foreground text-center py-4 shadow-md">
        <div className="flex items-center justify-center space-x-3">
          <div className="bg-white/20 rounded-lg p-2">
            <MdAccountCircle className="h-6 w-6" />
          </div>
          <div className="text-xl font-bold">CarePoint</div>
        </div>
        <div className="text-sm font-medium mt-1">
          {isEmergencyMode ? t('registration.emergency_registration') : t('registration.welcome_message')}
        </div>
      </div>

      <main className="flex-1 container mx-auto px-6 py-4 max-w-lg flex flex-col">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/30">
            <h1 className="text-2xl font-bold text-foreground mb-2">
              {isEmergencyMode ? t('registration.quick_registration') : t('registration.complete_profile')}
            </h1>
            <p className="text-base text-muted-foreground">
              {isEmergencyMode 
                ? t('registration.register_quickly')
                : t('registration.get_access')
              }
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {/* Essential Information Card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/30 mb-4">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center">
              <div className="w-3 h-3 bg-primary rounded-full mr-3"></div>
              {t('registration.essential_information')}
            </h2>
            
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-5">
                <div>
                  <Label htmlFor="firstName" className="text-base font-medium text-foreground block mb-2">
                    {t('registration.first_name')} *
                  </Label>
                  <Input
                    id="firstName"
                    type="text"
                    placeholder={t('registration.placeholders.first_name')}
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className="h-12 text-base border-2 focus:border-primary rounded-xl"
                  />
                </div>

                <div>
                  <Label htmlFor="lastName" className="text-base font-medium text-foreground block mb-2">
                    {t('registration.last_name')} *
                  </Label>
                  <Input
                    id="lastName"
                    type="text"
                    placeholder={t('registration.placeholders.last_name')}
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className="h-12 text-base border-2 focus:border-primary rounded-xl"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="mobile" className="text-base font-medium text-foreground block mb-2">
                  {t('registration.mobile_required')} *
                </Label>
                <Input
                  id="mobile"
                  type="tel"
                  placeholder={t('registration.placeholders.mobile')}
                  value={formData.mobile}
                  onChange={(e) => handleInputChange('mobile', e.target.value)}
                  className="h-12 text-base border-2 focus:border-primary rounded-xl"
                />
              </div>

              <div>
                <Label htmlFor="nic" className="text-base font-medium text-foreground block mb-2">
                  {t('registration.nic_passport')} *
                </Label>
                <Input
                  id="nic"
                  type="text"
                  placeholder={t('registration.placeholders.nic')}
                  value={formData.nic}
                  onChange={(e) => handleInputChange('nic', e.target.value)}
                  className="h-12 text-base border-2 focus:border-primary rounded-xl"
                />
              </div>

              <div>
                <Label htmlFor="address" className="text-base font-medium text-foreground block mb-2">
                  {t('registration.address_minimum')} *
                </Label>
                <Textarea
                  id="address"
                  placeholder={t('registration.placeholders.address')}
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  className="min-h-16 text-base border-2 focus:border-primary rounded-xl resize-none"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-base font-medium text-foreground block mb-2">
                  {t('registration.email')}
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={t('registration.placeholders.email')}
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="h-12 text-base border-2 focus:border-primary rounded-xl"
                />
              </div>

              <div>
                <Label htmlFor="password" className="text-base font-medium text-foreground block mb-2">
                  {t('registration.password')}
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder={t('registration.placeholders.password')}
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className="h-12 text-base border-2 focus:border-primary rounded-xl"
                />
              </div>

              <div>
                <Label htmlFor="confirmPassword" className="text-base font-medium text-foreground block mb-2">
                  {t('registration.confirm_password')}
                </Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder={t('registration.placeholders.confirm_password')}
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  className="h-12 text-base border-2 focus:border-primary rounded-xl"
                />
              </div>

              <div>
                <Label htmlFor="landPhone" className="text-base font-medium text-foreground block mb-2">
                  {t('registration.land_phone')}
                </Label>
                <Input
                  id="landPhone"
                  type="tel"
                  placeholder={t('registration.placeholders.land_phone')}
                  value={formData.landPhone}
                  onChange={(e) => handleInputChange('landPhone', e.target.value)}
                  className="h-12 text-base border-2 focus:border-primary rounded-xl"
                />
              </div>

              <div>
                <Label htmlFor="username" className="text-base font-medium text-foreground block mb-2">
                  {t('registration.username')}
                </Label>
                <Input
                  id="username"
                  type="text"
                  placeholder={t('registration.placeholders.username')}
                  value={formData.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  className="h-12 text-base border-2 focus:border-primary rounded-xl"
                />
              </div>

              <div>
                <Label htmlFor="emergency_contact" className="text-base font-medium text-foreground block mb-2">
                  {t('registration.emergency_contact')}
                </Label>
                <Input
                  id="emergency_contact"
                  type="tel"
                  placeholder={t('registration.placeholders.emergency_contact')}
                  value={formData.emergencyContact}
                  onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                  className="h-12 text-base border-2 focus:border-accent rounded-xl"
                />
              </div>
            </div>
          </div>

          {/* Medical Information Card - Only show if emergency mode or user wants it */}
          {(isEmergencyMode || formData.consentMedical) && (
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/30 mb-4">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <MdMedicalServices className="h-4 w-4 text-emergency mr-3" />
                {t('registration.medical_information')}
              </h2>
              
              <div className="space-y-5">
                <div>
                  <Label htmlFor="allergies" className="text-base font-medium text-foreground block mb-2">
                    {t('registration.allergies_medications')}
                  </Label>
                  <Textarea
                    id="allergies"
                    placeholder={t('registration.placeholders.allergies')}
                    value={formData.allergies}
                    onChange={(e) => handleInputChange('allergies', e.target.value)}
                    className="min-h-16 text-base border-2 focus:border-primary rounded-xl resize-none"
                  />
                </div>

                <div>
                  <Label htmlFor="chronic_conditions" className="text-base font-medium text-foreground block mb-2">
                    {t('registration.chronic_conditions_full')}
                  </Label>
                  <Textarea
                    id="chronic_conditions"
                    placeholder={t('registration.placeholders.chronic_conditions')}
                    value={formData.chronicConditions}
                    onChange={(e) => handleInputChange('chronicConditions', e.target.value)}
                    className="min-h-16 text-base border-2 focus:border-primary rounded-xl resize-none"
                  />
                </div>
              </div>
            </div>
          )}


          {/* Transportation Services Card */}
          {!isEmergencyMode && (
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/30 mb-4">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <MdDirectionsBus className="h-4 w-4 text-blue-600 mr-3" />
                {t('registration.transportation_services')}
              </h2>
              
              <div className="space-y-5">
                <div>
                  <Label htmlFor="preferred_transport" className="text-base font-medium text-foreground block mb-2">
                    {t('registration.preferred_transport')}
                  </Label>
                  <Input
                    id="preferred_transport"
                    type="text"
                    placeholder={t('registration.placeholders.preferred_transport')}
                    value={formData.preferredTransport}
                    onChange={(e) => handleInputChange('preferredTransport', e.target.value)}
                    className="h-12 text-base border-2 focus:border-blue-500 rounded-xl"
                  />
                </div>

                <div>
                  <Label htmlFor="frequent_routes" className="text-base font-medium text-foreground block mb-2">
                    {t('registration.frequent_routes')}
                  </Label>
                  <Textarea
                    id="frequent_routes"
                    placeholder={t('registration.placeholders.frequent_routes')}
                    value={formData.frequentRoutes}
                    onChange={(e) => handleInputChange('frequentRoutes', e.target.value)}
                    className="min-h-16 text-base border-2 focus:border-blue-500 rounded-xl resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* CEB Account Subscription Card */}
          {!isEmergencyMode && (
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/30 mb-4">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <MdElectricBolt className="h-4 w-4 text-yellow-600 mr-3" />
                {t('registration.ceb_account_subscription')}
              </h2>
              
              <div className="space-y-5">
                <div>
                  <Label htmlFor="ceb_account_name" className="text-base font-medium text-foreground block mb-2">
                    {t('registration.account_name')}
                  </Label>
                  <Input
                    id="ceb_account_name"
                    type="text"
                    placeholder={t('registration.placeholders.account_name')}
                    value={formData.cebAccountNumber}
                    onChange={(e) => handleInputChange('cebAccountNumber', e.target.value)}
                    className="h-12 text-base border-2 focus:border-yellow-500 rounded-xl"
                  />
                </div>

                <div>
                  <Label htmlFor="ceb_premises_id" className="text-base font-medium text-foreground block mb-2">
                    {t('registration.premises_id')}
                  </Label>
                  <Input
                    id="ceb_premises_id"
                    type="text"
                    placeholder={t('registration.placeholders.premises_id')}
                    value={formData.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    className="h-12 text-base border-2 focus:border-yellow-500 rounded-xl"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Water Services Card */}
          {!isEmergencyMode && (
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/30 mb-4">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <div className="w-4 h-4 bg-blue-600 rounded-full mr-3"></div>
                {t('registration.utility_services')}
              </h2>
              
              <div className="space-y-5">
                <div>
                  <Label htmlFor="nwsdb_account" className="text-base font-medium text-foreground block mb-2">
                    {t('registration.nwsdb_account_number')}
                  </Label>
                  <Input
                    id="nwsdb_account"
                    type="text"
                    placeholder={t('registration.placeholders.nwsdb_account')}
                    value={formData.nwsdbAccountNumber}
                    onChange={(e) => handleInputChange('nwsdbAccountNumber', e.target.value)}
                    className="h-12 text-base border-2 focus:border-blue-500 rounded-xl"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Service Preferences Card */}
          {!isEmergencyMode && (
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/30 mb-4">
              <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <MdSettings className="h-4 w-4 text-purple-600 mr-3" />
                {t('registration.service_preferences')}
              </h2>
              
              <div className="space-y-5">
                <div>
                  <Label htmlFor="preferred_language" className="text-base font-medium text-foreground block mb-2">
                    {t('registration.preferred_language')}
                  </Label>
                  <Input
                    id="preferred_language"
                    type="text"
                    placeholder="English, Sinhala, Tamil"
                    value={formData.preferredLanguage}
                    onChange={(e) => handleInputChange('preferredLanguage', e.target.value)}
                    className="h-12 text-base border-2 focus:border-purple-500 rounded-xl"
                  />
                </div>

                <div>
                  <Label htmlFor="notification_preferences" className="text-base font-medium text-foreground block mb-2">
                    {t('registration.notification_preferences')}
                  </Label>
                  <Textarea
                    id="notification_preferences"
                    placeholder={t('registration.placeholders.notification_preferences')}
                    value={formData.notificationPreferences}
                    onChange={(e) => handleInputChange('notificationPreferences', e.target.value)}
                    className="min-h-16 text-base border-2 focus:border-purple-500 rounded-xl resize-none"
                  />
                </div>

                <div>
                  <Label htmlFor="service_history" className="text-base font-medium text-foreground block mb-2">
                    {t('registration.service_history')}
                  </Label>
                  <Textarea
                    id="service_history"
                    placeholder={t('registration.placeholders.service_history')}
                    value={formData.serviceHistory}
                    onChange={(e) => handleInputChange('serviceHistory', e.target.value)}
                    className="min-h-16 text-base border-2 focus:border-purple-500 rounded-xl resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Terms and Conditions */}
          {!isEmergencyMode && (
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/30 mb-4">
              <div className="flex items-start space-x-3">
                <input
                  type="checkbox"
                  id="acceptTerms"
                  checked={formData.acceptTerms}
                  onChange={(e) => handleInputChange('acceptTerms', e.target.checked)}
                  className="mt-1 w-5 h-5 text-primary border-2 border-border rounded focus:ring-primary"
                />
                <div className="flex-1">
                  <Label htmlFor="acceptTerms" className="text-base font-medium text-foreground cursor-pointer">
                    {t('registration.accept_terms_desc')}
                  </Label>
                </div>
              </div>
            </div>
          )}

          {/* Privacy Settings Card */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/30 mb-6">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center">
              <MdSecurity className="h-4 w-4 text-primary mr-3" />
              {t('registration.privacy_settings')}
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-start justify-between p-4 bg-primary/5 rounded-xl border border-primary/20">
                <div className="flex-1 mr-4">
                  <Label htmlFor="consent_location" className="text-base font-medium text-foreground block mb-1">
                    {t('registration.consent_location_full')}
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    {t('registration.consent_location_desc')}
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
                    {t('registration.consent_medical_full')}
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    {t('registration.consent_medical_desc')}
                  </p>
                </div>
                <Switch
                  id="consent_medical"
                  checked={formData.consentMedical}
                  onCheckedChange={(checked) => handleInputChange('consentMedical', checked)}
                  className="flex-shrink-0"
                />
              </div>

              <div className="flex items-start justify-between p-4 bg-primary/5 rounded-xl border border-primary/20">
                <div className="flex-1 mr-4">
                  <Label htmlFor="consent_data" className="text-base font-medium text-foreground block mb-1">
                    {t('registration.consent_data_sharing')}
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    {t('registration.consent_data_sharing_desc')}
                  </p>
                </div>
                <Switch
                  id="consent_data"
                  checked={formData.consentDataSharing}
                  onCheckedChange={(checked) => handleInputChange('consentDataSharing', checked)}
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
              className="w-full h-14 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
            >
              {t('registration.save')}
            </Button>

            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                onClick={handleSkip}
                className="min-h-12 py-3 px-4 text-sm sm:text-base font-medium rounded-xl border-2 hover:bg-muted whitespace-normal text-center leading-tight"
              >
                {t('registration.skip_now')}
              </Button>

              <Button
                variant="ghost"
                onClick={() => navigate('/')}
                className="min-h-12 py-3 px-4 text-sm sm:text-base font-medium rounded-xl hover:bg-muted whitespace-normal text-center leading-tight"
              >
                {t('registration.go_back')}
              </Button>
          </div>
        </div>
      </main>

      {/* Emergency Access Button - only show if not in emergency mode */}
      {!isEmergencyMode && <EmergencyAccessButton />}
    </div>
  );
}
