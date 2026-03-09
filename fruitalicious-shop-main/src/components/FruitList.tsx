import { fruits, type Fruit } from "@/data/fruits";
import FruitCard from "./FruitCard";

interface FruitListProps {
  onAddToCart: (fruit: Fruit) => void;
}

const FruitList = ({ onAddToCart }: FruitListProps) => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-foreground">Featured Fruits</h2>
        <button className="px-5 py-2 rounded-full border border-border text-sm font-medium text-muted-foreground hover:text-foreground hover:border-foreground transition-colors">
          View All
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {fruits.map((fruit) => (
          <FruitCard key={fruit.id} fruit={fruit} onAddToCart={onAddToCart} />
        ))}
      </div>
    </section>
  );
};

export default FruitList;
