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
<img
src={food.image}
alt={food.name}
onClick={() => onViewDetail(food)}
/>

  <h3>{food.name}</h3>

  <p>${food.price.toFixed(2)}</p>

  <div className="food-card-actions">
    <button
      onClick={() => onAdd(food)}
    >
      🛒 Add to Cart
    </button>

    <button
      className="view-detail-button"
      onClick={() => onViewDetail(food)}
    >
      👁 View Detail
    </button>
  </div>
</div>


);
}

export default FoodCard;