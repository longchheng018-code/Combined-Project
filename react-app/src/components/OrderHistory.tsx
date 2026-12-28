import type { OrderHistory as Order } from "../types";

type Props = {
  history: Order[];
  onClear: () => void;
};

function OrderHistory({
  history,
  onClear,
}: Props) {
  return (
    <section
      id="history"
      className="order-history"
    >
      <div className="history-header">
        <h2>📋 Order History</h2>

        {history.length > 0 && (
          <button
            className="clear-history-button"
            onClick={onClear}
          >
            Clear History
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <p className="empty">
          No completed orders yet.
        </p>
      ) : (
        <div className="history-list">
          {history.map((order) => (
            <div
              className="history-card"
              key={order.orderNumber}
            >
              <div className="history-top">
                <h3>
                  Order #
                  {String(
                    order.orderNumber
                  ).padStart(3, "0")}
                </h3>

                <span className="history-completed">
                  ✓ Completed
                </span>
              </div>

              <p>
                <strong>Customer:</strong>{" "}
                {order.customerName}
              </p>

              <p>
                <strong>Phone:</strong>{" "}
                {order.phone}
              </p>

              <p>
                <strong>Order Time:</strong>{" "}
                {order.orderTime}
              </p>

              <div className="history-payment">
                <p>
                  <strong>💳 Payment:</strong>{" "}
                  {order.paymentMethod}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span
                    className={`payment-${order.paymentStatus.toLowerCase()}`}
                  >
                    {order.paymentStatus}
                  </span>
                </p>
              </div>

              <div className="history-items">
                <strong>Items:</strong>

                {order.items.map((item) => (
                  <div
                    className="history-item"
                    key={item.name}
                  >
                    <span>
                      {item.name} ×{" "}
                      {item.quantity}
                    </span>

                    <span>
                      $
                      {(
                        item.price *
                        item.quantity
                      ).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="history-bottom">
                <span>
                  Waiting: {order.waitingTime} min
                </span>

                <strong>
                  Total: ${order.total.toFixed(2)}
                </strong>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default OrderHistory;
