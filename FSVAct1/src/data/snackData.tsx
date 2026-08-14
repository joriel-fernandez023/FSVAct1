import { useState } from "react";

type SnackDataProps = {
  onBack: () => void;
  onLogin: () => void;
};

/* =========================================================
   SNACKS / BITES DATA
========================================================= */

const snacks = [
  {
    name: "Classic Butter Croissant",
    description:
      "A buttery, flaky French pastry baked fresh every morning.",
    price: "₱3.50",
    image: "public/Images/bites/croissant.jpg",
    details:
      "Made with premium butter and carefully layered dough, creating a crisp golden outside and soft buttery center.",
  },

  {
    name: "Almond Biscotti",
    description:
      "Crunchy Italian-style biscotti with roasted almonds.",
    price: "₱2.75",
    image: "public/Images/bites/almondBiscuit.jpg",
    details:
      "A twice-baked almond cookie that pairs perfectly with espresso, latte, or your favorite coffee.",
  },

  {
    name: "Dark Chocolate Brownie",
    description:
      "Rich and fudgy dark chocolate brownie.",
    price: "₱4.00",
    image: "public/Images/bites/brownies.jpg",
    details:
      "A rich chocolate brownie with a soft fudgy center and an intense dark chocolate flavor.",
  },

  {
    name: "Lemon-Blueberry Scone",
    description:
      "A soft scone filled with blueberries and fresh lemon.",
    price: "₱3.75",
    image: "public/Images/bites/lemonBlueberryScone.jpg",
    details:
      "Fresh blueberries combined with bright lemon flavor make this scone sweet, refreshing, and delicious.",
  },

  {
    name: "Savory Avocado & Goat Cheese Toast",
    description:
      "Creamy avocado and goat cheese served on toasted bread.",
    price: "₱6.50",
    image: "public/Images/bites/savoryAvoCheese.jpg",
    details:
      "Creamy avocado, tangy goat cheese, and toasted artisan bread create a satisfying savory snack.",
  },

  {
    name: "Cinnamon Roll",
    description:
      "Soft cinnamon roll topped with a sweet glaze.",
    price: "₱4.25",
    image: "public/Images/bites/cinnamonRoll.jpg",
    details:
      "Freshly baked dough rolled with cinnamon and brown sugar and finished with a smooth sweet glaze.",
  },

  {
    name: "Basque Burnt Cheesecake",
    description:
      "Creamy cheesecake with a beautifully caramelized top.",
    price: "₱5.50",
    image: "public/Images/bites/basqueBurnt.jpg",
    details:
      "A rich and creamy cheesecake with a deeply caramelized top and a soft, smooth center.",
  },

  {
    name: "Cardamom Bun",
    description:
      "Swedish-inspired sweet bun infused with cardamom.",
    price: "₱4.50",
    image: "public/Images/bites/cardamonBun.jpg",
    details:
      "A fragrant Scandinavian-style bun with aromatic cardamom and a lightly sweet flavor.",
  },

  {
    name: "Spinach, Feta & Sun-Dried Tomato Quiche",
    description:
      "Savory quiche filled with spinach, feta, and tomatoes.",
    price: "₱6.00",
    image: "public/Images/bites/spinachTomato.jpg",
    details:
      "A savory pastry filled with creamy egg custard, spinach, feta cheese, and sun-dried tomatoes.",
  },

  {
    name: "Assorted French Macarons",
    description:
      "Colorful French macarons with assorted flavors.",
    price: "₱5.00",
    image: "public/Images/bites/macarons.jpg",
    details:
      "A selection of delicate French macarons featuring different sweet fillings and flavors.",
  },

  {
    name: "Warm Pain au Chocolat",
    description:
      "Flaky pastry filled with rich dark chocolate.",
    price: "₱4.25",
    image: "public/Images/bites/warmPainAuChocolat.jpg",
    details:
      "A freshly warmed French pastry filled with smooth dark chocolate and baked until golden and flaky.",
  },

  {
    name: "Smoked Salmon & Cream Cheese Bagel Bite",
    description:
      "Mini bagel topped with smoked salmon and cream cheese.",
    price: "₱6.75",
    image: "public/Images/bites/smokedSalmon.jpg",
    details:
      "A savory mini bagel topped with creamy cheese and premium smoked salmon.",
  },
];

/* =========================================================
   SNACK DATA COMPONENT
========================================================= */

