'use client';

import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import { Table, Modal, ProductForm } from '@/components/admin';
import type { Product } from '@/types';

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await fetch('/api/admin/products');
        if (res.ok) {
          const data = await res.json();
          setProducts(data);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    }

    void fetchProducts();
  }, []);

  const handleCreate = () => {
    setSelectedProduct(null);
    setIsModalOpen(true);
  };

  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = async (product: Product) => {
    if (!confirm(`Bạn có chắc muốn xóa sản phẩm "${product.name}"?`)) {
      return;
    }

    setIsDeleting(true);
    try {
      const res = await fetch(`/api/admin/products/${product.id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setProducts(products.filter((p) => p.id !== product.id));
      } else {
        alert('Không thể xóa sản phẩm');
      }
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Có lỗi xảy ra');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleSubmit = async (data: Partial<Product>) => {
    try {
      if (selectedProduct) {
        const res = await fetch(`/api/admin/products/${selectedProduct.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (res.ok) {
          const updated = await res.json();
          setProducts(products.map((p) => (p.id === updated.id ? updated : p)));
          setIsModalOpen(false);
        } else {
          throw new Error('Failed to update product');
        }
      } else {
        const res = await fetch('/api/admin/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        });

        if (res.ok) {
          const created = await res.json();
          setProducts([created, ...products]);
          setIsModalOpen(false);
        } else {
          throw new Error('Failed to create product');
        }
      }
    } catch (error) {
      throw error;
    }
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black italic uppercase tracking-tighter mb-2">
            SẢN PHẨM
          </h1>
          <p className="text-gray-500 text-sm uppercase tracking-widest">
            Quản lý sản phẩm
          </p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 bg-black text-white px-6 py-3 font-black uppercase tracking-widest hover:bg-gray-800 transition-colors"
        >
          <Plus size={18} /> Thêm mới
        </button>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Tìm kiếm sản phẩm..."
          className="w-full border-2 border-black pl-12 pr-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-black"
        />
      </div>

      <Table
        columns={[
          {
            key: 'image',
            label: 'Hình ảnh',
            render: (product) => (
              <img
                src={product.image}
                alt={product.name}
                className="w-16 h-16 object-cover border-2 border-black"
              />
            ),
          },
          {
            key: 'name',
            label: 'Tên sản phẩm',
            sortable: true,
            render: (product) => (
              <div>
                <p className="font-bold">{product.name}</p>
                <p className="text-xs text-gray-500">{product.category}</p>
              </div>
            ),
          },
          {
            key: 'price',
            label: 'Giá',
            sortable: true,
            render: (product) => (
              <div>
                <p className="font-bold">{formatCurrency(product.price)}</p>
                {product.original_price && (
                  <p className="text-xs text-gray-500 line-through">
                    {formatCurrency(product.original_price)}
                  </p>
                )}
              </div>
            ),
          },
          {
            key: 'sizes',
            label: 'Sizes',
            render: (product) => (
              <div className="flex flex-wrap gap-1">
                {product.sizes.slice(0, 3).map((size, i) => (
                  <span key={i} className="px-2 py-1 bg-gray-100 text-xs font-bold">
                    {size}
                  </span>
                ))}
                {product.sizes.length > 3 && (
                  <span className="px-2 py-1 bg-gray-100 text-xs font-bold">
                    +{product.sizes.length - 3}
                  </span>
                )}
              </div>
            ),
          },
          {
            key: 'is_new',
            label: 'Trạng thái',
            render: (product) => (
              product.is_new ? (
                <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-bold uppercase">
                  Mới
                </span>
              ) : null
            ),
          },
          {
            key: 'actions',
            label: 'Thao tác',
            render: (product) => (
              <div className="flex gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEdit(product);
                  }}
                  className="p-2 hover:bg-gray-100 transition-colors"
                  title="Chỉnh sửa"
                >
                  <Pencil size={16} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(product);
                  }}
                  disabled={isDeleting}
                  className="p-2 hover:bg-red-50 text-red-600 transition-colors disabled:opacity-50"
                  title="Xóa"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ),
          },
        ]}
        data={filteredProducts}
        loading={loading}
        emptyMessage="Chưa có sản phẩm nào"
      />

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedProduct ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}
        size="lg"
      >
        <ProductForm
          key={selectedProduct?.id ?? 'new'}
          product={selectedProduct}
          onSubmit={handleSubmit}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
}
