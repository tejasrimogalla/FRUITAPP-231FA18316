import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import FruitList from "@/components/FruitList";
import type { Fruit } from "@/data/fruits";
import { toast } from "sonner";

const Index = () => {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = (fruit: Fruit) => {
    setCartCount((prev) => prev + 1);
    toast.success(`${fruit.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar cartCount={cartCount} />
      <HeroBanner />
      <FruitList onAddToCart={handleAddToCart} />
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © 2026 FruitStore. All rights reserved.
      </footer>
    </div>
  );
};

export default Index;
