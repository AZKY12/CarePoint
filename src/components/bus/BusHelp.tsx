import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { MdPhone, MdEmail, MdChat, MdWhatsapp } from 'react-icons/md';
import { toast } from 'sonner';
import { ServiceTile } from '@/components/ui/ServiceTile';

export function BusHelp() {
  const { t } = useTranslation();
  
  const handleContact = (method: string) => {
    switch (method) {
      case 'whatsapp':
        toast.success(t('bus.help.contact_actions.whatsapp'));
        break;
      case 'email':
        toast.success(t('bus.help.contact_actions.email'));
        break;
      case 'phone':
        toast.success(t('bus.help.contact_actions.phone'));
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary via-accent to-primary">
      {/* Compact Header */}
      <div className="bg-primary text-primary-foreground p-3 sm:p-4">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 sm:w-8 sm:h-8 bg-primary-foreground/20 rounded-lg flex items-center justify-center">
            <MdPhone className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <h1 className="text-lg sm:text-xl font-semibold">{t('bus.help.title')}</h1>
        </div>
      </div>

      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-6 space-y-4 sm:space-y-6">
        {/* Compact Hotline */}
        <div className="text-center">
          <div className="inline-block bg-card text-card-foreground px-6 sm:px-8 py-2 sm:py-3 rounded-full mb-3 sm:mb-4">
            <span className="text-base sm:text-lg">{t('bus.help.hotline')} </span>
            <span className="text-xl sm:text-2xl font-bold">{t('bus.help.hotline_number')}</span>
          </div>
          <p className="text-primary-foreground/90 text-center px-4 text-sm sm:text-base break-words whitespace-normal">
            {t('bus.help.hotline_description')}
          </p>
        </div>

        {/* Logo */}
        {/* <div className="text-center">
          <div className="inline-flex items-center gap-2 mb-4 sm:mb-6">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-primary to-accent rounded-full"></div>
            <span className="text-primary-foreground font-bold text-lg sm:text-xl">{t('bus.booking_form.title')}</span>
          </div>
        </div> */}

        {/* Contact Options */}
        <div className="bg-card/90 backdrop-blur-sm rounded-xl p-4 sm:p-6 space-y-3 sm:space-y-4">
          <ServiceTile
            icon={<MdWhatsapp className="h-5 w-5 sm:h-6 sm:w-6" />}
            title={t('bus.help.whatsapp_chat')}
            onClick={() => handleContact('whatsapp')}
            className="bg-success/10 hover:bg-success/20 border-success/30"
          />

          <ServiceTile
            icon={<MdEmail className="h-5 w-5 sm:h-6 sm:w-6" />}
            title={t('bus.help.email_us')}
            onClick={() => handleContact('email')}
            className="bg-accent/10 hover:bg-accent/20 border-accent/30"
          />

          <ServiceTile
            icon={<MdPhone className="h-5 w-5 sm:h-6 sm:w-6" />}
            title={t('bus.help.customer_care')}
            onClick={() => handleContact('phone')}
            className="bg-primary/10 hover:bg-primary/20 border-primary/30"
          />
        </div>

        {/* Company Information */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 text-primary-foreground text-xs sm:text-sm">
          <Card className="bg-card/20 border-card/30">
            <CardContent className="p-3 sm:p-4 text-center">
              <div className="inline-flex items-center gap-2 mb-2">
                <div className="w-4 h-4 sm:w-6 sm:h-6 bg-gradient-to-r from-primary to-accent rounded-full"></div>
                <span className="font-bold text-card-foreground">{t('bus.help.company_info.eseat')}</span>
              </div>
              <div className="space-y-1 text-card-foreground/80">
                <p className="font-semibold break-words">{t('bus.help.company_info.hands_global')}</p>
                <p className="break-words whitespace-normal">{t('bus.help.company_info.hands_address')}</p>
                <p>{t('bus.help.hotline')}: {t('bus.help.hotline_number')}</p>
                <p>info@eseat.lk</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/20 border-card/30">
            <CardContent className="p-3 sm:p-4 text-center">
              <div className="inline-flex items-center justify-center w-12 h-6 sm:w-16 sm:h-8 bg-accent rounded-full mb-2">
                <div className="text-accent-foreground font-bold text-xs">
                  {t('bus.help.company_info.sltb')}
                </div>
              </div>
              <div className="space-y-1 text-card-foreground/80">
                <p className="font-semibold break-words">{t('bus.help.company_info.sltb_full')}</p>
                <p className="break-words whitespace-normal">{t('bus.help.company_info.sltb_address')}</p>
                <p>{t('bus.help.company_info.sltb_phone')}</p>
                <p>{t('bus.help.company_info.sltb_fax')}</p>
                <p>{t('bus.help.company_info.sltb_email')}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}