import { useTranslation } from 'react-i18next';
import { useAppStore } from '@/store/useAppStore';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

interface LanguageSelectorProps {
  open: boolean;
  onClose: () => void;
}

const languages = [
  { code: 'en', name: 'English', native: 'English' },
  { code: 'si', name: 'Sinhala', native: 'සිංහල' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்' }
];

export function LanguageSelector({ open, onClose }: LanguageSelectorProps) {
  const { i18n, t } = useTranslation();
  const { settings, updateSettings } = useAppStore();

  const changeLanguage = (langCode: string) => {
    i18n.changeLanguage(langCode);
    updateSettings({ language: langCode as 'en' | 'si' | 'ta' });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle className="text-center">{t('common.select_language')}</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-3">
          {languages.map((lang) => (
            <Button
              key={lang.code}
              variant={settings.language === lang.code ? "default" : "outline"}
              className="w-full justify-center button-large"
              onClick={() => changeLanguage(lang.code)}
            >
              <div className="text-center">
                <div className="font-medium">{lang.native}</div>
                <div className="text-sm opacity-70">{lang.name}</div>
              </div>
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}