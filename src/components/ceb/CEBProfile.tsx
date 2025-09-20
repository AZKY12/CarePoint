import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { MdEdit, MdPerson } from 'react-icons/md';
import { toast } from 'sonner';

export function CEBProfile() {
  const { t } = useTranslation();
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [profileData, setProfileData] = useState({
    name: 'A.M. AJWATH',
    mobilePhone: '0768809150',
    landPhone: '',
    email: 'azkysarafath@gmail.com'
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleEditProfile = () => {
    toast.success(t('ceb.profile.profile_updated'));
    setShowEditProfile(false);
  };

  const handleChangePassword = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error(t('ceb.profile.passwords_mismatch'));
      return;
    }
    toast.success(t('ceb.profile.password_changed'));
    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setShowChangePassword(false);
  };

  return (
    <div className="p-4 max-w-md mx-auto space-y-4">
      {/* Profile Header */}
      <Card>
        <CardContent className="p-6 text-center">
          <div className="bg-gradient-to-br from-accent to-primary rounded-full w-24 h-24 mx-auto mb-4 flex items-center justify-center border-4 border-emergency">
            <MdPerson className="h-12 w-12 text-white" />
          </div>
          <h2 className="text-xl font-bold text-emergency mb-2">{profileData.name}</h2>
          <div className="space-y-2 text-left">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                📱
              </div>
              <div>
                <p className="text-lg font-medium text-foreground">{profileData.mobilePhone}</p>
                <p className="text-sm text-muted-foreground">Mobile phone number</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                📞
              </div>
              <div>
                <p className="text-lg font-medium text-foreground">
                  {profileData.landPhone || t('ceb.profile.not_provided')}
                </p>
                <p className="text-sm text-muted-foreground">Land phone number</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="space-y-3">
        <Dialog open={showEditProfile} onOpenChange={setShowEditProfile}>
          <DialogTrigger asChild>
            <Button 
              variant="outline" 
              className="w-full h-12 rounded-full border-2 border-emergency/30 text-emergency hover:bg-emergency/10"
            >
              {t('ceb.profile.edit_profile')}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-center text-emergency">{t('ceb.profile.edit_profile')}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>{t('ceb.profile.full_name')}</Label>
                <Input
                  value={profileData.name}
                  onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                  className="mt-1"
                />
              </div>
              <div>
                <Label>{t('ceb.profile.mobile_phone')}</Label>
                <Input
                  value={profileData.mobilePhone}
                  onChange={(e) => setProfileData({...profileData, mobilePhone: e.target.value})}
                  className="mt-1"
                />
              </div>
              <div>
                <Label>{t('ceb.profile.land_phone')}</Label>
                <Input
                  value={profileData.landPhone}
                  onChange={(e) => setProfileData({...profileData, landPhone: e.target.value})}
                  placeholder={t('ceb.profile.optional')}
                  className="mt-1"
                />
              </div>
              <div>
                <Label>{t('ceb.payment.email_address')}</Label>
                <Input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                  className="mt-1"
                />
              </div>
              <div className="flex space-x-3">
                <Button variant="outline" onClick={() => setShowEditProfile(false)} className="flex-1">
                  {t('common.cancel')}
                </Button>
                <Button onClick={handleEditProfile} className="flex-1 bg-emergency hover:bg-emergency-hover">
                  {t('ceb.profile.save_changes')}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={showChangePassword} onOpenChange={setShowChangePassword}>
          <DialogTrigger asChild>
            <Button 
              variant="outline" 
              className="w-full h-12 rounded-full border-2 border-emergency/30 text-emergency hover:bg-emergency/10"
            >
              {t('ceb.profile.change_password')}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle className="text-center text-emergency">{t('ceb.profile.change_password')}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label>{t('ceb.profile.current_password')}</Label>
                <Input
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                  className="mt-1"
                />
              </div>
              <div>
                <Label>{t('ceb.profile.new_password')}</Label>
                <Input
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                  className="mt-1"
                />
              </div>
              <div>
                <Label>{t('ceb.profile.confirm_password')}</Label>
                <Input
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                  className="mt-1"
                />
              </div>
              <div className="flex space-x-3">
                <Button variant="outline" onClick={() => setShowChangePassword(false)} className="flex-1">
                  {t('common.cancel')}
                </Button>
                <Button onClick={handleChangePassword} className="flex-1 bg-emergency hover:bg-emergency-hover">
                  {t('ceb.profile.update_password')}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Button 
          variant="outline" 
          className="w-full h-12 rounded-full border-2 border-emergency/30 text-emergency hover:bg-emergency/10"
        >
          {t('ceb.profile.subscribe_account')}
        </Button>
      </div>

      {/* Account Information */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold text-emergency mb-3">{t('ceb.profile.account_information')}</h3>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('ceb.profile.customer_id')}</span>
              <span className="font-medium">CEB001234</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('ceb.profile.registration_date')}</span>
              <span className="font-medium">2025-01-15</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('ceb.profile.account_status')}</span>
              <span className="font-medium text-success">{t('ceb.profile.active')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('ceb.profile.linked_accounts')}</span>
              <span className="font-medium">{t('ceb.profile.electricity_accounts', { count: 2 })}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notifications Settings */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-semibold text-emergency mb-3">{t('ceb.profile.notification_preferences')}</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-foreground">{t('ceb.profile.bill_reminders')}</span>
              <div className="w-12 h-6 bg-success rounded-full relative">
                <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5"></div>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-foreground">{t('ceb.profile.outage_alerts')}</span>
              <div className="w-12 h-6 bg-success rounded-full relative">
                <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5"></div>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-foreground">{t('ceb.profile.payment_confirmations')}</span>
              <div className="w-12 h-6 bg-muted rounded-full relative">
                <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5"></div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}