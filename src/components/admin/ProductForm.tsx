'use client';

import React, { useState } from 'react';
import type { Product } from '@/types';

interface ProductFormProps {
  product?: Product | null;
  onSubmit: (data: Partial<Product>) => Promise<void>;
  onCancel: () => void;
}

const getInitialFormData = (product?: Product | null) => ({
  name: product?.name || '',
  category: product?.category || '',
  category_slug: product?.category_slug || '',
  price: product?.price?.toString() || '',
  original_price: product?.original_price?.toString() || '',
  image: product?.image || '',
  description: product?.description || '',
  sizes: product?.sizes?.join(', ') || '',
  colors: product?.colors?.join(', ') || '',
  is_new: product?.is_new || false,
});

export default function ProductForm({ product, onSubmit, onCancel }: ProductFormProps) {
  const [formData, setFormData] = useState(() => getInitialFormData(product));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name || !formData.category || !formData.price || !formData.image || !formData.description) {
      setError('Vui lòng điền đầy đủ các trường bắt buộc');
      return;
    }

    if (!formData.sizes.trim() || !formData.colors.trim()) {
      setError('Vui lòng nhập ít nhất một size và một màu');
      return;
    }

    setLoading(true);

    try {
      const submitData: Partial<Product> = {
        name: formData.name,
        category: formData.category,
        category_slug: formData.category_slug || formData.category.toLowerCase().replace(/\s+/g, '-'),
        price: parseFloat(formData.price),
        original_price: formData.original_price ? parseFloat(formData.original_price) : null,
        image: formData.image,
        description: formData.description,
        sizes: formData.sizes.split(',').map((s) => s.trim()).filter(Boolean),
        colors: formData.colors.split(',').map((c) => c.trim()).filter(Boolean),
        is_new: formData.is_new,
      };

      await onSubmit(submitData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-4 bg-red-50 border-2 border-red-600 text-red-600 text-sm font-bold uppercase tracking-widest">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
            Tên sản phẩm *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border-2 border-black px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
            Danh mục *
          </label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border-2 border-black px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
            Category Slug
          </label>
          <input
            type="text"
            name="category_slug"
            value={formData.category_slug}
            onChange={handleChange}
            placeholder="Tự động tạo nếu để trống"
            className="w-full border-2 border-black px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
            Giá bán *
          </label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            step="0.01"
            min="0"
            className="w-full border-2 border-black px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
            Giá gốc
          </label>
          <input
            type="number"
            name="original_price"
            value={formData.original_price}
            onChange={handleChange}
            step="0.01"
            min="0"
            className="w-full border-2 border-black px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
            URL hình ảnh *
          </label>
          <input
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            className="w-full border-2 border-black px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
          Mô tả *
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          className="w-full border-2 border-black px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black resize-none"
          required
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
            Sizes * (phân cách bằng dấu phẩy)
          </label>
          <input
            type="text"
            name="sizes"
            value={formData.sizes}
            onChange={handleChange}
            placeholder="S, M, L, XL"
            className="w-full border-2 border-black px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
        </div>

        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-gray-700 mb-2">
            Màu sắc * (phân cách bằng dấu phẩy)
          </label>
          <input
            type="text"
            name="colors"
            value={formData.colors}
            onChange={handleChange}
            placeholder="Black, White, Red"
            className="w-full border-2 border-black px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black"
            required
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          name="is_new"
          checked={formData.is_new}
          onChange={handleChange}
          className="w-5 h-5 border-2 border-black"
        />
        <label className="text-xs font-black uppercase tracking-widest text-gray-700">
          Sản phẩm mới
        </label>
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-black text-white py-4 font-black uppercase tracking-widest hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Đang xử lý...' : (product ? 'Cập nhật' : 'Tạo mới')}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="flex-1 bg-white border-2 border-black text-black py-4 font-black uppercase tracking-widest hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Hủy
        </button>
      </div>
    </form>
  );
}
