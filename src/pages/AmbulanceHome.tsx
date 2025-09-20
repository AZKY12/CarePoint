import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { EmergencyButton } from '@/components/ui/EmergencyButton';
import { MdLocalHospital, MdPerson, MdPhone } from 'react-icons/md';
import ambulanceIllustration from '@/assets/ambulance-illustration.png';
export default function AmbulanceHome() {
  const {
    t
  } = useTranslation();
  const navigate = useNavigate();
  return <div className="h-screen bg-background flex flex-col">
      <Header />
      {/* Emergency Header */}
      <div className="bg-emergency text-emergency-foreground text-center py-1">
        <div className="flex items-center justify-center space-x-2">
          <div className="bg-white/20 rounded-lg p-1">
            <MdLocalHospital className="h-4 w-4" />
          </div>
          <div className="text-sm font-bold">1990</div>
        </div>
        <div className="text-xs font-medium">
          {t('ambulance.emergency_header')}
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-6 py-6 max-w-lg flex flex-col">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/30">
            <div className="mb-6">
              <img 
                src={ambulanceIllustration} 
                alt="Ambulance Emergency Services" 
                className="w-32 h-32 mx-auto object-contain"
              />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-3">
              {t('ambulance.welcome', 'Emergency Medical Services')}
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              {t('ambulance.subtitle', 'Fast, reliable emergency response when you need it most')}
            </p>
          </div>
        </div>

        <div className="flex-1 flex flex-col justify-center space-y-6">
          {/* Emergency Call Button - Large and Prominent */}
          <div>
            <EmergencyButton />
          </div>

          {/* Action Cards */}
          <div className="space-y-4">
            {/* Register Card */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="bg-primary/10 p-3 rounded-xl">
                    <MdPerson className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {t('ambulance.register_title', 'Register Profile')}
                    </h3>
                    <p className="text-base text-muted-foreground">
                      {t('ambulance.register_subtitle', 'Save your details for faster service')}
                    </p>
                  </div>
                </div>
                <Button 
                  onClick={() => navigate('/ambulance/register')} 
                  className="h-12 px-6 text-base font-semibold bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl"
                >
                  {t('ambulance.update_profile', 'Update Profile')}
                </Button>
              </div>
            </div>

            {/* Direct Dial Card */}
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="bg-emergency/10 p-3 rounded-xl">
                    <MdPhone className="h-6 w-6 text-emergency" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {t('ambulance.direct_call', 'Direct Emergency Call')}
                    </h3>
                    <p className="text-base text-muted-foreground">
                      {t('ambulance.backup_option', 'If app is unavailable')}
                    </p>
                  </div>
                </div>
                <a 
                  href="tel:1990" 
                  className="bg-emergency hover:bg-emergency/90 text-emergency-foreground px-6 py-3 rounded-xl font-bold text-xl transition-colors shadow-lg"
                >
                  1990
                </a>
              </div>
            </div>
          </div>

          {/* Exit Button */}
          <div className="pt-4">
            <Button 
              variant="outline" 
              onClick={() => navigate('/')} 
              className="w-full h-14 text-lg font-semibold rounded-xl border-2 bg-white/90 hover:bg-white backdrop-blur-sm shadow-lg"
            >
              {t('ambulance.exit')}
            </Button>
          </div>
        </div>
      </main>

      {/* Copyright Footer */}
      <div className="bg-warning text-warning-foreground text-center py-1">
        <p className="text-xs font-medium">
          {t('ambulance.copyright')}
        </p>
      </div>
    </div>;
}