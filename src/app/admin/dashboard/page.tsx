'use client';

import React, { useEffect, useState } from 'react';
import { Users, Package, ShoppingCart, DollarSign } from 'lucide-react';
import { StatsCard, Table, StatusBadge } from '@/components/admin';
import type { AdminStats, OrderWithProfileAndItems } from '@/types';

export default function AdminDashboard() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [recentOrders, setRecentOrders] = useState<OrderWithProfileAndItems[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [statsRes, ordersRes] = await Promise.all([
          fetch('/api/admin/stats'),
          fetch('/api/admin/orders'),
        ]);

        if (statsRes.ok) {
          const statsData = await statsRes.json();
          setStats(statsData);
        }

        if (ordersRes.ok) {
          const ordersData = await ordersRes.json();
          setRecentOrders(ordersData.slice(0, 10));
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    }

    void fetchData();
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-48 mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-gray-200 rounded" />
            ))}
          </div>
          <div className="h-64 bg-gray-200 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black italic uppercase tracking-tighter mb-2">
          DASHBOARD
        </h1>
        <p className="text-gray-500 text-sm uppercase tracking-widest">
          Tổng quan hệ thống
        </p>
      </div>

      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            label="Total Users"
            labelVi="Người dùng"
            value={stats.totalUsers}
            icon={<Users size={24} />}
          />
          <StatsCard
            label="Total Products"
            labelVi="Sản phẩm"
            value={stats.totalProducts}
            icon={<Package size={24} />}
          />
          <StatsCard
            label="Total Orders"
            labelVi="Đơn hàng"
            value={stats.totalOrders}
            icon={<ShoppingCart size={24} />}
          />
          <StatsCard
            label="Total Revenue"
            labelVi="Doanh thu"
            value={formatCurrency(stats.totalRevenue)}
            icon={<DollarSign size={24} />}
          />
        </div>
      )}

      <div>
        <h2 className="text-2xl font-black italic uppercase tracking-tighter mb-4">
          ĐƠN HÀNG GẦN ĐÂY
        </h2>
        <Table
          columns={[
            {
              key: 'id',
              label: 'Mã đơn',
              sortable: true,
              render: (order) => (
                <span className="font-mono text-xs">
                  {order.id.slice(0, 8)}...
                </span>
              ),
            },
            {
              key: 'profiles',
              label: 'Khách hàng',
              render: (order) => (
                <div>
                  <p className="font-bold">{order.profiles?.full_name || 'N/A'}</p>
                  <p className="text-xs text-gray-500">{order.profiles?.email}</p>
                </div>
              ),
            },
            {
              key: 'total',
              label: 'Tổng tiền',
              sortable: true,
              render: (order) => (
                <span className="font-bold">{formatCurrency(order.total)}</span>
              ),
            },
            {
              key: 'status',
              label: 'Trạng thái',
              render: (order) => <StatusBadge status={order.status} />,
            },
            {
              key: 'created_at',
              label: 'Ngày tạo',
              sortable: true,
              render: (order) => formatDate(order.created_at),
            },
          ]}
          data={recentOrders}
          loading={loading}
          emptyMessage="Chưa có đơn hàng nào"
        />
      </div>
    </div>
  );
}
