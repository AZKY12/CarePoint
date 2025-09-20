import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { MdEdit, MdLock, MdDelete, MdInfo, MdDescription, MdPrivacyTip, MdLogout, MdArrowBack } from 'react-icons/md';
import { toast } from 'sonner';

export function BusProfile() {
  const { t } = useTranslation();
  const [showMenu, setShowMenu] = useState(false);
  
  const handleEditProfile = () => {
    toast.info(t('bus.profile.actions.edit_profile'));
  };

  const handleResetPassword = () => {
    toast.info(t('bus.profile.actions.reset_password'));
  };

  const handleDeleteAccount = () => {
    toast.error(t('bus.profile.actions.delete_account'));
  };

  const handleLogout = () => {
    toast.success(t('bus.profile.actions.logout'));
  };

  const handleMenuClick = (action: string) => {
    switch (action) {
      case 'about':
        toast.info(t('bus.profile.actions.about'));
        break;
      case 'terms':
        toast.info(t('bus.profile.actions.terms'));
        break;
      case 'privacy':
        toast.info(t('bus.profile.actions.privacy'));
        break;
      case 'logout':
        handleLogout();
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary via-accent to-primary">
      {/* Compact Header */}
      <div className="bg-primary text-primary-foreground p-3 sm:p-4">
        <div className="flex items-center gap-3">
          {showMenu && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowMenu(false)}
              className="p-1 text-primary-foreground hover:bg-primary-foreground/20"
            >
              <MdArrowBack className="h-4 w-4 sm:h-5 sm:w-5" />
            </Button>
          )}
          <h1 className="text-lg sm:text-xl font-semibold truncate">{t('bus.profile.title')}</h1>
        </div>
      </div>

      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6">
        {!showMenu ? (
          // Main Profile View
          <div className="space-y-4 sm:space-y-6">
            {/* Compact Profile Card */}
            <Card className="bg-card/95 backdrop-blur-sm">
              <CardContent className="p-4 sm:p-6 text-center">
                <Avatar className="w-16 h-16 sm:w-24 sm:h-24 mx-auto mb-3 sm:mb-4 border-4 border-primary">
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-primary text-primary-foreground text-lg sm:text-2xl font-bold">
                    A
                  </AvatarFallback>
                </Avatar>
                <h2 className="text-xl sm:text-2xl font-bold text-card-foreground mb-2 truncate">{t('bus.profile.user_info.name')}</h2>
              </CardContent>
            </Card>

            {/* Compact Profile Actions */}
            <div className="space-y-2 sm:space-y-3">
              <Card className="service-tile cursor-pointer" onClick={handleEditProfile}>
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-muted rounded-lg flex items-center justify-center">
                      <MdEdit className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
                    </div>
                    <span className="text-base sm:text-lg font-medium text-card-foreground truncate">{t('bus.profile.edit_profile')}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="service-tile cursor-pointer" onClick={handleResetPassword}>
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-muted rounded-lg flex items-center justify-center">
                      <MdLock className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
                    </div>
                    <span className="text-base sm:text-lg font-medium text-card-foreground truncate">{t('bus.profile.reset_password')}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="service-tile cursor-pointer" onClick={handleDeleteAccount}>
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-muted rounded-lg flex items-center justify-center">
                      <MdDelete className="h-4 w-4 sm:h-5 sm:w-5 text-destructive" />
                    </div>
                    <span className="text-base sm:text-lg font-medium text-card-foreground truncate">{t('bus.profile.delete_account')}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Menu Button */}
            <Button
              onClick={() => setShowMenu(true)}
              variant="outline"
              className="w-full bg-primary-foreground/20 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/30 truncate"
            >
              {t('bus.profile.more_options')}
            </Button>
          </div>
        ) : (
          // Menu View
          <div className="space-y-3 sm:space-y-4">
            {/* User Info Header */}
            <Card className="bg-primary border-primary">
              <CardContent className="p-3 sm:p-4">
                <div className="flex items-center gap-3">
                  <Avatar className="w-10 h-10 sm:w-12 sm:h-12 border-2 border-primary-foreground/30">
                    <AvatarFallback className="bg-accent text-accent-foreground font-bold text-sm sm:text-base">
                      A
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-primary-foreground">
                    <h3 className="font-semibold text-sm sm:text-base truncate">{t('bus.profile.user_info.full_name')}</h3>
                    <p className="text-xs sm:text-sm text-primary-foreground/70 truncate">{t('bus.profile.user_info.email')}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Menu Options */}
            <div className="space-y-2">
              <Card className="service-tile cursor-pointer" onClick={() => handleMenuClick('about')}>
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <MdInfo className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
                    <span className="text-base sm:text-lg font-medium text-card-foreground truncate">{t('bus.profile.about_us')}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="service-tile cursor-pointer" onClick={() => handleMenuClick('terms')}>
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <MdDescription className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
                    <span className="text-base sm:text-lg font-medium text-card-foreground truncate">{t('bus.profile.terms_conditions')}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="service-tile cursor-pointer" onClick={() => handleMenuClick('privacy')}>
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <MdPrivacyTip className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
                    <span className="text-base sm:text-lg font-medium text-card-foreground truncate">{t('bus.profile.privacy_policy')}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="service-tile cursor-pointer" onClick={() => handleMenuClick('logout')}>
                <CardContent className="p-3 sm:p-4">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <MdLogout className="h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
                    <span className="text-base sm:text-lg font-medium text-card-foreground truncate">{t('bus.profile.log_out')}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}