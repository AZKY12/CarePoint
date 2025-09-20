import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { ServiceTile } from '@/components/ui/ServiceTile';
import { 
  MdLocalHospital, 
  MdElectricBolt, 
  MdWaterDrop, 
  MdTrain, 
  MdDirectionsBus 
} from 'react-icons/md';

export default function HomeDashboard() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const services = [
    {
      id: 'ambulance',
      icon: <MdLocalHospital className="h-8 w-8" />,
      title: t('home.ambulance'),
      description: t('home.ambulance_desc'),
      path: '/ambulance',
      variant: 'emergency' as const
    },
    {
      id: 'electricity',
      icon: <MdElectricBolt className="h-8 w-8" />,
      title: t('home.electricity'),
      description: t('home.electricity_desc'),
      path: '/ceb'
    },
    {
      id: 'water',
      icon: <MdWaterDrop className="h-8 w-8" />,
      title: t('home.water'),
      description: t('home.water_desc'),
      path: '/nwsdb'
    },
    {
      id: 'railway',
      icon: <MdTrain className="h-8 w-8" />,
      title: t('home.railway'),
      description: t('home.railway_desc'),
      path: '/rail'
    },
    {
      id: 'bus',
      icon: <MdDirectionsBus className="h-8 w-8" />,
      title: t('home.bus'),
      description: t('home.bus_desc'),
      path: '/bus'
    }
  ];

  return (
    <div className="h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-3 max-w-md flex flex-col">
        <div className="text-center mb-4">
          <h1 className="text-lg sm:text-xl font-bold text-foreground mb-2 leading-tight break-words">
            {t('home.title')}
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed break-words">
            {t('home.subtitle')}
          </p>
        </div>

        <div className="flex-1 grid grid-cols-1 gap-4 overflow-y-auto pb-2">
          {services.map((service) => (
            <ServiceTile
              key={service.id}
              icon={service.icon}
              title={service.title}
              description={service.description}
              onClick={() => navigate(service.path)}
              variant={service.variant}
            />
          ))}
        </div>

        {/* Quick Access Footer */}
        <div className="mt-4 pt-3 border-t border-border">
          <div className="flex justify-around">
            <button 
              onClick={() => navigate('/bookings')}
              className="flex flex-col items-center space-y-1 text-muted-foreground hover:text-primary transition-colors min-w-0 flex-1"
            >
              <MdTrain className="h-4 w-4 flex-shrink-0" />
              <span className="text-xs text-center break-words leading-tight">{t('navigation.bookings')}</span>
            </button>
            <button 
              onClick={() => navigate('/profile')}
              className="flex flex-col items-center space-y-1 text-muted-foreground hover:text-primary transition-colors min-w-0 flex-1"
            >
              <MdLocalHospital className="h-4 w-4 flex-shrink-0" />
              <span className="text-xs text-center break-words leading-tight">{t('navigation.profile')}</span>
            </button>
            <button 
              onClick={() => navigate('/help')}
              className="flex flex-col items-center space-y-1 text-muted-foreground hover:text-primary transition-colors min-w-0 flex-1"
            >
              <MdLocalHospital className="h-4 w-4 flex-shrink-0" />
              <span className="text-xs text-center break-words leading-tight">{t('navigation.help')}</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}