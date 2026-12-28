import type { Food } from "../types";

type ProductDetailProps = {
  food: Food;
  onClose: () => void;
  onAdd: (food: Food) => void;
};

function ProductDetail({
  food,
  onClose,
  onAdd,
}: ProductDetailProps) {
  return (
    <div
      className="product-detail-overlay"
      onClick={onClose}
    >
      <div
        className="product-detail"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="product-detail-close"
          onClick={onClose}
        >
          ✕
        </button>

        <img
          src={food.image}
          alt={food.name}
          className="product-detail-image"
        />

        <div className="product-detail-content">
          <span className="product-detail-category">
            {food.category}
          </span>

          <h2>{food.name}</h2>

          <div className="product-detail-price">
            ${food.price.toFixed(2)}
          </div>

          <p className="product-detail-description">
            Enjoy our delicious {food.name},
            freshly prepared with quality
            ingredients and made specially for
            you.
          </p>

          <div className="product-detail-actions">
            <button
              className="product-detail-back"
              onClick={onClose}
            >
              ← Back
            </button>

            <button
              className="product-detail-add"
              onClick={() => {
                onAdd(food);
                onClose();
              }}
            >
              🛒 Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
