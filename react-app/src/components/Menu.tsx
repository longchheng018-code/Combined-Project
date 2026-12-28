import type { Food } from "../types";
import FoodCard from "./FoodCard";

type Props = {
  foods: Food[];
  categories: string[];
  category: string;
  search: string;
  onCategoryChange: (category: string) => void;
  onSearchChange: (search: string) => void;
  onAdd: (food: Food) => void;
  onViewDetail: (food: Food) => void;
};

function Menu({
  foods,
  categories,
  category,
  search,
  onCategoryChange,
  onSearchChange,
  onAdd,
  onViewDetail,
}: Props) {
  return (
    <section id="menu">
      <h2>🍽 Our Menu</h2>

      <div className="search-box">
        <input
          type="text"
          placeholder="🔍 Search food..."
          value={search}
          onChange={(e) =>
            onSearchChange(e.target.value)
          }
        />
      </div>

      <div className="category-buttons">
        {categories.map((item) => (
          <button
            key={item}
            className={
              category === item
                ? "category-button active"
                : "category-button"
            }
            onClick={() =>
              onCategoryChange(item)
            }
          >
            {item}
          </button>
        ))}
      </div>

      <div className="menu-container">
        {foods.length === 0 ? (
          <p className="empty">
            No food found.
          </p>
        ) : (
          foods.map((food) => (
            <FoodCard
              key={food.name}
              food={food}
              onAdd={onAdd}
              onViewDetail={
                onViewDetail
              }
            />
          ))
        )}
      </div>
    </section>
  );
}

export default Menu;
