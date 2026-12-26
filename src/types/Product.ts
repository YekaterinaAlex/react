export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export interface CartItem {
  productId: number;
  quantity: number;
}

export interface ShopState {
  products: Product[];
  cart: CartItem[];
}
