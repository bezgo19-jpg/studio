'use client';

import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '@/context/AuthContext';
import { mockOrders } from '@/lib/data';
import type { Order } from '@/lib/types';
import OrdersDashboard from '@/components/orders/OrdersDashboard';

export default function OrdersPage() {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      // Simulate fetching orders for the logged-in butcher
      const userOrders = mockOrders.filter(
        (order) => order.butcherId === user.id
      );
      setOrders(userOrders);
      setLoading(false);
    }
  }, [user]);

  if (loading || !user) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent" />
      </div>
    );
  }

  const isFishStall = ['kak', 'ka-sons', 'alif'].includes(user.id);

  return <OrdersDashboard initialOrders={orders} isFishStall={isFishStall} />;
}
