'use client';
import type { Order } from '@/lib/types';
import { OrderCard } from './OrderCard';
import { ScrollArea } from '@/components/ui/scroll-area';

interface OrderColumnProps {
  title: string;
  orders: Order[];
  onAccept: (orderId: string) => void;
  onReject: (orderId: string, reason: string) => void;
  onPrepared: (orderId: string, finalWeight: number) => void;
}

export function OrderColumn({
  title,
  orders,
  onAccept,
  onReject,
  onPrepared,
}: OrderColumnProps) {
  return (
    <div className="flex h-full flex-col rounded-lg bg-card shadow-sm">
      <div className="border-b p-4">
        <h2 className="font-headline text-lg font-semibold">
          {title} ({orders.length})
        </h2>
      </div>
      <ScrollArea className="flex-1">
        <div className="space-y-4 p-4">
          {orders.length > 0 ? (
            orders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onAccept={onAccept}
                onReject={onReject}
                onPrepared={onPrepared}
              />
            ))
          ) : (
            <div className="flex h-40 items-center justify-center rounded-md border-2 border-dashed text-sm text-muted-foreground">
              <p>No orders in this column.</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
