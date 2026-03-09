import type { Fruit } from "@/data/fruits";

interface FruitCardProps {
  fruit: Fruit;
  onAddToCart: (fruit: Fruit) => void;
}

const FruitCard = ({ fruit, onAddToCart }: FruitCardProps) => {
  return (
    <div className="group bg-card rounded-xl border border-border shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="bg-muted p-6 flex items-center justify-center h-48 overflow-hidden">
        <img
          src={fruit.image}
          alt={fruit.name}
          className="h-36 w-36 object-contain group-hover:scale-110 transition-transform duration-300"
          loading="lazy"
        />
      </div>
      <div className="p-4 space-y-3">
        <h3 className="font-semibold text-lg text-card-foreground">{fruit.name}</h3>
        <p className="text-price font-bold text-xl">
          ₹{fruit.price}
          <span className="text-muted-foreground text-sm font-normal ml-1">{fruit.unit}</span>
        </p>
        <button
          onClick={() => onAddToCart(fruit)}
          className="w-full py-2.5 rounded-lg bg-cart-btn text-secondary-foreground font-medium text-sm hover:bg-cart-btn-hover transition-colors duration-200 active:scale-95"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default FruitCard;
