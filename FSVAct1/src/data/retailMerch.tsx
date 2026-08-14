type RetailMerchProps = {
  onBack: () => void;
  onLogin: () => void;
  onOrderNow: (productName: string) => void;
  isLoggedIn: boolean;
};

function RetailMerch({
  onBack,
  onLogin,
}: RetailMerchProps) {
  const categories = [
    {
      name: "Beans",
      description:
        "Explore premium coffee beans sourced from different regions and carefully selected for exceptional flavor.",
      icon: "🫘",
      image: "public/Images/retailMerch/beans.jpg",
    },
    {
      name: "Drinkware & Accessories",
      description:
        "Discover mugs, tumblers, cups, bottles, and other Bit & Brew accessories for coffee lovers.",
      icon: "🥤",
      image: "public/Images/retailMerch/drinkware.jpg",
    },
    {
      name: "Home Brewing Equipment",
      description:
        "Upgrade your home coffee experience with quality brewing tools and equipment.",
      icon: "☕",
      image: "public/Images/retailMerch/brewing.jpg",
    },
    {
      name: "Pantry & Syrups",
      description:
        "Add more flavor to your drinks with syrups, sweeteners, sauces, and pantry essentials.",
      icon: "🍯",
      image: "public/Images/retailMerch/pantry.jpg",
    },
    {
      name: "Apparel & Lifestyle Merch",
      description:
        "Represent Bit & Brew Café with our collection of apparel and lifestyle merchandise.",
      icon: "👕",
      image: "public/Images/retailMerch/lifestyle.jpg",
    },
  ];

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
            ← Back to Order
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


      {/* ================= MAIN ================= */}
      <main className="max-w-7xl mx-auto px-6 py-16">

        {/* Heading */}
        <div className="text-center mb-14">

          <p className="text-amber-700 font-semibold uppercase tracking-widest">
            Bit & Brew Café
          </p>

          <h2 className="text-5xl font-bold text-amber-950 mt-3">
            Retail & Merch
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mt-5">
            Explore our collection of coffee beans, accessories,
            brewing equipment, pantry essentials, and lifestyle merchandise.
          </p>

        </div>


        {/* ================= CATEGORY CARDS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">

          {categories.map((category) => (

            <div
              key={category.name}
              className="bg-white rounded-3xl shadow-lg p-8 text-center flex flex-col h-full hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
            >

              {/* ================= IMAGE ================= */}
              <div className="w-24 h-24 mx-auto rounded-full bg-amber-100 overflow-hidden flex items-center justify-center shrink-0">

                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover"
                />

              </div>


              {/* Name */}
              <h3 className="text-2xl font-bold text-amber-900 mt-6">
                {category.name}
              </h3>


              {/* Description */}
              <p className="text-gray-600 mt-4 leading-7 flex-grow">
                {category.description}
              </p>


              {/* Button */}
              <button
                type="button"
                className="mt-auto pt-8"
              >
                <span className="inline-block px-7 py-3 bg-amber-700 text-white rounded-full font-semibold hover:bg-amber-800 transition">
                  View Products
                </span>
              </button>

            </div>

          ))}

        </div>

      </main>

    </div>
  );
}

export default RetailMerch;