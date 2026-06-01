'use client';

import React, { useEffect, useState } from 'react';
import { Search, Eye } from 'lucide-react';
import { Table, Modal, StatusBadge } from '@/components/admin';
import type { OrderWithProfileAndItems } from '@/types';

export default function AdminOrders() {
  const [orders, setOrders] = useState<OrderWithProfileAndItems[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<OrderWithProfileAndItems | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    async function fetchOrders() {
      setLoading(true);
      try {
        const url = statusFilter === 'all'
          ? '/api/admin/orders'
          : `/api/admin/orders?status=${statusFilter}`;
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          setOrders(data);
        }
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    }

    void fetchOrders();
  }, [statusFilter]);

  const handleViewOrder = (order: OrderWithProfileAndItems) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const handleUpdateStatus = async (orderId: string, newStatus: string) => {
    setIsUpdating(true);
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        const updated = await res.json();
        setOrders(orders.map((o) => (o.id === updated.id ? { ...o, status: updated.status } : o)));
        if (selectedOrder?.id === orderId) {
          setSelectedOrder({ ...selectedOrder, status: updated.status });
        }
      } else {
        alert('Không thể cập nhật trạng thái');
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Có lỗi xảy ra');
    } finally {
      setIsUpdating(false);
    }
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.profiles?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.profiles?.full_name?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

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
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black italic uppercase tracking-tighter mb-2">
          ĐƠN HÀNG
        </h1>
        <p className="text-gray-500 text-sm uppercase tracking-widest">
          Quản lý đơn hàng
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm kiếm đơn hàng..."
            className="w-full border-2 border-black pl-12 pr-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border-2 border-black px-4 py-3 text-sm font-bold uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-black"
        >
          <option value="all">Tất cả</option>
          <option value="pending">Chờ xử lý</option>
          <option value="confirmed">Đã xác nhận</option>
          <option value="shipped">Đang giao</option>
          <option value="delivered">Đã giao</option>
          <option value="cancelled">Đã hủy</option>
        </select>
      </div>

      <Table
        columns={[
          {
            key: 'id',
            label: 'Mã đơn',
            sortable: true,
            render: (order) => (
              <span className="font-mono text-xs">{order.id.slice(0, 8)}...</span>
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
            key: 'order_items',
            label: 'Sản phẩm',
            render: (order) => (
              <span className="font-bold">{order.order_items?.length || 0} sản phẩm</span>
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
          {
            key: 'actions',
            label: 'Thao tác',
            render: (order) => (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleViewOrder(order);
                }}
                className="p-2 hover:bg-gray-100 transition-colors"
                title="Xem chi tiết"
              >
                <Eye size={16} />
              </button>
            ),
          },
        ]}
        data={filteredOrders}
        loading={loading}
        emptyMessage="Chưa có đơn hàng nào"
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Chi tiết đơn hàng"
        size="lg"
      >
        {selectedOrder && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50">
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-1">
                  Mã đơn hàng
                </p>
                <p className="font-mono text-sm">{selectedOrder.id}</p>
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-1">
                  Ngày tạo
                </p>
                <p className="text-sm">{formatDate(selectedOrder.created_at)}</p>
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-1">
                  Khách hàng
                </p>
                <p className="font-bold">{selectedOrder.profiles?.full_name || 'N/A'}</p>
                <p className="text-xs text-gray-500">{selectedOrder.profiles?.email}</p>
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-1">
                  Trạng thái
                </p>
                <StatusBadge status={selectedOrder.status} />
              </div>
            </div>

            <div>
              <h3 className="text-lg font-black uppercase tracking-widest mb-4">
                Sản phẩm
              </h3>
              <div className="space-y-3">
                {selectedOrder.order_items?.map((item) => (
                  <div key={item.id} className="flex gap-4 p-3 border-2 border-gray-200">
                    <img
                      src={item.product_image}
                      alt={item.product_name}
                      className="w-16 h-16 object-cover border-2 border-black"
                    />
                    <div className="flex-1">
                      <p className="font-bold">{item.product_name}</p>
                      <p className="text-xs text-gray-500">
                        Size: {item.selected_size} | Màu: {item.selected_color}
                      </p>
                      <p className="text-sm">Số lượng: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{formatCurrency(item.price)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t-2 border-gray-200 pt-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Tạm tính:</span>
                  <span className="font-bold">{formatCurrency(selectedOrder.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Thuế:</span>
                  <span className="font-bold">{formatCurrency(selectedOrder.tax)}</span>
                </div>
                <div className="flex justify-between text-lg font-black">
                  <span>TỔNG CỘNG:</span>
                  <span>{formatCurrency(selectedOrder.total)}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-black uppercase tracking-widest mb-4">
                Cập nhật trạng thái
              </h3>
              <div className="flex gap-2 flex-wrap">
                {['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map((status) => (
                  <button
                    key={status}
                    onClick={() => handleUpdateStatus(selectedOrder.id, status)}
                    disabled={isUpdating || selectedOrder.status === status}
                    className={`px-4 py-2 text-xs font-black uppercase tracking-widest transition-colors ${
                      selectedOrder.status === status
                        ? 'bg-black text-white'
                        : 'bg-white border-2 border-black hover:bg-gray-50'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {status === 'pending' && 'Chờ xử lý'}
                    {status === 'confirmed' && 'Xác nhận'}
                    {status === 'shipped' && 'Đang giao'}
                    {status === 'delivered' && 'Đã giao'}
                    {status === 'cancelled' && 'Hủy'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
