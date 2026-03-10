export interface Product {
  id: string | number;
  name: string;
  desc: string;
  price: string;
  originalPrice?: string;
  image: string;
  stock?: string;
  badge?: string;
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  email: string;
  name: string;
}
