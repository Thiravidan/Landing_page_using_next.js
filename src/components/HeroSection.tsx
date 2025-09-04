import { GradientButton } from "@/components/ui/gradient-button";

export default function HeroSection() {
  return (
    <section id="home" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        <div className="mb-8">
          <img 
            src="assets/energy-bars-banner.jpg" 
            alt="Adishtu Energy Bars Banner" 
            className="w-full max-w-4xl mx-auto rounded-lg shadow-lg"
          />
        </div>
        <h1 className="text-4xl sm:text-6xl font-bold text-green-800 mb-6">
          Guilt-Free Energy Bars
          <span className="text-emerald-600"> That Actually Taste Good</span>
        </h1>
        <p className="text-xl text-green-700 mb-8 max-w-3xl mx-auto">
          Enjoy the power-snacking experience with every bar. Tasty, healthy and energetic bite everyday.
          No chemicals, no sugar, no additives - just pure, natural goodness.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <GradientButton className="text-lg px-8 py-3">
            Shop Now
          </GradientButton>
          <GradientButton variant="variant" className="text-lg px-8 py-3">
            Learn More
          </GradientButton>
        </div>
      </div>
    </section>
  );
}
