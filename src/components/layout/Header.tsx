import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { MdPhone, MdLanguage } from 'react-icons/md';
import { useAppStore } from '@/store/useAppStore';
import { LanguageSelector } from './LanguageSelector';
import { useState } from 'react';

export function Header() {
  const { t } = useTranslation();
  const [showLanguageSelector, setShowLanguageSelector] = useState(false);

  return (
    <header className="bg-card border-b border-border px-4 py-3 flex items-center justify-between">
      <div className="flex items-center space-x-2">
        <h1 className="text-xl font-semibold text-primary">{t('home.title')}</h1>
      </div>
      
      <div className="flex items-center space-x-2">
        {/* Help/Emergency Call */}
        <Button
          variant="outline"
          size="sm"
          className="flex items-center space-x-1"
          onClick={() => window.open('tel:1990')}
        >
          <MdPhone className="h-4 w-4 text-emergency" />
          <span className="hidden sm:inline">1990</span>
        </Button>
        
        {/* Language Selector */}
        <Button
          variant="outline"
          size="sm"
          className="flex items-center space-x-1"
          onClick={() => setShowLanguageSelector(true)}
        >
          <MdLanguage className="h-4 w-4" />
          <span className="hidden sm:inline">Lang</span>
        </Button>
      </div>

      <LanguageSelector 
        open={showLanguageSelector}
        onClose={() => setShowLanguageSelector(false)}
      />
    </header>
  );
}