import type {
  CartItem,
  PaymentMethod,
  PaymentStatus,
  User,
} from "../types";

type Props = {
  user: User;
  cart: CartItem[];
  orderNumber: number;
  loginTime: string;
  customerName: string;
  phone: string;
  orderTime: string;
  waitingTime: number;
  orderStatus: string;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  onPrint: () => void;
  onNewOrder: () => void;
};

function Receipt({
  user,
  cart,
  orderNumber,
  loginTime,
  customerName,
  phone,
  orderTime,
  waitingTime,
  orderStatus,
  total,
  paymentMethod,
  paymentStatus,
  onPrint,
  onNewOrder,
}: Props) {
  return (
    <div className="receipt">
      <h2>🧾 Receipt</h2>

      <h3 className="receipt-order-number">
        Order #{String(orderNumber).padStart(3, "0")}
      </h3>

      <p>
        <strong>Restaurant:</strong> My Restaurant
      </p>

      <p>
        <strong>User:</strong> {user.name}
      </p>

      <p>
        <strong>Login Time:</strong> {loginTime}
      </p>

      <p>
        <strong>Customer:</strong> {customerName}
      </p>

      <p>
        <strong>Phone:</strong> {phone}
      </p>

      <p>
        <strong>Order Time:</strong> {orderTime}
      </p>

      <p>
        <strong>Waiting Time:</strong>{" "}
        {waitingTime} minutes
      </p>

      <p>
        <strong>Status:</strong> {orderStatus}
      </p>

      <hr />

      <h3>💳 Payment</h3>

      <p>
        <strong>Payment Method:</strong>{" "}
        {paymentMethod}
      </p>

      <p>
        <strong>Payment Status:</strong>{" "}
        <span
          className={`payment-${paymentStatus.toLowerCase()}`}
        >
          {paymentStatus}
        </span>
      </p>

      <hr />

      <h3>Order Items</h3>

      {cart.map((item) => (
        <div
          className="receipt-item"
          key={item.name}
        >
          <span>
            {item.name} × {item.quantity}
          </span>

          <span>
            $
            {(
              item.price * item.quantity
            ).toFixed(2)}
          </span>
        </div>
      ))}

      <hr />

      <h2 className="receipt-total">
        Total: ${total.toFixed(2)}
      </h2>

      <button
        className="print-button"
        onClick={onPrint}
      >
        🖨 Print Receipt
      </button>

      {orderStatus === "Completed" && (
        <button
          className="main-order-button"
          onClick={onNewOrder}
        >
          🛒 Start New Order
        </button>
      )}
    </div>
  );
}

export default Receipt;
