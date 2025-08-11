'use client';

import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '@/context/AuthContext';
import { mockOrders } from '@/lib/data';
import type { Order } from '@/lib/types';
import AnalyticsDashboard from '@/components/analytics/AnalyticsDashboard';

export default function AnalyticsPage() {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      // Simulate fetching completed orders for analytics
      const userOrders = mockOrders.filter(
        (order) =>
          order.butcherId === user.id && (order.status === 'prepared' || order.status === 'rejected')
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

  return <AnalyticsDashboard orders={orders} />;
}
