'use client';
import type { Order } from '@/lib/types';
import { OrderCard } from './OrderCard';

interface OrderColumnProps {
  title: string;
  orders: Order[];
  onAccept: (orderId: string, prepWeight?: number) => void;
  onReject: (orderId: string, reason: string) => void;
  onPrepared: (orderId: string, finalWeight: number) => void;
  isFishStall: boolean;
}

export function OrderColumn({
  orders,
  onAccept,
  onReject,
  onPrepared,
  isFishStall,
}: OrderColumnProps) {
  return (
    <div className="space-y-4 p-1">
      {orders.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {orders.map((order) => (
            <OrderCard
                key={order.id}
                order={order}
                onAccept={onAccept}
                onReject={onReject}
                onPrepared={onPrepared}
                isFishStall={isFishStall}
            />
            ))}
        </div>
      ) : (
        <div className="flex h-40 items-center justify-center rounded-md border-2 border-dashed text-sm text-muted-foreground mt-4">
          <p>No orders in this column.</p>
        </div>
      )}
    </div>
  );
}
