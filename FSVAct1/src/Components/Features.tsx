const coffee = [
  {
    name: "Smoked Vanilla Cold Brew",
    description:
      "Smooth cold brew infused with smoked vanilla for a rich and refreshing flavor.",
    icon: "🥤",
    image: "/Images/speciality_brew/smokeVanillaColdBrew.jpg",
  },
  {
    name: "Pistachio Honey Oat Latte",
    description:
      "Creamy oat milk latte blended with roasted pistachio and natural honey.",
    icon: "🌰",
    image: "/Images/speciality_brew/pistachioHoneyOatLatte.jpg",
  },
  {
    name: "Cardamom & Brown Sugar Cortado",
    description:
      "Bold espresso balanced with steamed milk, cardamom, and brown sugar.",
    icon: "☕",
    image: "/Images/speciality_brew/cardamomBrownSugarCortado.jpg",
  },
  {
    name: "Iced Salted Caramel Cloud Macchiato",
    description:
      "Refreshing iced espresso topped with fluffy salted caramel cold foam.",
    icon: "🧋",
    image: "/Images/speciality_brew/icedSaltedCaramelCloudMacchiato.jpg",
  },
  {
    name: "Spiced Spelt Mocha",
    description:
      "A comforting mocha with spelt milk, chocolate, and warm seasonal spices.",
    icon: "🍫",
    image: "/Images/speciality_brew/spicedSpeltMocha.jpg",
  },
  {
    name: "Citrus & Tonic Espresso Flash",
    description:
      "A sparkling combination of espresso, tonic water, and fresh citrus notes.",
    icon: "🍊",
    image: "/Images/speciality_brew/citrusTonicEspressoFlash.jpg",
  },
  {
    name: "Maple Pecan Praline Latte",
    description:
      "Sweet maple syrup blended with roasted pecan and creamy espresso.",
    icon: "🍁",
    image: "/Images/speciality_brew/maplePecanPralineLatte.jpg",
  },
  {
    name: "Lavender Honey Chamomile Cold Foam Espresso",
    description:
      "Espresso topped with fragrant lavender, honey, chamomile, and silky cold foam.",
    icon: "🌸",
    image: "/Images/speciality_brew/lavenderHoneyChamomileColdFoamEspresso.jpg",
  },
];

function Features() {
  return (
    <section id="features" className="py-20 bg-stone-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-5xl font-bold text-center text-amber-900">
          Featured Coffee
        </h2>

        <p className="text-center text-gray-600 mt-4 mb-14">
          Discover our handcrafted signature drinks made with premium ingredients.
        </p>

        {/* Coffee Cards */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 items-stretch">

          {coffee.map((item) => (

            <div
              key={item.name}
              className="bg-white rounded-2xl shadow-lg p-8
                         hover:-translate-y-3 hover:shadow-2xl
                         transition-all duration-300
                         flex flex-col
                         h-[500px]
                         text-center"
            >

              {/* ================= IMAGE ================= */}
              <div className="w-20 h-20 mx-auto rounded-full bg-amber-100 overflow-hidden flex items-center justify-center">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />

              </div>

              {/* Coffee Name */}
              <h3 className="mt-6 text-2xl font-bold text-amber-900 min-h-[80px]">
                {item.name}
              </h3>

              {/* Description */}
              <p className="mt-4 text-gray-600 text-sm leading-7 min-h-[120px]">
                {item.description}
              </p>

              {/* Button */}
              <div className="mt-auto pt-8">
                <button className="w-full py-3 bg-amber-700 text-white rounded-full hover:bg-amber-800 transition duration-300">
                  Learn More
                </button>
              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}

export default Features;