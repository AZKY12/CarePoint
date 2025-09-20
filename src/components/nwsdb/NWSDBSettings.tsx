import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { 
  MdPerson, 
  MdLock, 
  MdNotifications, 
  MdInfo, 
  MdLogout,
  MdManageAccounts,
  MdChevronRight,
  MdSettings
} from 'react-icons/md';
import { toast } from 'sonner';

export function NWSDBSettings() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    name: t('nwsdb.hardcoded_translations.john_silva'),
    email: 'john.silva@email.com',
    phone: '+94 77 123 4567',
    address: 'No. 123, Galle Road, Colombo 03'
  });
  const [notifications, setNotifications] = useState({
    billReminders: true,
    interruptions: true,
    payments: true,
    maintenance: false
  });

  const handleProfileUpdate = () => {
    toast.success(t('nwsdb.success_messages.profile_updated'));
  };

  const handlePasswordChange = () => {
    toast.success(t('nwsdb.success_messages.password_change_sent'));
  };

  const handleLogout = () => {
    toast.success(t('nwsdb.success_messages.logged_out'));
    navigate('/');
  };

  return (
    <div className="space-y-4 p-4">
      {/* Profile Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-base">
            <MdManageAccounts className="h-5 w-5" />
            <span>{t('nwsdb.manage_accounts')}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
              <div>
                <p className="font-medium text-sm">{t('nwsdb.hardcoded_translations.home_silva')}</p>
                <p className="text-xs text-muted-foreground">WB-7195283615</p>
              </div>
              <MdChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
            <Button variant="outline" className="w-full flex items-center justify-between h-10 px-2">
              <span className="text-xs sm:text-sm break-words flex-1 text-left">{t('nwsdb.add_new_account')}</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Edit Profile */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-base">
            <MdPerson className="h-5 w-5" />
            <span>{t('nwsdb.edit_profile')}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="w-full flex items-center justify-between">
                <span>{t('nwsdb.update_profile_information')}</span>
                <MdChevronRight className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('nwsdb.edit_profile')}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">{t('nwsdb.full_name')}</Label>
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) => setProfile({...profile, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{t('nwsdb.email')}</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({...profile, email: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">{t('nwsdb.phone_number')}</Label>
                  <Input
                    id="phone"
                    value={profile.phone}
                    onChange={(e) => setProfile({...profile, phone: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">{t('nwsdb.address')}</Label>
                  <Input
                    id="address"
                    value={profile.address}
                    onChange={(e) => setProfile({...profile, address: e.target.value})}
                  />
                </div>
                <Button onClick={handleProfileUpdate} className="w-full">
                  {t('nwsdb.update_profile')}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      {/* Change Password */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-base">
            <MdLock className="h-5 w-5" />
            <span>{t('nwsdb.change_password')}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="w-full flex items-center justify-between">
                <span>{t('nwsdb.update_password')}</span>
                <MdChevronRight className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('nwsdb.change_password')}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current">{t('nwsdb.current_password')}</Label>
                  <Input id="current" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new">{t('nwsdb.new_password')}</Label>
                  <Input id="new" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm">{t('nwsdb.confirm_new_password')}</Label>
                  <Input id="confirm" type="password" />
                </div>
                <Button onClick={handlePasswordChange} className="w-full">
                  {t('nwsdb.change_password')}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-base">
            <MdNotifications className="h-5 w-5" />
            <span>{t('nwsdb.notification_settings')}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm font-medium break-words">{t('nwsdb.bill_reminders')}</p>
                <p className="text-[10px] sm:text-xs text-muted-foreground break-words overflow-wrap-anywhere">{t('nwsdb.bill_reminders_desc')}</p>
              </div>
              <Switch
                checked={notifications.billReminders}
                onCheckedChange={(checked) => 
                  setNotifications({...notifications, billReminders: checked})
                }
                className="flex-shrink-0"
              />
            </div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm font-medium break-words">{t('nwsdb.water_interruptions_title')}</p>
                <p className="text-[10px] sm:text-xs text-muted-foreground break-words overflow-wrap-anywhere">{t('nwsdb.water_interruptions_desc')}</p>
              </div>
              <Switch
                checked={notifications.interruptions}
                onCheckedChange={(checked) => 
                  setNotifications({...notifications, interruptions: checked})
                }
                className="flex-shrink-0"
              />
            </div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm font-medium break-words">{t('nwsdb.payment_confirmations')}</p>
                <p className="text-[10px] sm:text-xs text-muted-foreground break-words overflow-wrap-anywhere">{t('nwsdb.payment_confirmations_desc')}</p>
              </div>
              <Switch
                checked={notifications.payments}
                onCheckedChange={(checked) => 
                  setNotifications({...notifications, payments: checked})
                }
                className="flex-shrink-0"
              />
            </div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-xs sm:text-sm font-medium break-words">{t('nwsdb.maintenance_updates')}</p>
                <p className="text-[10px] sm:text-xs text-muted-foreground break-words overflow-wrap-anywhere">{t('nwsdb.maintenance_updates_desc')}</p>
              </div>
              <Switch
                checked={notifications.maintenance}
                onCheckedChange={(checked) => 
                  setNotifications({...notifications, maintenance: checked})
                }
                className="flex-shrink-0"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* About */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-base">
            <MdInfo className="h-5 w-5" />
            <span>{t('nwsdb.about')}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('nwsdb.app_version')}:</span>
              <span className="font-medium">1.0.6 (build 1)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('nwsdb.last_updated')}:</span>
              <span className="font-medium">Aug 15, 2025</span>
            </div>
            <div className="pt-2 border-t">
              <Button variant="ghost" className="w-full text-left p-0 h-auto justify-start">
                {t('nwsdb.terms_conditions')}
              </Button>
              <Button variant="ghost" className="w-full text-left p-0 h-auto justify-start">
                {t('nwsdb.privacy_policy')}
              </Button>
              <Button variant="ghost" className="w-full text-left p-0 h-auto justify-start">
                {t('nwsdb.contact_support')}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sign Out */}
      <Card>
        <CardContent className="p-4">
          <Button 
            variant="outline" 
            onClick={handleLogout}
            className="w-full text-destructive border-destructive hover:bg-destructive/5 flex items-center justify-center space-x-2"
          >
            <MdLogout className="h-4 w-4" />
            <span>{t('nwsdb.sign_out')}</span>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}