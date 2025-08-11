'use client';

import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '@/context/AuthContext';
import { getOrders, updateOrder } from '@/services/sheetService';
import type { Order } from '@/lib/types';
import OrdersDashboard from '@/components/orders/OrdersDashboard';

export default function OrdersPage() {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchOrders() {
      if (user) {
        try {
          setLoading(true);
          setError(null);
          const userOrders = await getOrders(user.id);
          setOrders(userOrders);
        } catch (err: any) {
            console.error("Failed to fetch orders:", err);
            setError("Failed to load orders from the sheet. Please ensure the sheet ID is correct and accessible.");
        } finally {
          setLoading(false);
        }
      }
    }
    fetchOrders();
  }, [user]);

  const handleUpdateOrder = async (orderId: string, updates: Partial<Order>) => {
    try {
      await updateOrder(orderId, updates);
      // Refresh orders from the source to get the latest state
      if (user) {
        const userOrders = await getOrders(user.id);
        setOrders(userOrders);
      }
    } catch (err) {
      console.error("Failed to update order:", err);
      setError("Failed to update order status. Please try again.");
    }
  }

  const handlePollForNewOrders = async () => {
     if (user) {
        try {
          const latestOrders = await getOrders(user.id);
          // A simple way to check for new orders without complex state management.
          // In a real production app, you might compare order IDs or use a timestamp.
          if (latestOrders.length > orders.length) {
             setOrders(latestOrders);
          }
        } catch (err) {
            console.error("Polling failed:", err);
        }
     }
  }


  if (loading || !user) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent" />
      </div>
    );
  }
  
  if (error) {
      return (
        <div className="flex h-full items-center justify-center text-center text-destructive">
            <div className="space-y-2">
                <h2 className="text-xl font-bold">An Error Occurred</h2>
                <p>{error}</p>
            </div>
        </div>
      )
  }

  const isFishStall = ['kak', 'ka-sons', 'alif'].includes(user.id);

  return <OrdersDashboard 
            initialOrders={orders} 
            isFishStall={isFishStall} 
            onUpdateOrder={handleUpdateOrder}
            onPoll={handlePollForNewOrders}
         />;
}
