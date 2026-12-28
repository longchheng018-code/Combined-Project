import type { Food } from "../types";

type Props = {
  food: Food;
  onAdd: (food: Food) => void;
  onViewDetail: (food: Food) => void;
};

function FoodCard({
  food,
  onAdd,
  onViewDetail,
}: Props) {
  return (
    <div className="food-card">
      {/* Food Image */}
      <img
        src={food.image}
        alt={food.name}
        onClick={() => onViewDetail(food)}
      />

      {/* Food Name */}
      <h3>{food.name}</h3>

      {/* Food Price */}
      <p>${food.price.toFixed(2)}</p>

      {/* Buttons */}
      <div className="food-card-actions">

        {/* Details = LEFT */}
        <button
          type="button"
          className="detail-button"
          onClick={() => onViewDetail(food)}
        >
          👁 Details
        </button>

        {/* Add to Cart = RIGHT */}
        <button
          type="button"
          className="add-cart-button"
          onClick={() => onAdd(food)}
        >
          🛒 Add to Cart
        </button>

      </div>
    </div>
  );
}

export default FoodCard;
