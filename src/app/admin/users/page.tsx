'use client';

import React, { useEffect, useState } from 'react';
import { Search, Eye, Shield, User } from 'lucide-react';
import { Table, Modal } from '@/components/admin';
import type { Profile, UserWithOrders } from '@/types';

export default function AdminUsers() {
  const [users, setUsers] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState<UserWithOrders | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    setLoading(true);
    try {
      const url = searchTerm
        ? `/api/admin/users?search=${encodeURIComponent(searchTerm)}`
        : '/api/admin/users';
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  }

  const handleSearch = () => {
    fetchUsers();
  };

  const handleViewUser = async (user: Profile) => {
    try {
      const res = await fetch(`/api/admin/users/${user.id}`);
      if (res.ok) {
        const data = await res.json();
        setSelectedUser(data);
        setIsModalOpen(true);
      }
    } catch (error) {
      console.error('Error fetching user details:', error);
    }
  };

  const handleUpdateRole = async (userId: string, newRole: 'user' | 'admin') => {
    if (!confirm(`Bạn có chắc muốn thay đổi quyền người dùng này thành "${newRole}"?`)) {
      return;
    }

    setIsUpdating(true);
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role: newRole }),
      });

      if (res.ok) {
        const updated = await res.json();
        setUsers(users.map((u) => (u.id === updated.id ? updated : u)));
        if (selectedUser?.id === userId) {
          setSelectedUser({ ...selectedUser, role: updated.role });
        }
      } else {
        alert('Không thể cập nhật quyền');
      }
    } catch (error) {
      console.error('Error updating user role:', error);
      alert('Có lỗi xảy ra');
    } finally {
      setIsUpdating(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-black italic uppercase tracking-tighter mb-2">
          NGƯỜI DÙNG
        </h1>
        <p className="text-gray-500 text-sm uppercase tracking-widest">
          Quản lý người dùng
        </p>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="Tìm kiếm theo email hoặc tên..."
            className="w-full border-2 border-black pl-12 pr-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>
        <button
          onClick={handleSearch}
          className="bg-black text-white px-6 py-3 font-black uppercase tracking-widest hover:bg-gray-800 transition-colors"
        >
          Tìm kiếm
        </button>
      </div>

      <Table
        columns={[
          {
            key: 'email',
            label: 'Email',
            sortable: true,
            render: (user) => (
              <div>
                <p className="font-bold">{user.email}</p>
                <p className="text-xs text-gray-500">{user.full_name || 'Chưa cập nhật'}</p>
              </div>
            ),
          },
          {
            key: 'role',
            label: 'Quyền',
            sortable: true,
            render: (user) => (
              <div className="flex items-center gap-2">
                {user.role === 'admin' ? (
                  <>
                    <Shield size={16} className="text-red-600" />
                    <span className="px-3 py-1 bg-red-100 text-red-800 text-xs font-black uppercase tracking-widest border-2 border-red-800">
                      Admin
                    </span>
                  </>
                ) : (
                  <>
                    <User size={16} className="text-gray-600" />
                    <span className="px-3 py-1 bg-gray-100 text-gray-800 text-xs font-black uppercase tracking-widest border-2 border-gray-800">
                      User
                    </span>
                  </>
                )}
              </div>
            ),
          },
          {
            key: 'created_at',
            label: 'Ngày tham gia',
            sortable: true,
            render: (user) => formatDate(user.created_at),
          },
          {
            key: 'actions',
            label: 'Thao tác',
            render: (user) => (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleViewUser(user);
                }}
                className="p-2 hover:bg-gray-100 transition-colors"
                title="Xem chi tiết"
              >
                <Eye size={16} />
              </button>
            ),
          },
        ]}
        data={users}
        loading={loading}
        emptyMessage="Không tìm thấy người dùng nào"
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Chi tiết người dùng"
        size="lg"
      >
        {selectedUser && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50">
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-1">
                  Email
                </p>
                <p className="font-bold">{selectedUser.email}</p>
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-1">
                  Họ tên
                </p>
                <p className="font-bold">{selectedUser.full_name || 'Chưa cập nhật'}</p>
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-1">
                  Quyền
                </p>
                <div className="flex items-center gap-2">
                  {selectedUser.role === 'admin' ? (
                    <>
                      <Shield size={16} className="text-red-600" />
                      <span className="px-3 py-1 bg-red-100 text-red-800 text-xs font-black uppercase tracking-widest border-2 border-red-800">
                        Admin
                      </span>
                    </>
                  ) : (
                    <>
                      <User size={16} className="text-gray-600" />
                      <span className="px-3 py-1 bg-gray-100 text-gray-800 text-xs font-black uppercase tracking-widest border-2 border-gray-800">
                        User
                      </span>
                    </>
                  )}
                </div>
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-1">
                  Ngày tham gia
                </p>
                <p className="text-sm">{formatDate(selectedUser.created_at)}</p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-black uppercase tracking-widest mb-4">
                Lịch sử đơn hàng
              </h3>
              {selectedUser.orders && selectedUser.orders.length > 0 ? (
                <div className="space-y-3">
                  {selectedUser.orders.map((order) => (
                    <div key={order.id} className="flex justify-between items-center p-3 border-2 border-gray-200">
                      <div>
                        <p className="font-mono text-xs text-gray-500">{order.id.slice(0, 8)}...</p>
                        <p className="text-sm">{formatDate(order.created_at)}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">{formatCurrency(order.total)}</p>
                        <p className="text-xs text-gray-500 uppercase">{order.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-center py-8 uppercase tracking-widest text-sm">
                  Chưa có đơn hàng nào
                </p>
              )}
            </div>

            <div>
              <h3 className="text-lg font-black uppercase tracking-widest mb-4">
                Quản lý quyền
              </h3>
              <div className="flex gap-4">
                <button
                  onClick={() => handleUpdateRole(selectedUser.id, 'user')}
                  disabled={isUpdating || selectedUser.role === 'user'}
                  className={`flex-1 px-4 py-3 text-sm font-black uppercase tracking-widest transition-colors ${
                    selectedUser.role === 'user'
                      ? 'bg-black text-white'
                      : 'bg-white border-2 border-black hover:bg-gray-50'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  <User size={16} className="inline mr-2" />
                  User
                </button>
                <button
                  onClick={() => handleUpdateRole(selectedUser.id, 'admin')}
                  disabled={isUpdating || selectedUser.role === 'admin'}
                  className={`flex-1 px-4 py-3 text-sm font-black uppercase tracking-widest transition-colors ${
                    selectedUser.role === 'admin'
                      ? 'bg-red-600 text-white'
                      : 'bg-white border-2 border-red-600 text-red-600 hover:bg-red-50'
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  <Shield size={16} className="inline mr-2" />
                  Admin
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
