export type Ingredient = {
  id: string;
  name: string;
  calories: number;
  description: string;
};

export type FoodItem = {
  id: string;
  name: string;
  category: "Burgers" | "Pizza";
  price: number;
  ingredients: Ingredient[];
};

export const menuItems: FoodItem[] = [
  {
    id: "signature-burger",
    name: "Signature Burger",
    category: "Burgers",
    price: 14.5,
    ingredients: [
      { id: "bun", name: "Brioche Bun", calories: 180, description: "Soft toasted brioche with butter finish." },
      { id: "patty", name: "Angus Patty", calories: 280, description: "Thick flame-seared beef patty." },
      { id: "cheese", name: "Aged Cheddar", calories: 90, description: "Sharp cheddar slice with creamy melt." },
      { id: "lettuce", name: "Baby Lettuce", calories: 10, description: "Fresh crisp greens for texture." },
      { id: "onion", name: "Red Onion", calories: 20, description: "Thinly sliced onions with subtle bite." }
    ]
  },
  {
    id: "truffle-pizza",
    name: "Truffle Pizza",
    category: "Pizza",
    price: 18.0,
    ingredients: [
      { id: "crust", name: "Stone-baked Crust", calories: 220, description: "Airy crust with charred edge." },
      { id: "mozzarella", name: "Fior di Latte", calories: 150, description: "Milky mozzarella pearls." },
      { id: "mushroom", name: "Roasted Mushrooms", calories: 40, description: "Earthy mushrooms with thyme oil." },
      { id: "truffle", name: "Truffle Cream", calories: 60, description: "Silky cream with truffle aroma." }
    ]
  }
];

export const categories = ["Burgers", "Pizza"] as const;
