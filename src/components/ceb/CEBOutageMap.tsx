import { Card, CardContent } from '@/components/ui/card';
import { MdHome, MdAccessTime } from 'react-icons/md';
import { useTranslation } from 'react-i18next';

export function CEBOutageMap() {
  const { t } = useTranslation();
  return (
    <div className="p-4 max-w-md mx-auto space-y-4">
      {/* Statistics */}
      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="p-3 text-center">
            <div className="flex items-center justify-center mb-2">
              <MdHome className="h-4 w-4 text-emergency mr-1" />
              <span className="text-xs text-muted-foreground break-words leading-tight">{t('ceb.outage_map_content.total_affected')}</span>
            </div>
            <p className="text-sm sm:text-base md:text-lg font-bold text-emergency break-words leading-tight">3303 {t('ceb.outage_map_content.customers')}</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-3 text-center">
            <div className="flex items-center justify-center mb-2">
              <MdAccessTime className="h-4 w-4 text-accent mr-1" />
              <span className="text-xs text-muted-foreground break-words leading-tight">{t('ceb.outage_map_content.last_update')}</span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-foreground break-words leading-tight">25-08-16 11:57 AM</p>
          </CardContent>
        </Card>
      </div>

      {/* Map Placeholder */}
      <Card className="h-96">
        <CardContent className="p-0 h-full">
          <div className="w-full h-full bg-muted rounded-lg flex items-center justify-center relative">
            <div className="text-center">
              <p className="text-muted-foreground mb-2">{t('ceb.outage_map_content.outage_map')}</p>
              <p className="text-sm text-muted-foreground">{t('ceb.outage_map_content.interactive_map')}</p>
            </div>
            
            {/* Google Maps attribution */}
            <div className="absolute bottom-2 left-2">
              <img 
                src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjYiIGhlaWdodD0iMjYiIHZpZXdCb3g9IjAgMCA2NiAyNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjY2IiBoZWlnaHQ9IjI2IiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNMTEuMzEgMTguNzVDMTEuODEgMTguNzUgMTIuMjE1IDE4LjU5NSAxMi41MjUgMTguMjg1QzEyLjgzNSAxNy45NzUgMTIuOTkgMTcuNTcgMTIuOTkgMTcuMDdDMTIuOTkgMTYuNTcgMTIuODM1IDE2LjE2NSAxMi41MjUgMTUuODU1QzEyLjIxNSAxNS41NDUgMTEuODEgMTUuMzkgMTEuMzEgMTUuMzlDMTAuODEgMTUuMzkgMTAuNDA1IDE1LjU0NSAxMC4wOTUgMTUuODU1QzkuNzg1IDE2LjE2NSA5LjYzIDE2LjU3IDkuNjMgMTcuMDdDOS42MyAxNy41NyA5Ljc4NSAxNy45NzUgMTAuMDk1IDE4LjI4NUMxMC40MDUgMTguNTk1IDEwLjgxIDE4Ljc1IDExLjMxIDE4Ljc1WiIgZmlsbD0iIzQyODVGNCIvPgo8L3N2Zz4K" 
                alt="Google" 
                className="w-12 h-6"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Map Controls */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        <Card className="cursor-pointer hover:bg-muted/50">
          <CardContent className="p-3 text-center">
            <p className="text-sm font-medium text-foreground">{t('ceb.outage_map_content.current_outages')}</p>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:bg-muted/50">
          <CardContent className="p-3 text-center">
            <p className="text-sm font-medium text-foreground">{t('ceb.outage_map_content.planned_outages')}</p>
          </CardContent>
        </Card>
        
        <Card className="cursor-pointer hover:bg-muted/50">
          <CardContent className="p-3 text-center">
            <p className="text-sm font-medium text-foreground">{t('ceb.outage_map_content.affected_areas')}</p>
          </CardContent>
        </Card>
      </div>

      {/* Legend */}
      <Card>
        <CardContent className="p-4">
          <h3 className="font-medium mb-3">{t('ceb.outage_map_content.legend')}</h3>
          <div className="space-y-2">
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-emergency rounded-full"></div>
              <span className="text-sm">{t('ceb.outage_map_content.current_power_outage')}</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-warning rounded-full"></div>
              <span className="text-sm">{t('ceb.outage_map_content.planned_maintenance')}</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-4 h-4 bg-success rounded-full"></div>
              <span className="text-sm">{t('ceb.outage_map_content.normal_service')}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}