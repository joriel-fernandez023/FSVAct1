import { useState } from "react";

type CoffeeDataProps = {
  onBack: () => void;
  onLogin: () => void;
};

/* =========================================================
   COMMON / CLASSIC COFFEE
========================================================= */

const commonCoffee = [
  {
    name: "Native Coffee",
    description:
      "Traditional Filipino coffee featuring Kapeng Barako or rich Sikwate-style coffee with a bold local character.",
    icon: "☕",
    image: "public/Images/classic_brew/nativeCoffee.jpg",
    price: "₱50.00",
    details:
      "A traditional Filipino coffee featuring the bold and rich character of Kapeng Barako or the smooth chocolate-like flavor of Sikwate-style coffee.",
  },

  {
    name: "Caffè Latte",
    description:
      "Smooth espresso combined with steamed milk and finished with a light layer of creamy foam.",
    icon: "🥛",
    image: "public/Images/classic_brew/caffèLatte.jpg",
    price: "₱145.00",
    details:
      "A smooth espresso-based beverage combined with steamed milk and topped with a light layer of creamy foam for a balanced and comforting taste.",
  },

  {
    name: "Cappuccino",
    description:
      "A balanced combination of bold espresso, steamed milk, and rich milk foam.",
    icon: "☕",
    image: "public/Images/classic_brew/cappuccino.jpg",
    price: "₱145.00",
    details:
      "A classic espresso drink made with bold espresso, steamed milk, and rich milk foam, creating a balanced combination of strong coffee and creamy texture.",
  },

  {
    name: "Caffè Americano",
    description:
      "Rich espresso combined with hot water for a smooth and satisfying coffee experience.",
    icon: "🫖",
    image: "public/Images/classic_brew/caffèAmericano.jpg",
    price: "₱120.00",
    details:
      "A simple yet flavorful coffee made by combining rich espresso with hot water, creating a smooth drink with a clean coffee flavor.",
  },

  {
    name: "Espresso Macchiato",
    description:
      "A bold shot of espresso lightly marked with a small amount of creamy milk foam.",
    icon: "🍮",
    image: "public/Images/classic_brew/espressoMacchiato.jpg",
    price: "₱125.00",
    details:
      "A bold espresso beverage lightly topped with creamy milk foam, allowing the strong espresso flavor to remain at the center.",
  },

  {
    name: "Cortado",
    description:
      "Equal parts espresso and steamed milk creating a balanced and smooth coffee.",
    icon: "☕",
    image: "public/Images/classic_brew/cortado.jpg",
    price: "₱135.00",
    details:
      "A balanced coffee made with equal parts espresso and steamed milk, resulting in a smooth texture while maintaining the character of the espresso.",
  },

  {
    name: "Caffè Mocha",
    description:
      "A delicious blend of espresso, chocolate, and steamed milk topped with creamy foam.",
    icon: "🍫",
    image: "public/Images/classic_brew/caffèMocha.jpg",
    price: "₱165.00",
    details:
      "A rich combination of espresso, chocolate, and steamed milk finished with creamy foam for a smooth and indulgent coffee experience.",
  },

  {
    name: "Classic Cold Brew",
    description:
      "Slow-steeped coffee served chilled for a naturally smooth, rich, and refreshing flavor.",
    icon: "🧊",
    image: "public/Images/classic_brew/classiccoldBrew.jpg",
    price: "₱150.00",
    details:
      "Coffee slowly steeped in cold water to create a naturally smooth and rich flavor with less bitterness, served chilled for a refreshing experience.",
  },

  {
    name: "Classic Iced Latte",
    description:
      "Chilled espresso combined with creamy milk and served over ice.",
    icon: "🥤",
    image: "public/Images/classic_brew/classicIcedLatte.jpg",
    price: "₱155.00",
    details:
      "A refreshing combination of chilled espresso and creamy milk served over ice, creating a smooth and refreshing coffee beverage.",
  },

  {
    name: "Vietnamese Salted Coffee",
    description:
      "A strong dark-roast coffee brewed mixed with sweetened condensed milk, and poured over ice.",
    icon: "☕",
    image: "public/Images/classic_brew/vietnameseSaltCoffee.jpg",
    price: "₱150.00",
    details:
      "A strong Vietnamese-inspired coffee combining dark-roast coffee with sweetened condensed milk and served over ice for a rich and refreshing drink.",
  },

  {
    name: "Matcha",
    description:
      "Carefully brewed green tea that highlights the unique aroma, flavor, and character of the leaves.",
    icon: "🍵",
    image: "public/Images/classic_brew/matcha.jpg",
    price: "₱165.00",
    details:
      "A carefully prepared matcha beverage highlighting the distinctive aroma, earthy flavor, and smooth character of premium green tea leaves.",
  },

  {
    name: "Affogato",
    description:
      "A scoop of creamy vanilla ice cream or gelato topped with a shot of hot espresso.",
    icon: "🍨",
    image: "public/Images/classic_brew/affogato.jpg",
    price: "₱160.00",
    details:
      "A simple Italian-inspired dessert beverage featuring creamy vanilla ice cream or gelato topped with a shot of hot espresso.",
  },
];

