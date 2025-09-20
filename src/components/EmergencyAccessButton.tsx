import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { MdLocalHospital } from 'react-icons/md';

export function EmergencyAccessButton() {
  const navigate = useNavigate();
  const { setEmergencyMode } = useAppStore();

  const handleEmergencyAccess = () => {
    setEmergencyMode(true);
    navigate('/emergency');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        onClick={handleEmergencyAccess}
        size="lg"
        className="h-16 w-16 rounded-full bg-emergency hover:bg-emergency/90 text-emergency-foreground shadow-2xl animate-pulse hover:animate-none transition-all duration-200"
        aria-label="Emergency Access"
      >
        <MdLocalHospital className="h-8 w-8" />
      </Button>
      <div className="absolute -top-2 -right-2 bg-emergency text-emergency-foreground text-xs font-bold px-2 py-1 rounded-full">
        SOS
      </div>
    </div>
  );
}