import React from 'react';

interface StatsCardProps {
  label: string;
  labelVi: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

export default function StatsCard({ label, labelVi, value, icon, trend }: StatsCardProps) {
  return (
    <div className="bg-white p-6 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-black uppercase tracking-widest text-gray-500 mb-2">
            {labelVi}
          </p>
          <p className="text-3xl font-black italic tracking-tighter">
            {value}
          </p>
          {trend && (
            <p className={`text-xs font-bold mt-2 ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {trend.isPositive ? '↑' : '↓'} {Math.abs(trend.value)}%
            </p>
          )}
        </div>
        <div className="bg-black text-white p-3">
          {icon}
        </div>
      </div>
    </div>
  );
}
