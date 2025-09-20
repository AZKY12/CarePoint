import { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ServiceTileProps {
  icon: ReactNode;
  title: string;
  description?: string;
  onClick: () => void;
  variant?: 'default' | 'emergency';
  className?: string;
}

export function ServiceTile({ 
  icon, 
  title, 
  description, 
  onClick, 
  variant = 'default',
  className 
}: ServiceTileProps) {
  return (
    <Button
      variant="outline"
      className={cn(
        "service-tile h-auto text-left p-4 min-h-24 w-full",
        variant === 'emergency' && "border-emergency/30 hover:border-emergency/50 bg-emergency/5",
        className
      )}
      onClick={onClick}
    >
      <div className="flex items-start w-full gap-3 min-w-0">
        <div className="flex-1 min-w-0 space-y-1">
          <h3 className={cn(
            "font-semibold text-sm leading-tight break-words whitespace-normal",
            variant === 'emergency' ? "text-emergency" : "text-foreground"
          )}>
            {title}
          </h3>
          {description && (
            <p className="text-xs text-muted-foreground leading-relaxed break-words whitespace-normal">
              {description}
            </p>
          )}
        </div>
        
        <div className={cn(
          "p-2 rounded-lg flex-shrink-0",
          variant === 'emergency' ? "bg-emergency/10 text-emergency" : "bg-primary/10 text-primary"
        )}>
          {icon}
        </div>
      </div>
    </Button>
  );
}