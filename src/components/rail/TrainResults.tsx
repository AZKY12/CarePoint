import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Clock, MapPin, Train, Users } from 'lucide-react';
import { format } from 'date-fns';

interface TrainResultsProps {
  trains: any[];
  searchForm: any;
  onBack: () => void;
  onBook: (train: any, seatNumber: string) => void;
}

export function TrainResults({ trains, searchForm, onBack, onBook }: TrainResultsProps) {
  const [selectedTrain, setSelectedTrain] = useState<any>(null);

  const handleBookNow = (train: any) => {
    // Generate a random seat number for demo
    const seatNumber = `${Math.floor(Math.random() * 50) + 1}${['A', 'B', 'C', 'D'][Math.floor(Math.random() * 4)]}`;
    onBook(train, seatNumber);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
        <Button variant="outline" size="icon" onClick={onBack} className="shrink-0">
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-sm sm:text-base truncate">Available Trains</h3>
          <p className="text-xs sm:text-sm text-muted-foreground truncate">
            {searchForm.from} → {searchForm.to} • {searchForm.date && format(searchForm.date, "MMM dd, yyyy")}
          </p>
        </div>
      </div>

      {/* Search Summary */}
      <Card className="mb-4">
        <CardContent className="p-3 sm:p-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs sm:text-sm">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <div className="flex items-center gap-1">
                <MapPin className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground shrink-0" />
                <span className="truncate">{searchForm.from} → {searchForm.to}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground shrink-0" />
                <span className="truncate">{searchForm.passengers} passenger{searchForm.passengers > 1 ? 's' : ''}</span>
              </div>
            </div>
            <Badge variant="secondary" className="self-start sm:self-auto">{searchForm.class} Class</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Train Results */}
      {trains.length === 0 ? (
        <Card>
          <CardContent className="p-6 sm:p-8 text-center">
            <Train className="h-10 w-10 sm:h-12 sm:w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold mb-2 text-sm sm:text-base">No trains found</h3>
            <p className="text-muted-foreground mb-4 text-xs sm:text-sm">
              No trains are available for the selected route and date.
            </p>
            <Button onClick={onBack} className="text-xs sm:text-sm">Try different options</Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {trains.map((train) => (
            <Card key={train.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4 sm:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4 mb-4">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-base sm:text-lg truncate">{train.name}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground truncate">
                      {train.from} → {train.to}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <div className="text-xl sm:text-2xl font-bold text-primary">
                      Rs. {train.price}
                    </div>
                    <p className="text-xs text-muted-foreground">{train.class}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
                    </div>
                    <div className="font-semibold text-sm sm:text-base">{train.departure}</div>
                    <div className="text-xs text-muted-foreground">Departure</div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <div className="w-full h-px bg-border relative">
                        <Train className="h-3 w-3 sm:h-4 sm:w-4 text-primary absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-background" />
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {/* Calculate duration - simplified */}
                      ~3h 5m
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground" />
                    </div>
                    <div className="font-semibold text-sm sm:text-base">{train.arrival}</div>
                    <div className="text-xs text-muted-foreground">Arrival</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Badge 
                      variant={train.availableSeats > 20 ? "default" : 
                               train.availableSeats > 5 ? "secondary" : "destructive"}
                      className="text-xs"
                    >
                      {train.availableSeats} seats available
                    </Badge>
                  </div>
                  
                  <Button 
                    onClick={() => handleBookNow(train)}
                    disabled={train.availableSeats === 0}
                    className="px-6 sm:px-8 text-xs sm:text-sm w-full sm:w-auto"
                  >
                    {train.availableSeats === 0 ? 'Sold Out' : 'Book Now'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Modify Search */}
      <Card>
        <CardContent className="p-3 sm:p-4">
          <Button variant="outline" onClick={onBack} className="w-full text-xs sm:text-sm">
            Modify Search
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}