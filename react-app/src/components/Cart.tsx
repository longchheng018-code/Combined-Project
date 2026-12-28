import type {
  CartItem,
  PaymentMethod,
  PaymentStatus,
} from "../types";
import Payment from "./Payment";

type Props = {
  cart: CartItem[];
  total: number;
  customerName: string;
  phone: string;
  waitingTime: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  onNameChange: (value: string) => void;
  onPhoneChange: (value: string) => void;
  onWaitingChange: (value: number) => void;
  onDecrease: (index: number) => void;
  onIncrease: (item: CartItem) => void;
  onRemove: (index: number) => void;
  onSelectPayment: (method: PaymentMethod) => void;
  onPaymentPaid: () => void;
  onPaymentFailed: () => void;
  onPlaceOrder: () => void;
};

function Cart({
  cart,
  total,
  customerName,
  phone,
  waitingTime,
  paymentMethod,
  paymentStatus,
  onNameChange,
  onPhoneChange,
  onWaitingChange,
  onDecrease,
  onIncrease,
  onRemove,
  onSelectPayment,
  onPaymentPaid,
  onPaymentFailed,
  onPlaceOrder,
}: Props) {
  return (
    <div id="cart" className="cart">
      <h2>🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p className="empty">
          Your cart is empty.
        </p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div
              className="cart-item"
              key={item.name}
            >
              <div>
                <strong>{item.name}</strong>

                <p>
                  ${item.price.toFixed(2)} ×{" "}
                  {item.quantity}
                </p>
              </div>

              <div className="cart-actions">
                <button
                  onClick={() => onDecrease(index)}
                >
                  −
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => onIncrease(item)}
                >
                  +
                </button>

                <button
                  className="remove-button"
                  onClick={() => onRemove(index)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h3 className="total">
            Total: ${total.toFixed(2)}
          </h3>

          <div className="customer-form">
            <h2>Customer Information</h2>

            <input
              type="text"
              placeholder="Customer Name"
              value={customerName}
              onChange={(e) =>
                onNameChange(e.target.value)
              }
            />

            <input
              type="text"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) =>
                onPhoneChange(e.target.value)
              }
            />

            <label>Waiting Time</label>

            <select
              value={waitingTime}
              onChange={(e) =>
                onWaitingChange(
                  Number(e.target.value)
                )
              }
            >
              <option value={10}>10 minutes</option>
              <option value={15}>15 minutes</option>
              <option value={20}>20 minutes</option>
              <option value={30}>30 minutes</option>
              <option value={45}>45 minutes</option>
            </select>
          </div>

          <Payment
            total={total}
            paymentMethod={paymentMethod}
            paymentStatus={paymentStatus}
            onSelectMethod={onSelectPayment}
            onPaid={onPaymentPaid}
            onFailed={onPaymentFailed}
          />

          <button
            className="place-order-button"
            onClick={onPlaceOrder}
          >
            Place Order
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
