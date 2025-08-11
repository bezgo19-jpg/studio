'use client';

import { useState, useEffect } from 'react';
import type { Order } from '@/lib/types';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Clock, Check, X, User, Phone, MapPin, ExternalLink, Weight, PackageCheck } from 'lucide-react';
import { RejectDialog } from './RejectDialog';
import { FinalWeightDialog } from './FinalWeightDialog';
import { Badge } from '@/components/ui/badge';

interface OrderCardProps {
  order: Order;
  onAccept: (orderId: string) => void;
  onReject: (orderId: string, reason: string) => void;
  onPrepared: (orderId: string, finalWeight: number) => void;
}

export function OrderCard({
  order,
  onAccept,
  onReject,
  onPrepared,
}: OrderCardProps) {
    const [elapsedTime, setElapsedTime] = useState('');

    useEffect(() => {
        if (order.status === 'preparing') {
            const interval = setInterval(() => {
                const totalSeconds = Math.floor((new Date().getTime() - new Date(order.createdAt).getTime()) / 1000);
                const minutes = Math.floor(totalSeconds / 60);
                const seconds = totalSeconds % 60;
                setElapsedTime(`${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
            }, 1000);

            return () => clearInterval(interval);
        }
    }, [order.status, order.createdAt]);


  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-base font-bold">
          <span>Order #{order.id.split('-')[1]}</span>
          {order.status === 'preparing' && (
             <Badge variant="secondary" className="flex items-center gap-1.5">
                <Clock className="h-3 w-3" />
                {elapsedTime}
             </Badge>
          )}
        </CardTitle>
        <CardDescription className="flex items-center gap-2 pt-1">
            <User className="h-4 w-4" /> {order.customer.name}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 space-y-3">
        <div className="text-sm text-muted-foreground space-y-2">
            <p className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5 shrink-0" /> {order.customer.phone}</p>
            <p className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0" /> {order.customer.address} <a href={order.customer.mapLink} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-4 w-4 text-primary"/></a></p>
        </div>
        <Separator />
        <div className="space-y-2">
          {order.items.map((item, index) => (
            <div key={index} className="flex justify-between text-sm">
              <span className="font-medium">{item.name} <span className="text-muted-foreground">({item.quantity}, {item.cutType})</span></span>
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
      <CardFooter className="flex justify-end gap-2 bg-muted/50 p-3">
        {order.status === 'new' && (
          <>
            <RejectDialog onConfirm={(reason) => onReject(order.id, reason)}>
                <Button variant="destructive" size="sm">
                    <X className="mr-2 h-4 w-4" /> Reject
                </Button>
            </RejectDialog>
            <Button size="sm" onClick={() => onAccept(order.id)}>
              <Check className="mr-2 h-4 w-4" /> Accept
            </Button>
          </>
        )}
        {order.status === 'preparing' && (
          <FinalWeightDialog onConfirm={(weight) => onPrepared(order.id, weight)}>
            <Button size="sm">
                <Weight className="mr-2 h-4 w-4"/> Prepared
            </Button>
          </FinalWeightDialog>
        )}
        {order.status === 'prepared' && (
            <div className="flex items-center gap-2 text-sm text-green-600">
                <PackageCheck className="h-5 w-5"/>
                <span>Order complete</span>
            </div>
        )}
      </CardFooter>
    </Card>
  );
}
