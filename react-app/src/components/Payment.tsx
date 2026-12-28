import type {
  PaymentMethod,
  PaymentStatus,
} from "../types";

type Props = {
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  onSelectMethod: (method: PaymentMethod) => void;
  onPaid: () => void;
  onFailed: () => void;
};

function Payment({
  total,
  paymentMethod,
  paymentStatus,
  onSelectMethod,
  onPaid,
  onFailed,
}: Props) {
  return (
    <div className="payment-section">
      <h2>💳 Payment</h2>

      <div className="payment-methods">
        {(["Cash", "QR", "Card"] as PaymentMethod[]).map(
          (method) => (
            <button
              key={method}
              type="button"
              className={
                paymentMethod === method
                  ? "payment-method active"
                  : "payment-method"
              }
              onClick={() => onSelectMethod(method)}
            >
              {method === "Cash" && "💵 "}
              {method === "QR" && "📱 "}
              {method === "Card" && "💳 "}
              {method}
            </button>
          )
        )}
      </div>

      {paymentMethod === "Cash" && (
        <div className="cash-payment">
          <h3>💵 Cash Payment</h3>

          <p>
            Please pay{" "}
            <strong>${total.toFixed(2)}</strong>{" "}
            when receiving your order.
          </p>

          <p>
            Payment Status:{" "}
            <strong className="payment-pending">
              {paymentStatus}
            </strong>
          </p>
        </div>
      )}

      {paymentMethod === "QR" && (
        <div className="qr-payment">
          <h3>📱 QR Payment</h3>

          <p>Scan this QR code to pay:</p>

          <div className="qr-placeholder">
            <div>
              <span>▦</span>
              <br />
              QR
            </div>
          </div>

          <h3>
            Amount: ${total.toFixed(2)}
          </h3>

          <div className="payment-action-buttons">
            <button
              type="button"
              onClick={onPaid}
            >
              ✓ I Have Paid
            </button>

            <button
              type="button"
              className="failed-button"
              onClick={onFailed}
            >
              ✕ Payment Failed
            </button>
          </div>
        </div>
      )}

      {paymentMethod === "Card" && (
        <div className="card-payment">
          <h3>💳 Card Payment</h3>

          <input
            type="text"
            placeholder="Card Number"
          />

          <div className="card-row">
            <input
              type="text"
              placeholder="MM / YY"
            />

            <input
              type="text"
              placeholder="CVV"
            />
          </div>

          <p>
            Amount:{" "}
            <strong>${total.toFixed(2)}</strong>
          </p>

          <div className="payment-action-buttons">
            <button
              type="button"
              onClick={onPaid}
            >
              💳 Pay ${total.toFixed(2)}
            </button>

            <button
              type="button"
              className="failed-button"
              onClick={onFailed}
            >
              ✕ Payment Failed
            </button>
          </div>
        </div>
      )}

      <div className="payment-summary">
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
      </div>
    </div>
  );
}

export default Payment;
