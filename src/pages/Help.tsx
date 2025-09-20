import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { Card, CardContent } from '@/components/ui/card';
import { 
  MdLocalHospital, 
  MdElectricBolt, 
  MdWaterDrop, 
  MdTrain, 
  MdDirectionsBus,
  MdPhone,
  MdHelpOutline
} from 'react-icons/md';

export default function Help() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const helpContacts = [
    {
      id: 'ambulance',
      title: t('help.ambulance_help'),
      phone: '1990',
      icon: MdLocalHospital,
      variant: 'emergency' as const
    },
    {
      id: 'ceb',
      title: t('help.ceb_help'),
      phone: '+94112376376',
      icon: MdElectricBolt,
      variant: 'accent' as const
    },
    {
      id: 'nwsdb',
      title: t('help.nwsdb_help'),
      phone: '+94112697777',
      icon: MdWaterDrop,
      variant: 'primary' as const
    },
    {
      id: 'rail',
      title: t('help.rail_help'),
      phone: '+94112421281',
      icon: MdTrain,
      variant: 'primary' as const
    },
    {
      id: 'bus',
      title: t('help.bus_help'),
      phone: '+94112587587',
      icon: MdDirectionsBus,
      variant: 'primary' as const
    }
  ];

  const makeCall = (phone: string) => {
    window.open(`tel:${phone}`);
  };

  return (
    <div className="h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-3 max-w-md flex flex-col">
        <div className="text-center mb-4">
          <div className="bg-accent/10 rounded-full p-4 w-16 h-16 mx-auto mb-2 flex items-center justify-center">
            <MdHelpOutline className="h-8 w-8 text-accent" />
          </div>
          <h1 className="text-xl font-bold text-foreground mb-1">
            {t('help.title')}
          </h1>
          <p className="text-sm text-muted-foreground">
            Quick access to all support numbers
          </p>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto">
          {helpContacts.map((contact) => {
            const IconComponent = contact.icon;
            return (
              <Card key={contact.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${
                        contact.variant === 'emergency' ? 'bg-emergency/10 text-emergency' :
                        contact.variant === 'accent' ? 'bg-accent/10 text-accent' :
                        'bg-primary/10 text-primary'
                      }`}>
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-sm">{contact.title}</h3>
                        <p className="text-xs text-muted-foreground">{contact.phone}</p>
                      </div>
                    </div>
                    <PrimaryButton
                      variant={contact.variant}
                      onClick={() => makeCall(contact.phone)}
                      fullWidth={false}
                      className="px-3 py-1 h-auto text-xs flex items-center space-x-1"
                    >
                      <MdPhone className="h-3 w-3" />
                      <span>Call</span>
                    </PrimaryButton>
                  </div>
                </CardContent>
              </Card>
            );
          })}
          
          {/* How to Use Guide */}
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-3 text-sm">{t('help.how_to_use')}</h3>
              <div className="space-y-2 text-xs text-muted-foreground">
                <p>• For emergency ambulance, press and hold the red button for 2 seconds</p>
                <p>• View and pay your electricity and water bills easily</p>
                <p>• Book train and bus seats with visual seat selection</p>
                <p>• All payments use OTP verification for security</p>
                <p>• Switch languages in the top right corner</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Back Button */}
        <div className="mt-3">
          <button
            onClick={() => navigate('/')}
            className="w-full py-2 text-muted-foreground hover:text-primary transition-colors text-sm"
          >
            {t('common.back')}
          </button>
        </div>
      </main>
    </div>
  );
}