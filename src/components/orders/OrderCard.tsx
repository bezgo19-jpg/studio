'use client';

import { useState, useEffect } from 'react';
import type { Order } from '@/lib/types';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import {
  Clock,
  Check,
  X,
  User,
  Phone,
  MapPin,
  ExternalLink,
  Weight,
  PackageCheck,
  Info,
} from 'lucide-react';
import { RejectDialog } from './RejectDialog';
import { FinalWeightDialog } from './FinalWeightDialog';
import { PrepWeightDialog } from './PrepWeightDialog';
import { Badge } from '@/components/ui/badge';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

interface OrderCardProps {
  order: Order;
  isFishStall: boolean;
  onAccept: (orderId: string, prepWeight?: number) => void;
  onReject: (orderId: string, reason: string) => void;
  onPrepared: (orderId: string, finalWeight: number) => void;
}

export function OrderCard({
  order,
  isFishStall,
  onAccept,
  onReject,
  onPrepared,
}: OrderCardProps) {
  const [elapsedTime, setElapsedTime] = useState('');

  useEffect(() => {
    if (order.status === 'preparing') {
      const interval = setInterval(() => {
        const totalSeconds = Math.floor(
          (new Date().getTime() - new Date(order.createdAt).getTime()) / 1000
        );
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        setElapsedTime(
          `${minutes.toString().padStart(2, '0')}:${seconds
            .toString()
            .padStart(2, '0')}`
        );
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [order.status, order.createdAt]);

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'new':
      case 'accepted':
        return <Badge variant="default">New</Badge>;
      case 'preparing':
        return (
          <Badge variant="secondary" className="flex items-center gap-1.5">
            <Clock className="h-3 w-3" />
            {elapsedTime || 'Preparing'}
          </Badge>
        );
      case 'ready to pickup':
        return <Badge className="bg-green-600">Ready</Badge>;
      case 'prepared': // legacy
         return <Badge className="bg-green-600">Ready</Badge>;
      case 'rejected':
        return <Badge variant="destructive">Rejected</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const renderActionButtons = () => {
    switch (order.status) {
      case 'new':
        return (
          <>
            <RejectDialog onConfirm={(reason) => onReject(order.id, reason)}>
              <Button variant="destructive" size="sm" className="flex-1">
                <X className="mr-2 h-4 w-4" /> Reject
              </Button>
            </RejectDialog>
            {isFishStall ? (
              <PrepWeightDialog onConfirm={(weight) => onAccept(order.id, weight)}>
                <Button size="sm" className="flex-1">
                  <Check className="mr-2 h-4 w-4" /> Accept
                </Button>
              </PrepWeightDialog>
            ) : (
              <Button size="sm" onClick={() => onAccept(order.id)} className="flex-1">
                <Check className="mr-2 h-4 w-4" /> Accept
              </Button>
            )}
          </>
        );
      case 'preparing':
        return (
          <FinalWeightDialog
            onConfirm={(weight) => onPrepared(order.id, weight)}
          >
            <Button size="sm" className="w-full">
              <Weight className="mr-2 h-4 w-4" /> Prepared
            </Button>
          </FinalWeightDialog>
        );
       case 'ready to pickup':
       case 'prepared':
        return (
            <div className="flex items-center gap-2 text-sm text-green-600 font-medium">
                <PackageCheck className="h-5 w-5"/>
                <span>Order Complete</span>
            </div>
        );
      default:
        return null;
    }
  };

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-base font-bold">
          <span>Order #{order.id.split('-')[1]}</span>
          {getStatusBadge(order.status)}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 space-y-3">
        <div className="space-y-2">
          {order.items.map((item, index) => (
            <div key={index} className="flex justify-between text-sm">
              <span className="font-medium">
                {item.name}{' '}
                <span className="text-muted-foreground">
                  ({item.quantity}, {item.cutType})
                </span>
              </span>
              <span className="font-mono">₹{item.price.toFixed(2)}</span>
            </div>
          ))}
        </div>
        <Separator />
        <div className="flex justify-between text-base font-bold">
          <span>Total</span>
          <span className="font-mono">₹{order.totalPrice.toFixed(2)}</span>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between gap-2 bg-muted/50 p-3">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Info className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Customer Details</SheetTitle>
              <SheetDescription>
                Contact and address information for Order #{order.id.split('-')[1]}.
              </SheetDescription>
            </SheetHeader>
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium">{order.customer.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-muted-foreground" />
                <a href={`tel:${order.customer.phone}`} className="text-primary hover:underline">
                    {order.customer.phone}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground shrink-0 mt-1" />
                <div>
                    <p>{order.customer.address}</p>
                    <a href={order.customer.mapLink} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm flex items-center gap-1 mt-1">
                        View on Map <ExternalLink className="h-4 w-4"/>
                    </a>
                </div>
              </div>
            </div>
          </SheetContent>
        </Sheet>
        <div className="flex flex-1 justify-end gap-2">
            {renderActionButtons()}
        </div>
      </CardFooter>
    </Card>
  );
}
