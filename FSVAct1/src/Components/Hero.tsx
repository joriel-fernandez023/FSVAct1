type HeroProps = {
  onOrder: () => void;
};

function Hero({ onOrder }: HeroProps) {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center bg-amber-950"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 py-24">

        <div className="max-w-3xl">

          <p className="text-amber-300 font-semibold text-lg mb-4">
            Welcome to Bit & Brew Café
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
            Savor the
            <span className="text-amber-400"> Perfect Brew!</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-stone-200 leading-8 max-w-2xl">
            Discover handcrafted coffee made from premium beans,
            carefully prepared to give you the perfect flavor in every cup.
          </p>

          <div className="flex flex-wrap gap-4 mt-10">

            {/* ORDER NOW */}
            <button
              type="button"
              onClick={onOrder}
              className="px-8 py-3 bg-amber-700 text-white rounded-full"
            >
            Order Now
            </button>

            <a
              href="#features"
              className="px-8 py-3 rounded-full
                         border-2 border-white
                         text-white font-semibold
                         hover:bg-white hover:text-amber-950
                         transition-all duration-300"
            >
              Explore Coffee
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;