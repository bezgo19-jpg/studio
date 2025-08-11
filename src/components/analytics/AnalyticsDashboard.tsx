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
    () => orders.filter((order) => order.status === 'prepared' || order.status === 'ready to pickup'),
    [orders]
  );

  const stats = useMemo(() => {
    const totalOrdersCompleted = completedOrders.length;
    const totalRejected = orders.filter(o => o.status === 'rejected').length;
    const totalPreparationTime = completedOrders.reduce(
      (acc, order) => acc + (order.preparationTime || 0),
      0
    );
    const averagePreparationTime =
      totalOrdersCompleted > 0 ? totalPreparationTime / totalOrdersCompleted : 0;

    return {
      totalRevenue: 0, // Revenue is no longer tracked
      totalOrdersCompleted,
      totalRejected,
      averagePreparationTime,
    };
  }, [completedOrders, orders]);

  const chartData = useMemo(() => {
    return completedOrders.map(order => ({
        name: `Order ${order.id}`,
        revenue: 0, // Revenue is no longer tracked
    })).slice(0, 10); // show last 10 orders
  }, [completedOrders]);


  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Revenue"
          value={`₹--`}
          icon={DollarSign}
          description="Revenue tracking removed"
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
            <CardTitle>Orders Overview</CardTitle>
            <CardDescription>Recent completed orders</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="flex items-center justify-center h-[300px] text-muted-foreground">
                <p>Chart disabled as revenue is not tracked.</p>
             </div>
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
                        <TableHead>Order No</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead className="text-right">Prep Time</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {orders.map((order) => (
                        <TableRow key={order.id}>
                        <TableCell className="font-medium font-code">#{order.id}</TableCell>
                        <TableCell>
                            <Badge variant={order.status === 'prepared' || order.status === 'ready to pickup' ? 'default' : 'destructive'}>{order.status}</Badge>
                        </TableCell>
                        <TableCell>{format(order.createdAt, 'p')}</TableCell>
                        <TableCell className="text-right font-mono">
                            {order.preparationTime ? `${order.preparationTime.toFixed(0)}s` : 'N/A'}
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
