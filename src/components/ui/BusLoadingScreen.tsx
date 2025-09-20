import { useEffect, useState } from 'react';
import { Bus, MapPin, Ticket, CreditCard, Bell, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BusLoadingScreenProps {
  onComplete?: () => void;
  duration?: number;
}

export function BusLoadingScreen({ onComplete, duration = 4000 }: BusLoadingScreenProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  const steps = [
    {
      icon: MapPin,
      title: "Finding Routes",
      description: "Searching available bus routes for you",
      color: "text-primary"
    },
    {
      icon: Bus,
      title: "Checking Availability", 
      description: "Real-time seat availability updates",
      color: "text-accent"
    },
    {
      icon: Ticket,
      title: "Quick Bookings",
      description: "Book your bus tickets easily with just a few taps",
      color: "text-warning"
    },
    {
      icon: CreditCard,
      title: "Secure Payments",
      description: "Pay securely and conveniently from the app",
      color: "text-success"
    },
    {
      icon: Bell,
      title: "Smart Notifications",
      description: "Stay updated with real-time notifications on booking status",
      color: "text-primary"
    }
  ];

  useEffect(() => {
    const stepDuration = duration / steps.length;
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => onComplete?.(), 500);
          return 100;
        }
        return prev + (100 / (duration / 50));
      });
    }, 50);

    const stepInterval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev >= steps.length - 1) {
          clearInterval(stepInterval);
          return prev;
        }
        return prev + 1;
      });
    }, stepDuration);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
    };
  }, [duration, steps.length, onComplete]);

  const currentStepData = steps[currentStep];

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5 flex flex-col items-center justify-center p-6 z-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-primary rounded-full animate-pulse" />
        <div className="absolute top-3/4 right-1/4 w-24 h-24 border-2 border-accent rounded-full animate-pulse delay-1000" />
        <div className="absolute bottom-1/4 left-1/3 w-20 h-20 border-2 border-warning rounded-full animate-pulse delay-2000" />
      </div>

      {/* Main Logo Area */}
      <div className="text-center mb-12 animate-fade-in">
        <div className="flex items-center justify-center mb-4">
          <div className="relative">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-4 shadow-lg">
              <Bus className="w-8 h-8 text-primary-foreground animate-bounce" />
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full flex items-center justify-center animate-pulse">
              <CheckCircle className="w-4 h-4 text-accent-foreground" />
            </div>
          </div>
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">CarePoint Bus</h1>
        <p className="text-muted-foreground">Your Smart Travel Companion</p>
      </div>

      {/* Current Step Animation */}
      <div className="text-center mb-8 min-h-[120px] flex flex-col items-center justify-center">
        <div className={cn(
          "w-20 h-20 rounded-full flex items-center justify-center mb-4 transition-all duration-500 transform",
          currentStepData.color === "text-primary" && "bg-primary/10 border-2 border-primary/20",
          currentStepData.color === "text-accent" && "bg-accent/10 border-2 border-accent/20", 
          currentStepData.color === "text-warning" && "bg-warning/10 border-2 border-warning/20",
          currentStepData.color === "text-success" && "bg-success/10 border-2 border-success/20",
          "animate-scale-in"
        )}>
          <currentStepData.icon className={cn("w-8 h-8", currentStepData.color)} />
        </div>
        
        <h2 className="text-xl font-semibold text-foreground mb-2 animate-fade-in">
          {currentStepData.title}
        </h2>
        <p className="text-muted-foreground text-center max-w-xs animate-fade-in delay-200">
          {currentStepData.description}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-xs mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-muted-foreground">Loading...</span>
          <span className="text-sm font-medium text-foreground">{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300 ease-out rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Feature Icons Row */}
      <div className="flex items-center justify-center space-x-6 opacity-60">
        {steps.map((step, index) => (
          <div
            key={index}
            className={cn(
              "w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-300",
              index <= currentStep 
                ? "border-primary bg-primary/10 text-primary scale-110" 
                : "border-muted text-muted-foreground"
            )}
          >
            <step.icon className="w-5 h-5" />
          </div>
        ))}
      </div>

      {/* Bottom Message */}
      <div className="absolute bottom-8 text-center animate-fade-in delay-1000">
        <p className="text-sm text-muted-foreground max-w-xs">
          Never miss a bus again! Get real-time updates and book tickets with ease.
        </p>
      </div>
    </div>
  );
}