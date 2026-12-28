export type Food = {
  name: string;
  price: number;
  image: string;
  category: string;
};

export type CartItem = Food & {
  quantity: number;
};

export type User = {
  name: string;
  phone: string;
  password: string;
};

export type PaymentMethod = "Cash" | "QR" | "Card";

export type PaymentStatus = "Pending" | "Paid" | "Failed";

export type OrderHistory = {
  orderNumber: number;
  customerName: string;
  phone: string;
  orderTime: string;
  waitingTime: number;
  total: number;
  status: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  items: CartItem[];
};
