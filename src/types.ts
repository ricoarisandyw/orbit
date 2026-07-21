export interface Product {
    id: number;
    name: string;
    price: number;
    image: string;
}

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface OrderItem {
    product: Product;
    quantity: number;
    subtotal: number;
}

export interface Order {
    id: string;
    createdAt: string;
    items: OrderItem[];
    totalAmount: number;
}