function SnackData({
  onBack,
  onLogin,
}: SnackDataProps) {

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
      selectedProduct === name
        ? null
        : name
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

      {/* ================= HEADER ================= */}

      <header className="bg-white shadow-sm sticky top-0 z-50">

        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

          {/* Logo */}

          <h1 className="text-2xl font-bold text-amber-900">
            Bit & Brew Café
          </h1>


          {/* Back Button */}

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


      {/* ================= MAIN CONTENT ================= */}

      <main className="max-w-7xl mx-auto px-6 py-16">

        {/* ================= PAGE HEADING ================= */}

        <div className="text-center mb-16">

          <p className="text-amber-700 font-semibold uppercase tracking-widest">
            Bit & Brew Café
          </p>

          <h2 className="text-5xl font-bold text-amber-950 mt-3">
            Bites & Treats
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mt-5">
            Enjoy our freshly prepared pastries, desserts, and
            savory snacks made to perfectly complement your coffee.
          </p>

        </div>


        {/* ================= PRODUCTS ================= */}

        <section>

          <div className="text-center mb-12">

            <h2 className="text-4xl font-bold text-amber-900">
              Our Bites
            </h2>

            <p className="text-gray-600 mt-3">
              Explore our selection of freshly prepared pastries,
              desserts, and savory treats.
            </p>

          </div>


          {/* ================= 4 CARDS PER ROW ================= */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">

            {snacks.map((snack) => {

              const isExpanded =
                selectedProduct === snack.name;

              const quantity =
                quantities[snack.name] || 1;


              return (

                <div
                  key={snack.name}
                  className={`
                    bg-white rounded-3xl shadow-lg p-8 text-center
                    transition-all duration-300
                    hover:-translate-y-2 hover:shadow-2xl
                    flex flex-col
                    w-full
                    ${isExpanded
                      ? "h-auto ring-2 ring-amber-600"
                      : "h-[500px]"
                    }
                  `}
                >

                  {/* ================= IMAGE ================= */}

                  <div className="w-24 h-24 mx-auto rounded-full bg-amber-100 overflow-hidden flex items-center justify-center shrink-0">

                    <img
                      src={snack.image}
                      alt={snack.name}
                      className="w-full h-full object-cover"
                    />

                  </div>


                  {/* ================= PRODUCT NAME ================= */}

                  <h3 className="text-xl font-bold text-amber-900 mt-6 h-[56px] flex items-center justify-center">

                    {snack.name}

                  </h3>


                  {/* ================= DESCRIPTION ================= */}

                  <p className="text-gray-600 mt-4 leading-7 h-[84px] flex items-center justify-center">

                    {snack.description}

                  </p>


                  {/* ================= PRICE ================= */}

                  <div className="h-[40px] mt-4 flex items-center justify-center shrink-0">

                    <p className="text-amber-700 font-bold text-lg">
                      {snack.price}
                    </p>

                  </div>


                  {/* ================= LEARN MORE ================= */}

                  <div
                    className={`${isExpanded
                      ? "mt-6"
                      : "mt-auto"
                      }`}
                  >

                    <button
                      type="button"
                      onClick={() =>
                        toggleProduct(snack.name)
                      }
                      className="
                        px-7 py-3
                        bg-amber-700 text-white
                        rounded-full font-semibold
                        hover:bg-amber-800
                        transition
                        mx-auto
                      "
                    >

                      {isExpanded
                        ? "Show Less"
                        : "Learn More"}

                    </button>

                  </div>


                  {/* ================= EXPANDED INFORMATION ================= */}

                  {isExpanded && (

                    <div className="w-full mt-6 pt-5 border-t border-amber-100">

                      {/* About */}

                      <h4 className="font-bold text-amber-900">

                        About this Bite

                      </h4>


                      <p className="text-gray-600 text-sm leading-6 mt-3">

                        {snack.details}

                      </p>


                      {/* ================= QUANTITY ================= */}

                      <div className="mt-5">

                        <p className="text-sm font-semibold text-gray-700 mb-2">

                          Quantity

                        </p>


                        <div className="flex items-center justify-center gap-4">

                          {/* Decrease */}

                          <button
                            type="button"
                            onClick={() =>
                              decreaseQuantity(
                                snack.name
                              )
                            }
                            className="
                              w-9 h-9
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


                          {/* Quantity Number */}

                          <span className="w-8 text-center font-bold text-amber-900">

                            {quantity}

                          </span>


                          {/* Increase */}

                          <button
                            type="button"
                            onClick={() =>
                              increaseQuantity(
                                snack.name
                              )
                            }
                            className="
                              w-9 h-9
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


                      {/* ================= ORDER NOW ================= */}

                      <button
                        type="button"
                        onClick={handleOrderNow}
                        className="w-full mt-5 px-5 py-2.5 bg-amber-900 text-white rounded-full font-semibold hover:bg-amber-950 transition"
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

export default SnackData;