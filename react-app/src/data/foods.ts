
import type { Food } from "../types";


const imagePath = (filename: string) =>
  `${import.meta.env.BASE_URL}images/${filename}`;

export const foods: Food[] = [
  {
    name: "Fried Noodles",
    price: 3,
    image: imagePath("fried-noodles.jpg"),
    category: "Noodles",
  },
  {
    name: "Fried Rice",
    price: 3,
    image: imagePath("fried-rice.jpg"),
    category: "Rice",
  },
  {
    name: "Fried Chicken",
    price: 4,
    image: imagePath("fried-chicken.jpg"),
    category: "Chicken",
  },
  {
    name: "Coca Cola",
    price: 2,
    image: imagePath("coca-cola.jpg"),
    category: "Drinks",
  },
  {
    name: "Cake",
    price: 2,
    image: imagePath("cake.jpg"),
    category: "Dessert",
  },
  {
    name: "Beef Noodles",
    price: 5.99,
    image: imagePath("beef-noodles.jpg"),
    category: "Noodles",
  },
  {
    name: "Chicken Noodles",
    price: 4.99,
    image: imagePath("chicken-noodles.jpg"),
    category: "Noodles",
  },
  {
    name: "Seafood Noodles",
    price: 7.99,
    image: imagePath("seafood-noodles.jpg"),
    category: "Noodles",
  },
  {
    name: "Spicy Noodles",
    price: 3.99,
    image: imagePath("spicy-noodles.jpg"),
    category: "Noodles",
  },
  {
    name: "Beef Fried Rice",
    price: 6.99,
    image: imagePath("beef-fried-rice.jpg"),
    category: "Rice",
  },
  {
    name: "Chicken Fried Rice",
    price: 4.99,
    image: imagePath("chicken-fried-rice.jpg"),
    category: "Rice",
  },
  {
    name: "Seafood Fried Rice",
    price: 7.99,
    image: imagePath("seafood-fried-rice.jpg"),
    category: "Rice",
  },
  {
    name: "Pineapple Fried Rice",
    price: 5.99,
    image: imagePath("pineapple-fried-rice.jpg"),
    category: "Rice",
  },
  {
    name: "Grilled Chicken",
    price: 6.99,
    image: imagePath("grilled-chicken.jpg"),
    category: "Chicken",
  },
  {
    name: "Chicken Wings",
    price: 5.99,
    image: imagePath("chicken-wings.jpg"),
    category: "Chicken",
  },
  {
    name: "Chicken Burger",
    price: 6.5,
    image: imagePath("chicken-burger.jpg"),
    category: "Chicken",
  },
  {
    name: "Spicy Chicken",
    price: 7.99,
    image: imagePath("spicy-chicken.jpg"),
    category: "Chicken",
  },
  {
    name: "Pepsi",
    price: 2,
    image: imagePath("pepsi.jpg"),
    category: "Drinks",
  },
  {
    name: "Orange Juice",
    price: 3.5,
    image: imagePath("orange-juice.jpg"),
    category: "Drinks",
  },
  {
    name: "Lemon Tea",
    price: 2.5,
    image: imagePath("lemon-tea.jpg"),
    category: "Drinks",
  },
  {
    name: "Iced Coffee",
    price: 3.99,
    image: imagePath("iced-coffee.jpg"),
    category: "Drinks",
  },
  {
    name: "Chocolate Cake",
    price: 4.99,
    image: imagePath("chocolate-cake.jpg"),
    category: "Dessert",
  },
  {
    name: "Cheesecake",
    price: 5.99,
    image: imagePath("cheesecake.jpg"),
    category: "Dessert",
  },
  {
    name: "Ice Cream",
    price: 3.99,
    image: imagePath("ice-cream.jpg"),
    category: "Dessert",
  },
  {
    name: "Fruit Salad",
    price: 4.5,
    image: imagePath("fruit-salad.jpg"),
    category: "Dessert",
  },
  {
    name: "Beef Burger",
    price: 8.99,
    image: imagePath("beef-burger.jpg"),
    category: "Fast Food",
  },
  {
    name: "French Fries",
    price: 3,
    image: imagePath("french-fries.jpg"),
    category: "Fast Food",
  },
  {
    name: "Hot Dog",
    price: 4.99,
    image: imagePath("hot-dog.jpg"),
    category: "Fast Food",
  },
  {
    name: "Pizza",
    price: 9.99,
    image: imagePath("pizza.jpg"),
    category: "Fast Food",
  },
  {
    name: "Chicken Salad",
    price: 5.99,
    image: imagePath("chicken-salad.jpg"),
    category: "Salad",
  },
  {
    name: "Caesar Salad",
    price: 6.5,
    image: imagePath("caesar-salad.jpg"),
    category: "Salad",
  },
  {
    name: "Vegetable Salad",
    price: 4.99,
    image: imagePath("vegetable-salad.jpg"),
    category: "Salad",
  },
  {
    name: "Beef Soup",
    price: 6.99,
    image: imagePath("beef-soup.jpg"),
    category: "Soup",
  },
  {
    name: "Chicken Soup",
    price: 5.5,
    image: imagePath("chicken-soup.jpg"),
    category: "Soup",
  },
  {
    name: "Seafood Soup",
    price: 8.99,
    image: imagePath("seafood-soup.jpg"),
    category: "Soup",
  },
  {
    name: "Vegetable Soup",
    price: 3.99,
    image: imagePath("vegetable-soup.jpg"),
    category: "Soup",
  },
];

export const categories = [
  "All",
  "Noodles",
  "Rice",
  "Chicken",
  "Drinks",
  "Dessert",
  "Fast Food",
  "Salad",
  "Soup",
];

export const statuses = [
  "Order Received",
  "Preparing",
  "Ready",
  "Completed",
];