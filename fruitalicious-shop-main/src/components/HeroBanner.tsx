import { ArrowRight } from "lucide-react";

const HeroBanner = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-hero rounded-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row items-center">
          <div className="p-8 md:p-12 md:w-1/2 space-y-4">
            <p className="text-muted-foreground font-medium">Fresh &amp; Organic</p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-foreground">
              <span className="text-primary">Fruits</span> Delivered to Your Door
            </h1>
            <p className="text-muted-foreground text-lg">
              Taste the Nature, Enjoy the Freshness!
            </p>
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity active:scale-95">
              Shop Now <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="md:w-1/2 p-4 flex justify-center">
            <img
              src="/fruits/hero-basket.png"
              alt="Fresh fruit basket"
              className="max-h-72 md:max-h-80 object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
