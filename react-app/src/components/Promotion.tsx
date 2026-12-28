function Promotion() {
  return (
    <section
      id="promotion"
      className="promotion"
    >
      <h2>🎁 Promotion</h2>

      <div className="promotion-container">
        <div className="promotion-card">
          <div className="promotion-icon">🎁</div>
          <h3>Buy 2 Get 1</h3>
          <p>
            Buy 2 selected items and get 1 free.
          </p>
        </div>

        <div className="promotion-card">
          <div className="promotion-icon">🔥</div>
          <h3>Discount 20%</h3>
          <p>
            Get 20% discount on selected food.
          </p>
        </div>

        <div className="promotion-card">
          <div className="promotion-icon">🍱</div>
          <h3>Set Menu $5</h3>
          <p>
            Special set menu only $5.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Promotion;
