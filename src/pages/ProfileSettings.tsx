import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent } from '@/components/ui/card';
import { MdPerson } from 'react-icons/md';
import { useAppStore } from '@/store/useAppStore';
import { getProfile, updateProfile } from '@/api/mockApi';
import { useToast } from '@/hooks/use-toast';

export default function ProfileSettings() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { settings, updateSettings } = useAppStore();
  const { toast } = useToast();
  
  const [profile, setProfile] = useState({
    name: '',
    phone: '',
    emergencyContact: '',
    medicalNotes: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getProfile();
        setProfile(data);
      } catch (error) {
        console.error('Failed to load profile:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateProfile(profile);
      toast({
        title: t('common.success'),
        description: 'Profile updated successfully'
      });
    } catch (error) {
      toast({
        title: t('common.error'),
        description: 'Failed to update profile',
        variant: 'destructive'
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSettingChange = (key: string, value: any) => {
    updateSettings({ [key]: value });
    
    // Apply language change immediately
    if (key === 'language') {
      i18n.changeLanguage(value);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="container mx-auto px-4 py-6 max-w-md flex items-center justify-center min-h-[50vh]">
          <div className="loading-spinner"></div>
        </main>
      </div>
    );
  }

  return (
    <div className="h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-3 max-w-md flex flex-col">
        <div className="text-center mb-4">
          <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-2 flex items-center justify-center">
            <MdPerson className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-xl font-bold text-foreground">
            {t('profile.title')}
          </h1>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto">
          {/* Personal Information */}
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-3 text-sm">Personal Information</h3>
              <div className="space-y-3">
                <div>
                  <Label htmlFor="name" className="text-sm">{t('profile.name')}</Label>
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="mt-1 h-9 text-sm"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-sm">{t('profile.phone')}</Label>
                  <Input
                    id="phone"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="mt-1 h-9 text-sm"
                  />
                </div>
                <div>
                  <Label htmlFor="emergency" className="text-sm">{t('profile.emergency_contact')}</Label>
                  <Input
                    id="emergency"
                    value={profile.emergencyContact}
                    onChange={(e) => setProfile({ ...profile, emergencyContact: e.target.value })}
                    className="mt-1 h-9 text-sm"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* App Settings */}
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-3 text-sm">App Settings</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-sm">{t('profile.language')}</Label>
                  <div className="text-xs text-muted-foreground">
                    {settings.language.toUpperCase()}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <Label htmlFor="text-size" className="text-sm">{t('profile.text_size')}</Label>
                  <select
                    id="text-size"
                    value={settings.textSize}
                    onChange={(e) => handleSettingChange('textSize', e.target.value)}
                    className="px-2 py-1 border border-border rounded-md text-xs"
                  >
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                  </select>
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="high-contrast" className="text-sm">{t('profile.high_contrast')}</Label>
                  <Switch
                    id="high-contrast"
                    checked={settings.highContrast}
                    onCheckedChange={(checked) => handleSettingChange('highContrast', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="biometrics" className="text-sm">{t('profile.biometrics')}</Label>
                  <Switch
                    id="biometrics"
                    checked={settings.useBiometrics}
                    onCheckedChange={(checked) => handleSettingChange('useBiometrics', checked)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Actions */}
        <div className="mt-3 space-y-2">
          <PrimaryButton
            variant="primary"
            onClick={handleSave}
            loading={saving}
            className="h-9 text-sm"
          >
            {t('profile.save')}
          </PrimaryButton>

          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="w-full h-9 text-sm"
          >
            {t('common.back')}
          </Button>
        </div>
      </main>
    </div>
  );
}