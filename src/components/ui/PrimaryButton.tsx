import { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface PrimaryButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'emergency' | 'accent' | 'success';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  size?: 'default' | 'large';
  className?: string;
  type?: 'button' | 'submit';
  onMouseDown?: () => void;
  onMouseUp?: () => void;
  onMouseLeave?: () => void;
  onTouchStart?: () => void;
  onTouchEnd?: () => void;
}

export function PrimaryButton({ 
  children, 
  onClick, 
  variant = 'primary',
  disabled,
  loading,
  fullWidth = true,
  size = 'large',
  className,
  type = 'button',
  onMouseDown,
  onMouseUp,
  onMouseLeave,
  onTouchStart,
  onTouchEnd
}: PrimaryButtonProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case 'emergency':
        return "emergency-button";
      case 'accent':
        return "action-button";
      case 'success':
        return "bg-success hover:bg-success/90 text-success-foreground";
      default:
        return "bg-primary hover:bg-primary-hover text-primary-foreground";
    }
  };

  return (
    <Button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseLeave}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className={cn(
        "button-large transition-all duration-200 font-medium",
        getVariantStyles(),
        fullWidth && "w-full",
        size === 'large' && "py-4 text-lg",
        className
      )}
    >
      {loading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
      {children}
    </Button>
  );
}