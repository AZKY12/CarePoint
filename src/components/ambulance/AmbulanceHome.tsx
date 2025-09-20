import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { EmergencyButton } from '@/components/ui/EmergencyButton';
import { MdLocalHospital, MdPerson, MdPhone, MdWarning } from 'react-icons/md';
import ambulanceIllustration from '@/assets/ambulance-illustration.png';

interface AmbulanceHomeProps {
  onTabChange: (tab: string) => void;
}

export function AmbulanceHome({ onTabChange }: AmbulanceHomeProps) {
  const { t } = useTranslation();

  const notifications = [
    {
      id: 1,
      title: t('ambulance.emergency_services'),
      message: t('ambulance.available_24_7'),
      type: "info",
      timestamp: "2025-08-16 11:44:04"
    },
    {
      id: 2,
      title: t('ambulance.register_title'),
      message: t('ambulance.register_profile_desc'),
      type: "warning",
      timestamp: "2025-08-16 11:44:04"
    }
  ];

  const quickActions = [
    {
      title: t('ambulance.emergency_call'),
      description: t('ambulance.immediate_ambulance'),
      icon: MdPhone,
      action: () => onTabChange('calling'),
      color: "emergency"
    },
    {
      title: t('ambulance.update_profile'),
      description: t('ambulance.update_profile_desc'),
      icon: MdPerson,
      action: () => onTabChange('register'),
      color: "primary"
    },
    {
      title: t('ambulance.direct_dial_1990'),
      description: t('ambulance.traditional_emergency'),
      icon: MdLocalHospital,
      action: () => window.open('tel:1990'),
      color: "accent"
    }
  ];

  return (
    <div className="p-4 space-y-4">
      {/* Notifications Section */}
      <div className="space-y-3">
        {notifications.map((notification) => (
          <Card key={notification.id} className="bg-card shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <div className="bg-emergency/20 rounded-full p-2 flex-shrink-0">
                  <MdLocalHospital className="h-4 w-4 text-emergency" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-semibold text-foreground">{notification.title}</h3>
                     <Badge variant={notification.type === 'warning' ? 'destructive' : 'secondary'} className="text-xs">
                      {notification.type === 'warning' ? t('common.action_required', 'Action Required') : t('common.info', 'Info')}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{notification.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{notification.timestamp}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Emergency Services Summary */}
      <Card className="bg-gradient-to-r from-emergency to-emergency/90 text-emergency-foreground">
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <div className="bg-emergency-foreground/20 rounded-full p-2">
              <MdLocalHospital className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-bold">{t('ambulance.emergency_services')}</h2>
              <p className="text-emergency-foreground/90 text-sm">{t('ambulance.available_24_7')}</p>
            </div>
            <div className="text-right">
              <div className="text-xl font-bold">1990</div>
              <div className="text-xs">{t('ambulance.emergency_line')}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Hero Image Section */}
      <Card className="bg-card">
        <CardContent className="p-6 text-center">
          <img 
            src={ambulanceIllustration} 
            alt={t('ambulance.welcome')} 
            className="w-24 h-24 mx-auto object-contain mb-3"
          />
          <h2 className="text-lg font-bold text-foreground mb-2">
            {t('ambulance.welcome')}
          </h2>
          <p className="text-sm text-muted-foreground">
            {t('ambulance.subtitle')}
          </p>
        </CardContent>
      </Card>

      {/* Emergency Button */}
      <div className="flex justify-center">
        <EmergencyButton />
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-3">{t('ambulance.quick_actions')}</h3>
        <div className="grid grid-cols-1 gap-3">
          {quickActions.map((action, index) => (
            <Card key={index} className="bg-card hover:bg-muted/50 transition-colors cursor-pointer" onClick={action.action}>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${
                    action.color === 'emergency' ? 'bg-emergency/20 text-emergency' :
                    action.color === 'primary' ? 'bg-primary/20 text-primary' :
                    'bg-accent/20 text-accent'
                  }`}>
                    <action.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-medium text-foreground">{action.title}</h4>
                    <p className="text-xs text-muted-foreground">{action.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}