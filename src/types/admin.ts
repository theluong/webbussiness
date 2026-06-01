import type { Order, OrderItem } from './order';

export interface OrderWithProfile extends Order {
  profiles: {
    email: string;
    full_name: string | null;
  };
}

export interface OrderWithItems extends Order {
  order_items: OrderItem[];
}

export interface OrderWithProfileAndItems extends Order {
  profiles: {
    email: string;
    full_name: string | null;
  };
  order_items: OrderItem[];
}
