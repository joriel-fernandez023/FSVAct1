type OrderProps = {
  onBack: () => void;
  onLogin: () => void;
  onViewCoffee: () => void;
  onViewSnacks: () => void;
  onViewProducts: () => void;
  onViewRetail: () => void;
};

function Order({
  onBack,
  onLogin,
  onViewCoffee,
  onViewSnacks,
  onViewProducts,
  onViewRetail,
}: OrderProps) {
  return (
    <div className="min-h-screen bg-amber-50">

      {/* ================= HEADER ================= */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

          <h1 className="text-2xl font-bold text-amber-900">
            Bit & Brew Café
          </h1>

          <button
            type="button"
            onClick={onBack}
            className="px-6 py-2.5 bg-amber-800 text-white rounded-full font-semibold hover:bg-amber-900 transition duration-300"
          >
            ← Back to Home
          </button>

          <button
            type="button"
            onClick={onLogin}
            className="px-6 py-2.5 bg-amber-800 text-white rounded-full font-semibold hover:bg-amber-900 transition duration-300"
          >
            Log In
          </button>

        </div>
      </header>

      {/* ================= ORDER PAGE ================= */}
      <main className="max-w-7xl mx-auto px-6 py-16">

        {/* Heading */}
        <div className="text-center mb-14">

          <p className="text-amber-700 font-semibold uppercase tracking-widest">
            Bit & Brew Café
          </p>

          <h2 className="text-5xl font-bold text-amber-950 mt-3">
            Order Now
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mt-5">
            Choose from our selection of handcrafted coffee, delicious
            snacks, refreshing beverages, and café merchandise.
          </p>

        </div>

        {/* ================= CATEGORY CARDS ================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">

          {/* ================= BREWS ================= */}
          <div className="bg-white rounded-3xl shadow-lg p-8 text-center flex flex-col h-full hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

            {/* Logo / Image */}
            <div className="w-24 h-24 mx-auto rounded-full bg-amber-100 overflow-hidden flex items-center justify-center shrink-0">

              <img
                src="public/Images/orders/brews.jpg"
                alt="Brews"
                className="w-full h-full object-cover"
              />

            </div>

            <h3 className="text-2xl font-bold text-amber-900 mt-6">
              Brews
            </h3>

            <p className="text-gray-600 mt-4 leading-7">
              Explore our handcrafted signature coffee, espresso,
              cold brew, latte, and other specialty drinks.
            </p>

            <button
              type="button"
              onClick={onViewCoffee}
              className="mt-auto pt-8"
            >
              <span className="inline-block px-7 py-3 bg-amber-700 text-white rounded-full font-semibold hover:bg-amber-800 transition">
                View Brews
              </span>
            </button>

          </div>


          {/* ================= BITES ================= */}
          <div className="bg-white rounded-3xl shadow-lg p-8 text-center flex flex-col h-full hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

            {/* Logo / Image */}
            <div className="w-24 h-24 mx-auto rounded-full bg-amber-100 overflow-hidden flex items-center justify-center shrink-0">

              <img
                src="public/Images/orders/bites.jpg"
                alt="Bites"
                className="w-full h-full object-cover"
              />

            </div>

            <h3 className="text-2xl font-bold text-amber-900 mt-6">
              Bites
            </h3>

            <p className="text-gray-600 mt-4 leading-7">
              Enjoy freshly prepared pastries, sandwiches, cakes,
              cookies, and other delicious snacks.
            </p>

            <button
              type="button"
              onClick={onViewSnacks}
              className="mt-auto pt-8"
            >
              <span className="inline-block px-7 py-3 bg-amber-700 text-white rounded-full font-semibold hover:bg-amber-800 transition">
                View Bites
              </span>
            </button>

          </div>


          {/* ================= NON BREW & BITES ================= */}
          <div className="bg-white rounded-3xl shadow-lg p-8 text-center flex flex-col h-full hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

            {/* Logo / Image */}
            <div className="w-24 h-24 mx-auto rounded-full bg-amber-100 overflow-hidden flex items-center justify-center shrink-0">

              <img
                src="public/Images/orders/non.jpg"
                alt="Non Brew & Bites"
                className="w-full h-full object-cover"
              />

            </div>

            <h3 className="text-2xl font-bold text-amber-900 mt-6">
              Non Brew & Bites
            </h3>

            <p className="text-gray-600 mt-4 leading-7">
              Discover refreshing teas, specialty beverages,
              chocolate drinks, juices, and other delicious
              non-brewed selections from our café.
            </p>

            <button
              type="button"
              onClick={onViewProducts}
              className="mt-auto pt-8"
            >
              <span className="inline-block px-7 py-3 bg-amber-700 text-white rounded-full font-semibold hover:bg-amber-800 transition">
                View Products
              </span>
            </button>

          </div>


          {/* ================= RETAIL MERCH ================= */}
          <div className="bg-white rounded-3xl shadow-lg p-8 text-center flex flex-col h-full hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

            {/* Logo / Image */}
            <div className="w-24 h-24 mx-auto rounded-full bg-amber-100 overflow-hidden flex items-center justify-center shrink-0">

              <img
                src="public/Images/orders/merches.jpg"
                alt="Retail & Merch"
                className="w-full h-full object-cover"
              />

            </div>

            <h3 className="text-2xl font-bold text-amber-900 mt-6">
              Retail & Merch
            </h3>

            <p className="text-gray-600 mt-4 leading-7">
              Shop our coffee beans, drinkware, brewing equipment,
              syrups, apparel, and lifestyle merchandise.
            </p>

            <button
              type="button"
              onClick={onViewRetail}
              className="mt-auto pt-8"
            >
              <span className="inline-block px-7 py-3 bg-amber-700 text-white rounded-full font-semibold hover:bg-amber-800 transition">
                View Products
              </span>
            </button>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Order;