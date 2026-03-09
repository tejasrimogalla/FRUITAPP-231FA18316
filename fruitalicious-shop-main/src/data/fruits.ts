export interface Fruit {
  id: number;
  name: string;
  price: number;
  unit: string;
  image: string;
}

export const fruits: Fruit[] = [
  { id: 1, name: "Apple", price: 120, unit: "/kg", image: "/fruits/apple.png" },
  { id: 2, name: "Banana", price: 60, unit: "/dozen", image: "/fruits/banana.png" },
  { id: 3, name: "Mango", price: 80, unit: "/kg", image: "/fruits/mango.png" },
  { id: 4, name: "Orange", price: 90, unit: "/kg", image: "/fruits/orange.png" },
  { id: 5, name: "Pineapple", price: 50, unit: "/piece", image: "/fruits/pineapple.png" },
  { id: 6, name: "Grapes", price: 150, unit: "/kg", image: "/fruits/grapes.png" },
  { id: 7, name: "Strawberry", price: 200, unit: "/box", image: "/fruits/strawberry.png" },
  { id: 8, name: "Watermelon", price: 40, unit: "/piece", image: "/fruits/watermelon.png" },
];
