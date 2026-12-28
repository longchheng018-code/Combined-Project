type Props = {
  orderPlaced: boolean;
  orderNumber: number;
  orderStatus: string;
  waitingTime: number;
  statuses: string[];
  onChangeStatus: (status: string) => void;
};

function OrderStatus({
  orderPlaced,
  orderNumber,
  orderStatus,
  waitingTime,
  statuses,
  onChangeStatus,
}: Props) {
  const currentStatusIndex =
    statuses.indexOf(orderStatus);

  return (
    <div className="order-status">
      <h2>📦 Order Status</h2>

      <p>
        Order Number:{" "}
        <strong>
          #
          {String(orderNumber).padStart(3, "0")}
        </strong>
      </p>

      <p>
        Current Status:{" "}
        <strong>{orderStatus}</strong>
      </p>

      <div className="status-progress">
        {statuses.map((status, index) => {
          const isCurrent =
            index === currentStatusIndex;

          const isCompleted =
            index < currentStatusIndex ||
            (index === currentStatusIndex &&
              orderStatus === "Completed");

          return (
            <div
              className="status-wrapper"
              key={status}
            >
              <div
                className={`status-step ${
                  isCurrent && !isCompleted
                    ? "active"
                    : ""
                } ${
                  isCompleted
                    ? "completed"
                    : ""
                }`}
              >
                <span>
                  {isCompleted
                    ? "✓"
                    : isCurrent
                    ? "●"
                    : index === 0
                    ? "📦"
                    : index === 1
                    ? "👨‍🍳"
                    : index === 2
                    ? "🍱"
                    : "✓"}
                </span>

                <p>{status}</p>
              </div>

              {index < statuses.length - 1 && (
                <div
                  className={`status-line ${
                    index < currentStatusIndex
                      ? "completed-line"
                      : ""
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      <p>
        ⏱️ Estimated time:{" "}
        <strong>{waitingTime} minutes</strong>
      </p>

      <div className="status-buttons">
        {statuses.map((status, index) => (
          <button
            key={status}
            disabled={
              !orderPlaced ||
              index !== currentStatusIndex + 1
            }
            onClick={() => onChangeStatus(status)}
          >
            {status}
          </button>
        ))}
      </div>
    </div>
  );
}

export default OrderStatus;