/* =========================================================
   FEATURED / SIGNATURE COFFEE
========================================================= */

const featuredCoffee = [
  {
    name: "Smoked Vanilla Cold Brew",
    description:
      "Smooth cold brew infused with smoked vanilla for a rich and refreshing flavor.",
    icon: "🥤",
    image: "public/Images/speciality_brew/smokeVanillaColdBrew.jpg",
    price: "₱175.00",
    details:
      "A smooth cold brew infused with smoked vanilla, creating a rich coffee flavor with a subtle smoky sweetness and refreshing finish.",
  },

  {
    name: "Pistachio Honey Oat Latte",
    description:
      "Creamy oat milk latte blended with roasted pistachio and natural honey.",
    icon: "🌰",
    image: "public/Images/speciality_brew/pistachioHoneyOatLatte.jpg",
    price: "₱195.00",
    details:
      "A creamy oat milk latte blended with roasted pistachio and natural honey for a nutty, smooth, and naturally sweet flavor.",
  },

  {
    name: "Cardamom & Brown Sugar Cortado",
    description:
      "Bold espresso balanced with steamed milk, cardamom, and brown sugar.",
    icon: "☕",
    image: "public/Images/speciality_brew/cardamomBrownSugarCortado.jpg",
    price: "₱160.00",
    details:
      "A bold cortado combining espresso and steamed milk with aromatic cardamom and brown sugar for a warm and flavorful finish.",
  },

  {
    name: "Iced Salted Caramel Cloud Macchiato",
    description:
      "Refreshing iced espresso topped with fluffy salted caramel cold foam.",
    icon: "🧋",
    image:
      "public/Images/speciality_brew/icedSaltedCaramelCloudMacchiato.jpg",
    price: "₱185.00",
    details:
      "A refreshing iced espresso topped with fluffy salted caramel cold foam, combining bold coffee flavors with creamy sweetness.",
  },

  {
    name: "Spiced Spelt Mocha",
    description:
      "A comforting mocha with spelt milk, chocolate, and warm seasonal spices.",
    icon: "🍫",
    image: "public/Images/speciality_brew/spicedSpeltMocha.jpg",
    price: "₱180.00",
    details:
      "A comforting mocha combining spelt milk, chocolate, and warm seasonal spices for a rich and aromatic specialty coffee.",
  },

  {
    name: "Citrus & Tonic Espresso Flash",
    description:
      "A sparkling combination of espresso, tonic water, and fresh citrus notes.",
    icon: "🍊",
    image:
      "public/Images/speciality_brew/citrusTonicEspressoFlash.jpg",
    price: "₱170.00",
    details:
      "A sparkling espresso beverage combining tonic water with fresh citrus notes for a bright, refreshing, and slightly bitter flavor.",
  },

  {
    name: "Maple Pecan Praline Latte",
    description:
      "Sweet maple syrup blended with roasted pecan and creamy espresso.",
    icon: "🍁",
    image: "public/Images/speciality_brew/maplePecanPralineLatte.jpg",
    price: "₱190.00",
    details:
      "A creamy espresso latte blended with sweet maple syrup and roasted pecan flavors, creating a rich praline-inspired beverage.",
  },

  {
    name: "Lavender Honey Chamomile Cold Foam Espresso",
    description:
      "Espresso topped with fragrant lavender, honey, chamomile, and silky cold foam.",
    icon: "🌸",
    image:
      "public/Images/speciality_brew/lavenderHoneyChamomileColdFoamEspresso.jpg",
    price: "₱185.00",
    details:
      "A specialty espresso topped with fragrant lavender, honey, chamomile, and silky cold foam for a floral, creamy, and aromatic experience.",
  },
];

