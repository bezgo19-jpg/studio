'use client';

import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface PrepWeightDialogProps {
  children: React.ReactNode;
  onConfirm: (weight: number) => void;
}

export function PrepWeightDialog({ children, onConfirm }: PrepWeightDialogProps) {
  const [weight, setWeight] = useState('');
  const [open, setOpen] = useState(false);

  const handleConfirm = () => {
    const finalWeight = parseFloat(weight);
    if (!isNaN(finalWeight) && finalWeight > 0) {
      onConfirm(finalWeight);
       setOpen(false); // Close dialog on confirm
       setWeight(''); // Reset state
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Enter Preparation Weight</AlertDialogTitle>
          <AlertDialogDescription>
            Please enter the weight of the product in kilograms (kg) before you start preparation.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="grid w-full gap-1.5">
            <Label htmlFor="prep-weight">Preparation Weight (kg)</Label>
            <Input
                id="prep-weight"
                type="number"
                placeholder="e.g., 1.7"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                step="0.01"
            />
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={() => setWeight('')}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleConfirm} disabled={!weight || parseFloat(weight) <= 0}>
            Accept Order
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
