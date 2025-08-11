'use client';

import { useState, useMemo, useEffect, useContext } from 'react';
import type { Order } from '@/lib/types';
import { OrderColumn } from './OrderColumn';
import { useOrderAlerts } from '@/lib/hooks';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AuthContext } from '@/context/AuthContext';

interface OrdersDashboardProps {
  initialOrders: Order[];
  isFishStall: boolean;
}

export default function OrdersDashboard({
  initialOrders,
  isFishStall,
}: OrdersDashboardProps) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const { user } = useContext(AuthContext);

  const newOrders = useMemo(
    () => orders.filter((order) => order.status === 'new'),
    [orders]
  );
  const preparingOrders = useMemo(
    () => orders.filter((order) => order.status === 'preparing' || order.status === 'accepted'),
    [orders]
  );
  const preparedOrders = useMemo(
    () => orders.filter((order) => ['prepared', 'ready to pickup'].includes(order.status)),
    [orders]
  );

  // New order alerts
  const { stopAlerts } = useOrderAlerts(newOrders.length);

  const updateOrderStatus = (
    orderId: string,
    status: Order['status'],
    details?: Partial<Order>
  ) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === orderId ? { ...order, status, ...details, butcherName: user?.name } : order
      )
    );
  };

  const handleAccept = (orderId: string, prepWeight?: number) => {
    if (isFishStall) {
      updateOrderStatus(orderId, 'preparing', {
        items: orders.find(o => o.id === orderId)?.items.map(i => ({...i, preparationWeight: prepWeight}))
      });
    } else {
      updateOrderStatus(orderId, 'preparing');
    }
     if (newOrders.length - 1 === 0) {
      stopAlerts();
    }
  };

  const handleReject = (orderId: string, reason: string) => {
    updateOrderStatus(orderId, 'rejected', { rejectionReason: reason });
    if (newOrders.length - 1 === 0) {
      stopAlerts();
    }
  };

  const handlePrepared = (orderId: string, finalWeight: number) => {
    const orderToUpdate = orders.find((order) => order.id === orderId);
    if (!orderToUpdate) return;

    const prepTime =
      (new Date().getTime() - new Date(orderToUpdate.createdAt).getTime()) /
      1000;

    const updatedItems = orderToUpdate.items.map((item) => ({
      ...item,
      finalWeight: finalWeight / orderToUpdate.items.length,
    }));

    updateOrderStatus(orderId, 'ready to pickup', {
      preparationTime: prepTime,
      items: updatedItems,
    });
  };

  // Simulate new orders arriving continuously to test notifications
  useEffect(() => {
    const interval = setInterval(() => {
      // In a real app, this is where you would fetch from the Google Sheet
      console.log('Checking for new orders...');
      if (initialOrders.length > 0 && Math.random() > 0.5) { // Randomly decide to add a new order
        const newOrder: Order = {
          ...initialOrders[0], // Use a base order for structure
          id: `ORD-NEW-${Math.floor(Math.random() * 1000)}`,
          status: 'new',
          createdAt: new Date(),
        };
        setOrders((prev) => [newOrder, ...prev]);
      }
    }, 15000); // Check every 15 seconds

    return () => clearInterval(interval);
  }, [initialOrders]);

  return (
    <Tabs defaultValue="new" className="h-full flex flex-col">
      <TabsList className="w-full">
        <TabsTrigger value="new" className="w-full">New Orders ({newOrders.length})</TabsTrigger>
        <TabsTrigger value="preparing" className="w-full">Preparing ({preparingOrders.length})</TabsTrigger>
        <TabsTrigger value="prepared" className="w-full">Completed ({preparedOrders.length})</TabsTrigger>
      </TabsList>
      <TabsContent value="new" className="flex-1 overflow-y-auto">
        <OrderColumn
          title="New Orders"
          orders={newOrders}
          onAccept={handleAccept}
          onReject={handleReject}
          onPrepared={handlePrepared}
          isFishStall={isFishStall}
        />
      </TabsContent>
      <TabsContent value="preparing" className="flex-1 overflow-y-auto">
        <OrderColumn
          title="Preparing"
          orders={preparingOrders}
          onAccept={handleAccept}
          onReject={handleReject}
          onPrepared={handlePrepared}
          isFishStall={isFishStall}
        />
      </TabsContent>
      <TabsContent value="prepared" className="flex-1 overflow-y-auto">
        <OrderColumn
          title="Prepared"
          orders={preparedOrders}
          onAccept={handleAccept}
          onReject={handleReject}
          onPrepared={handlePrepared}
          isFishStall={isFishStall}
        />
      </TabsContent>
    </Tabs>
  );
}
