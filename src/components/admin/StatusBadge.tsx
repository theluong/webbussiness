import React from 'react';

interface StatusBadgeProps {
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
}

const statusConfig = {
  pending: {
    label: 'Chờ xử lý',
    color: 'bg-yellow-100 text-yellow-800 border-yellow-800',
  },
  confirmed: {
    label: 'Đã xác nhận',
    color: 'bg-blue-100 text-blue-800 border-blue-800',
  },
  shipped: {
    label: 'Đang giao',
    color: 'bg-purple-100 text-purple-800 border-purple-800',
  },
  delivered: {
    label: 'Đã giao',
    color: 'bg-green-100 text-green-800 border-green-800',
  },
  cancelled: {
    label: 'Đã hủy',
    color: 'bg-red-100 text-red-800 border-red-800',
  },
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];

  if (!config) {
    return (
      <span className="inline-block px-3 py-1 text-xs font-black uppercase tracking-widest border-2 bg-gray-100 text-gray-500 border-gray-500">
        {status}
      </span>
    );
  }

  return (
    <span className={`inline-block px-3 py-1 text-xs font-black uppercase tracking-widest border-2 ${config.color}`}>
      {config.label}
    </span>
  );
}
