import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { PrimaryButton } from './PrimaryButton';
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export function EmergencyButton() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isPressed, setIsPressed] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<NodeJS.Timeout>();
  const progressRef = useRef<NodeJS.Timeout>();

  const HOLD_DURATION = 1500; // 1.5 seconds

  const startPress = () => {
    setIsPressed(true);
    setProgress(0);
    
    // Start progress animation
    const startTime = Date.now();
    progressRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const newProgress = Math.min((elapsed / HOLD_DURATION) * 100, 100);
      setProgress(newProgress);
    }, 50);

    // Set timer for hold duration
    timerRef.current = setTimeout(() => {
      setIsPressed(false);
      setProgress(0);
      setShowConfirm(true);
      clearInterval(progressRef.current!);
    }, HOLD_DURATION);
  };

  const endPress = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    if (progressRef.current) {
      clearInterval(progressRef.current);
    }
    setIsPressed(false);
    setProgress(0);
  };

  const confirmCall = () => {
    setShowConfirm(false);
    // Navigate to ambulance page with calling tab active
    navigate('/ambulance?tab=calling');
  };

  const cancelCall = () => {
    setShowConfirm(false);
  };

  return (
    <>
      <div className="relative">
        <PrimaryButton
          variant="emergency"
          className="relative overflow-hidden min-h-32 h-32 text-xl font-bold px-6 py-8"
          onMouseDown={startPress}
          onMouseUp={endPress}
          onMouseLeave={endPress}
          onTouchStart={startPress}
          onTouchEnd={endPress}
        >
          {/* Progress indicator */}
          <div 
            className="absolute inset-0 bg-gradient-to-r from-white/40 via-white/60 to-white/80 transition-all duration-75 ease-out shadow-lg backdrop-blur-sm"
            style={{ 
              width: `${progress}%`,
              left: 0,
              boxShadow: '0 0 20px rgba(255, 255, 255, 0.5)'
            }}
          />
          
          <div className="relative z-10 text-center flex flex-col justify-center h-full">
            <div className="font-bold text-xl leading-tight mb-1">
              CALL AMBULANCE
            </div>
            <div className="font-bold text-lg leading-tight mb-1">
              අමතන්න
            </div>
            <div className="font-bold text-lg leading-tight mb-2">
              அழைக்க
            </div>
            <div className="text-sm opacity-90">
              {t('ambulance.button_help')}
            </div>
          </div>
        </PrimaryButton>
      </div>

      <AlertDialog open={showConfirm} onOpenChange={setShowConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-center text-xl">
              {t('ambulance.confirm_title')}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-center text-lg">
              {t('ambulance.confirm_message')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col space-y-2 sm:flex-col">
            <AlertDialogAction
              onClick={confirmCall}
              className="w-full bg-emergency hover:bg-emergency/90 text-emergency-foreground button-large"
            >
              {t('ambulance.confirm_yes')}
            </AlertDialogAction>
            <AlertDialogCancel
              onClick={cancelCall}
              className="w-full button-large"
            >
              {t('ambulance.confirm_no')}
            </AlertDialogCancel>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}