/* =========================================================
   COFFEE DATA COMPONENT
========================================================= */

function CoffeeData({ onBack, onLogin }: CoffeeDataProps) {
  /* =========================================================
     SELECTED PRODUCT
  ========================================================= */

  const [selectedProduct, setSelectedProduct] =
    useState<string | null>(null);

  /* =========================================================
     QUANTITY
  ========================================================= */

  const [quantities, setQuantities] =
    useState<Record<string, number>>({});

  /* =========================================================
     TOGGLE LEARN MORE
  ========================================================= */

  const toggleProduct = (name: string) => {
    setSelectedProduct(
      selectedProduct === name ? null : name
    );
  };

  /* =========================================================
     INCREASE QUANTITY
  ========================================================= */

  const increaseQuantity = (name: string) => {
    setQuantities((previous) => ({
      ...previous,
      [name]: (previous[name] || 1) + 1,
    }));
  };

  /* =========================================================
     DECREASE QUANTITY
  ========================================================= */

  const decreaseQuantity = (name: string) => {
    setQuantities((previous) => ({
      ...previous,
      [name]: Math.max(
        (previous[name] || 1) - 1,
        1
      ),
    }));
  };

  /* =========================================================
     SMOOTH SCROLL
  ========================================================= */

  const scrollToSection = (sectionId: string) => {
    const section =
      document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleOrderNow = () => {
    const isLoggedIn =
      localStorage.getItem("isLoggedIn") === "true";

    if (!isLoggedIn) {
      onLogin();
      return;
    }

    alert("Order added successfully!");
  };

  return (
    <div className="min-h-screen bg-amber-50">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <header className="bg-white shadow-sm sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-6 py-4">

          <div className="flex items-center justify-between">

            {/* LOGO */}

            <h1 className="text-2xl font-bold text-amber-900">
              Bit & Brew Café
            </h1>

            {/* NAVIGATION */}

            <div className="flex items-center gap-4">

              {/* CLASSIC COFFEE */}

              <button
                type="button"
                onClick={() =>
                  scrollToSection("common-coffee")
                }
                className="px-5 py-2.5 text-amber-800 font-semibold rounded-full hover:bg-amber-100 transition duration-300"
              >
                Classic Brewed Coffee
              </button>

              {/* FEATURED COFFEE */}

              <button
                type="button"
                onClick={() =>
                  scrollToSection("featured-coffee")
                }
                className="px-5 py-2.5 text-amber-800 font-semibold rounded-full hover:bg-amber-100 transition duration-300"
              >
                Featured Coffee
              </button>

              {/* BACK */}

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

          </div>

        </div>

      </header>


      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <main className="max-w-7xl mx-auto px-6 py-16">

        {/* ===================================================
            PAGE HEADING
        =================================================== */}

        <div className="text-center mb-16">

          <p className="text-amber-700 font-semibold uppercase tracking-widest">
            Bit & Brew Café
          </p>

          <h2 className="text-5xl font-bold text-amber-950 mt-3">
            Our Coffee
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mt-5">
            Explore our selection of traditional favorites and
            handcrafted specialty coffee creations.
          </p>

        </div>


        {/* =====================================================
            CLASSIC COFFEE
        ===================================================== */}

        <section
          id="common-coffee"
          className="scroll-mt-32 mb-24"
        >

          {/* SECTION HEADER */}

          <div className="text-center mb-12">

            <h2 className="text-4xl font-bold text-amber-900">
              CLASSIC BREWED COFFEE
            </h2>

            <p className="text-gray-600 mt-3">
              Enjoy classic coffee favorites prepared fresh by
              our baristas.
            </p>

          </div>


          {/* PRODUCT GRID */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">

            {commonCoffee.map((coffee) => {

              const isExpanded =
                selectedProduct === coffee.name;

              const quantity =
                quantities[coffee.name] || 1;

              return (

                <div
                  key={coffee.name}
                  className={`
                    bg-white
                    rounded-3xl
                    shadow-lg
                    p-8
                    text-center
                    transition-all
                    duration-300
                    hover:-translate-y-2
                    hover:shadow-2xl
                    flex
                    flex-col
                    items-center
                    w-full
                    ${isExpanded
                      ? "h-auto ring-2 ring-amber-600"
                      : "h-[500px]"
                    }
                  `}
                >

                  {/* IMAGE */}

                  <div className="w-24 h-24 rounded-full bg-amber-100 overflow-hidden flex items-center justify-center shrink-0">

                    {coffee.image ? (

                      <img
                        src={coffee.image}
                        alt={coffee.name}
                        className="w-full h-full object-cover"
                      />

                    ) : (

                      <span className="text-5xl">
                        {coffee.icon}
                      </span>

                    )}

                  </div>


                  {/* NAME */}

                  <h3 className="text-xl font-bold text-amber-900 mt-6 h-[56px] flex items-center justify-center">

                    {coffee.name}

                  </h3>


                  {/* DESCRIPTION */}

                  <p className="text-gray-600 mt-4 leading-7 h-[84px] flex items-center justify-center">

                    {coffee.description}

                  </p>


                  {/* PRICE */}

                  <div className="h-[40px] mt-4 flex items-center justify-center">

                    <p className="text-amber-700 font-bold text-lg">

                      {coffee.price}

                    </p>

                  </div>


                  {/* LEARN MORE */}

                  <div
                    className={`w-full flex justify-center ${isExpanded
                      ? "mt-4"
                      : "mt-auto"
                      }`}
                  >

                    <button
                      type="button"
                      onClick={() =>
                        toggleProduct(coffee.name)
                      }
                      className="
                        px-7
                        py-3
                        bg-amber-700
                        text-white
                        rounded-full
                        font-semibold
                        hover:bg-amber-800
                        transition
                      "
                    >
                      {isExpanded
                        ? "Show Less"
                        : "Learn More"}
                    </button>

                  </div>


                  {/* EXPANDED CONTENT */}

                  {isExpanded && (

                    <div className="w-full mt-6 pt-5 border-t border-amber-100">

                      {/* DETAILS TITLE */}

                      <h4 className="font-bold text-amber-900">
                        About this Coffee
                      </h4>


                      {/* DETAILS */}

                      <p className="text-gray-600 text-sm leading-6 mt-3">

                        {coffee.description}

                      </p>


                      {/* QUANTITY */}

                      <div className="mt-5">

                        <p className="text-sm font-semibold text-gray-700 mb-2">
                          Quantity
                        </p>


                        <div className="flex items-center justify-center gap-4">

                          {/* DECREASE */}

                          <button
                            type="button"
                            onClick={() =>
                              decreaseQuantity(
                                coffee.name
                              )
                            }
                            className="
                              w-9
                              h-9
                              rounded-full
                              bg-amber-100
                              text-amber-900
                              font-bold
                              text-lg
                              hover:bg-amber-200
                              transition
                            "
                          >
                            −
                          </button>


                          {/* QUANTITY NUMBER */}

                          <span className="w-8 text-center font-bold text-amber-900">

                            {quantity}

                          </span>


                          {/* INCREASE */}

                          <button
                            type="button"
                            onClick={() =>
                              increaseQuantity(
                                coffee.name
                              )
                            }
                            className="
                              w-9
                              h-9
                              rounded-full
                              bg-amber-100
                              text-amber-900
                              font-bold
                              text-lg
                              hover:bg-amber-200
                              transition
                            "
                          >
                            +
                          </button>

                        </div>

                      </div>


                      {/* ORDER NOW */}

                      <button
                        type="button"
                        onClick={handleOrderNow}
                        className="w-full mt-5 px-5 py-3 bg-amber-900 text-white rounded-full font-semibold hover:bg-amber-950 transition"
                      >
                        Order Now
                      </button>

                    </div>

                  )}

                </div>

              );

            })}

          </div>

        </section>


        {/* =====================================================
            FEATURED COFFEE
        ===================================================== */}

        <section
          id="featured-coffee"
          className="scroll-mt-32"
        >

          {/* SECTION HEADER */}

          <div className="text-center mb-12">

            <p className="text-amber-700 font-semibold uppercase tracking-widest">
              Our Signature Collection
            </p>

            <h2 className="text-4xl font-bold text-amber-900 mt-3">
              SIGNATURE COFFEE
            </h2>

            <p className="text-gray-600 mt-3">
              Discover our unique handcrafted drinks made with
              premium ingredients and creative flavors.
            </p>

          </div>


          {/* PRODUCT GRID */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">

            {featuredCoffee.map((coffee) => {

              const isExpanded =
                selectedProduct === coffee.name;

              const quantity =
                quantities[coffee.name] || 1;

              return (

                <div
                  key={coffee.name}
                  className={`
                    bg-white
                    rounded-3xl
                    shadow-lg
                    p-8
                    text-center
                    transition-all
                    duration-300
                    hover:-translate-y-2
                    hover:shadow-2xl
                    flex
                    flex-col
                    items-center
                    w-full
                    ${isExpanded
                      ? "h-auto ring-2 ring-amber-600"
                      : "h-[500px]"
                    }
                  `}
                >

                  {/* IMAGE */}

                  <div className="w-24 h-24 rounded-full bg-amber-100 overflow-hidden flex items-center justify-center shrink-0">

                    {coffee.image ? (

                      <img
                        src={coffee.image}
                        alt={coffee.name}
                        className="w-full h-full object-cover"
                      />

                    ) : (

                      <span className="text-5xl">
                        {coffee.icon}
                      </span>

                    )}

                  </div>


                  {/* NAME */}

                  <h3 className="text-xl font-bold text-amber-900 mt-6 h-[56px] flex items-center justify-center">

                    {coffee.name}

                  </h3>


                  {/* DESCRIPTION */}

                  <p className="text-gray-600 mt-4 leading-7 h-[84px] flex items-center justify-center">

                    {coffee.description}

                  </p>


                  {/* PRICE */}

                  <div className="h-[40px] mt-4 flex items-center justify-center">

                    <p className="text-amber-700 font-bold text-lg">

                      {coffee.price}

                    </p>

                  </div>


                  {/* LEARN MORE */}

                  <div
                    className={`w-full flex justify-center ${isExpanded
                      ? "mt-4"
                      : "mt-auto"
                      }`}
                  >

                    <button
                      type="button"
                      onClick={() =>
                        toggleProduct(coffee.name)
                      }
                      className="
                        px-7
                        py-3
                        bg-amber-700
                        text-white
                        rounded-full
                        font-semibold
                        hover:bg-amber-800
                        transition
                      "
                    >
                      {isExpanded
                        ? "Show Less"
                        : "Learn More"}
                    </button>

                  </div>


                  {/* EXPANDED CONTENT */}

                  {isExpanded && (

                    <div className="w-full mt-6 pt-5 border-t border-amber-100">

                      {/* DETAILS TITLE */}

                      <h4 className="font-bold text-amber-900">
                        About this Coffee
                      </h4>


                      {/* DETAILS */}

                      <p className="text-gray-600 text-sm leading-6 mt-3">

                        {coffee.description}

                      </p>


                      {/* QUANTITY */}

                      <div className="mt-5">

                        <p className="text-sm font-semibold text-gray-700 mb-2">
                          Quantity
                        </p>


                        <div className="flex items-center justify-center gap-4">

                          {/* DECREASE */}

                          <button
                            type="button"
                            onClick={() =>
                              decreaseQuantity(
                                coffee.name
                              )
                            }
                            className="
                              w-9
                              h-9
                              rounded-full
                              bg-amber-100
                              text-amber-900
                              font-bold
                              text-lg
                              hover:bg-amber-200
                              transition
                            "
                          >
                            −
                          </button>


                          {/* QUANTITY NUMBER */}

                          <span className="w-8 text-center font-bold text-amber-900">

                            {quantity}

                          </span>


                          {/* INCREASE */}

                          <button
                            type="button"
                            onClick={() =>
                              increaseQuantity(
                                coffee.name
                              )
                            }
                            className="
                              w-9
                              h-9
                              rounded-full
                              bg-amber-100
                              text-amber-900
                              font-bold
                              text-lg
                              hover:bg-amber-200
                              transition
                            "
                          >
                            +
                          </button>

                        </div>

                      </div>


                      {/* ORDER NOW */}

                      <button
                        type="button"
                        onClick={handleOrderNow}
                        className="w-full mt-5 px-5 py-3 bg-amber-900 text-white rounded-full font-semibold hover:bg-amber-950 transition"
                      >
                        Order Now
                      </button>

                    </div>

                  )}

                </div>

              );

            })}

          </div>

        </section>

      </main>

    </div>
  );
}

export default CoffeeData;