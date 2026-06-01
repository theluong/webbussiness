export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  original_price?: number | null;
  image: string;
  description: string;
  sizes: string[];
  colors: string[];
  is_new?: boolean | null;
  category_slug?: string;
  created_at?: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}
