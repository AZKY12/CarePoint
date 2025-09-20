import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

interface TermsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TermsModal({ open, onOpenChange }: TermsModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="text-center text-primary">
            Important Notice
          </DialogTitle>
        </DialogHeader>
        
        <ScrollArea className="h-full max-h-[60vh] pr-4">
          <div className="space-y-4 text-sm">
            <p>
              I hereby confirm that I have read and understood all the terms 
              and conditions that are in the Establishment Code and all the 
              circulars pertaining to the railway warrants before I make the 
              reservation through the online portal. Additionally, at the time 
              of the initiation of the allotment process, I confirm that I have a 
              correct and valid railway warrant reservation document without 
              defects issued in relation to the journey and that I am the 
              owner of the railway warrant and have complied with all the 
              provisions of the Establishment Code regarding the use of 
              railway warrants, as well as all the regulations issued in relation 
              to it. I agree to be bound by the circulars, terms and conditions, 
              and other rules and regulations relating to the issuance of 
              warrant tickets and the provisions of the Railway Ordinance.
            </p>
            
            <p>
              All rights to the information displayed here are reserved by the 
              Department of Pensions.
            </p>

            <div className="mt-6 p-4 bg-muted rounded-lg">
              <h4 className="font-semibold mb-2">Key Points:</h4>
              <ul className="space-y-1 text-sm">
                <li>• Valid railway warrant required for booking</li>
                <li>• Warrant holder must comply with Establishment Code</li>
                <li>• Terms and conditions are binding upon booking</li>
                <li>• Department of Pensions reserves all rights</li>
                <li>• Railway Ordinance provisions apply</li>
              </ul>
            </div>

            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold mb-2 text-blue-900">Government Circulars:</h4>
              <ul className="space-y-1 text-sm text-blue-800">
                <li>• Establishment Code Chapter XIII</li>
                <li>• Establishment Code Chapter XVI</li>
                <li>• Circular number 26/201 amendments</li>
                <li>• Additional Public Administration circulars</li>
              </ul>
            </div>
          </div>
        </ScrollArea>
        
        <div className="flex justify-center pt-4">
          <Button onClick={() => onOpenChange(false)} className="px-8">
            OK
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}