export default function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-green-800 mb-4">
            Who Are We?
          </h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-green-800 mb-4">Transparency Matters</h3>
            <p className="text-lg text-green-700 mb-6">
              We've had enough of the smoke and mirrors in the food industry. That's why we're proud to be transparent about what goes into every bite of our energy bars. Our label tells the whole story, with no secrets or surprises.
            </p>
            <h3 className="text-2xl font-bold text-green-800 mb-4">Adishtu's Nourishing Energy Bars</h3>
            <p className="text-lg text-green-700 mb-6">
              Adishtu isn't just a brand; it's a commitment to trustable foods and transparent practices. Our startup was born from a desire to empower consumers to enjoy real food without compromise.
            </p>
          </div>
          <div className="text-center">
            <img 
              src="assets\about.svg.png"
              alt="Adishtu Energy Bars" 
              className="w-full max-w-md mx-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
