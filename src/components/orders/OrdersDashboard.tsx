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
  onUpdateOrder: (orderId: string, updates: Partial<Order>) => Promise<void>;
  onPoll: () => Promise<void>;
}

export default function OrdersDashboard({
  initialOrders,
  isFishStall,
  onUpdateOrder,
  onPoll,
}: OrdersDashboardProps) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const { user } = useContext(AuthContext);

  // Update internal state if initialOrders prop changes
  useEffect(() => {
    setOrders(initialOrders);
  }, [initialOrders]);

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

  const handleAccept = (orderId: string, prepWeight?: number) => {
    const updates: Partial<Order> = {
      status: 'preparing',
      butcherName: user?.name,
    };
    if (isFishStall && prepWeight) {
        const order = orders.find(o => o.id === orderId);
        if (order) {
           updates.items = order.items.map(i => ({...i, preparationWeight: prepWeight}));
        }
    }
    onUpdateOrder(orderId, updates);
     if (newOrders.length - 1 === 0) {
      stopAlerts();
    }
  };

  const handleReject = (orderId: string, reason: string) => {
    onUpdateOrder(orderId, { status: 'rejected', rejectionReason: reason, butcherName: user?.name });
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

    onUpdateOrder(orderId, {
      status: 'ready to pickup',
      preparationTime: prepTime,
      items: updatedItems,
    });
  };

  // Poll for new orders from the sheet
  useEffect(() => {
    const interval = setInterval(() => {
        console.log("Polling for new orders...");
        onPoll();
    }, 15000); // Poll every 15 seconds

    return () => clearInterval(interval);
  }, [onPoll]);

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
