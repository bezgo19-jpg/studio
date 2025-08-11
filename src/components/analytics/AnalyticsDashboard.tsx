'use client';

import type { Order } from '@/lib/types';
import { useMemo } from 'react';
import { StatCard } from './StatCard';
import { DollarSign, Package, Clock, Ban } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

interface AnalyticsDashboardProps {
  orders: Order[];
}

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export default function AnalyticsDashboard({ orders }: AnalyticsDashboardProps) {
  const completedOrders = useMemo(
    () => orders.filter((order) => order.status === 'prepared'),
    [orders]
  );

  const stats = useMemo(() => {
    const totalRevenue = completedOrders.reduce(
      (acc, order) => acc + order.totalPrice,
      0
    );
    const totalOrdersCompleted = completedOrders.length;
    const totalRejected = orders.filter(o => o.status === 'rejected').length;
    const totalPreparationTime = completedOrders.reduce(
      (acc, order) => acc + (order.preparationTime || 0),
      0
    );
    const averagePreparationTime =
      totalOrdersCompleted > 0 ? totalPreparationTime / totalOrdersCompleted : 0;

    return {
      totalRevenue,
      totalOrdersCompleted,
      totalRejected,
      averagePreparationTime,
    };
  }, [completedOrders, orders]);

  const chartData = useMemo(() => {
    return completedOrders.map(order => ({
        name: `Order ${order.id.split('-')[1]}`,
        revenue: order.totalPrice,
    })).slice(0, 10); // show last 10 orders
  }, [completedOrders]);


  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value={`₹${stats.totalRevenue.toFixed(2)}`}
          icon={DollarSign}
        />
        <StatCard
          title="Orders Completed"
          value={stats.totalOrdersCompleted.toString()}
          icon={Package}
        />
        <StatCard
          title="Avg. Prep Time"
          value={`${Math.round(stats.averagePreparationTime / 60)}m ${Math.round(stats.averagePreparationTime % 60)}s`}
          icon={Clock}
        />
         <StatCard
          title="Orders Rejected"
          value={stats.totalRejected.toString()}
          icon={Ban}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
         <Card>
          <CardHeader>
            <CardTitle>Revenue per Order</CardTitle>
            <CardDescription>Recent completed orders</CardDescription>
          </CardHeader>
          <CardContent>
             <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar dataKey="revenue" fill="var(--color-revenue)" radius={4} />
                    </BarChart>
                </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Today's Orders</CardTitle>
                <CardDescription>A list of all orders processed today.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Order ID</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead className="text-right">Revenue</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {orders.map((order) => (
                        <TableRow key={order.id}>
                        <TableCell className="font-medium font-code">#{order.id.split('-')[1]}</TableCell>
                        <TableCell>
                            <Badge variant={order.status === 'prepared' ? 'default' : 'destructive'}>{order.status}</Badge>
                        </TableCell>
                        <TableCell>{format(order.createdAt, 'p')}</TableCell>
                        <TableCell className="text-right font-mono">
                            {order.status === 'prepared' ? `₹${order.totalPrice.toFixed(2)}` : 'N/A'}
                        </TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>

    </div>
  );
}
