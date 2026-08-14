import { useState } from "react";

type NonBrewBiteProps = {
  onBack: () => void;
  onLogin: () => void;
};

const nonBrewBite = [
  {
    name: "Matcha Latte",
    description:
      "Creamy steamed milk blended with premium matcha for a smooth, earthy, and refreshing drink.",
    price: "₱80.00",
    icon: "🍵",
    image: "public/Images/nonbrewbite/matcha.jpg",
    details:
      "A creamy and smooth matcha beverage prepared with premium matcha powder and steamed milk, creating a rich earthy flavor with a refreshing finish.",
  },

  {
    name: "Chai Tea Latte",
    description:
      "A warm and aromatic blend of black tea, spices, steamed milk, and a touch of sweetness.",
    price: "₱80.00",
    icon: "🫖",
    image: "public/Images/nonbrewbite/chaiTeaLatte.jpg",
    details:
      "A comforting combination of black tea, aromatic spices, steamed milk, and subtle sweetness, perfect for those who enjoy warm and flavorful beverages.",
  },

  {
    name: "Chamomile",
    description:
      "A calming herbal tea with gentle floral notes, perfect for a relaxing and soothing experience.",
    price: "₱80.00",
    icon: "🌼",
    image: "public/Images/nonbrewbite/chamomileTea.jpg",
    details:
      "A soothing herbal tea with delicate floral aromas and a naturally gentle flavor, making it a relaxing beverage choice.",
  },

  {
    name: "Early Grey",
    description:
      "Classic black tea infused with fragrant bergamot for a refreshing citrus aroma and elegant flavor.",
    price: "₱80.00",
    icon: "🍋",
    image: "public/Images/nonbrewbite/earlyGray.jpg",
    details:
      "A classic black tea enhanced with fragrant bergamot, producing a refreshing citrus aroma and a smooth, elegant tea flavor.",
  },

  {
    name: "Jasmine Green",
    description:
      "Delicate green tea scented with jasmine flowers, offering a light floral aroma and refreshing taste.",
    price: "₱120.00",
    icon: "🌿",
    image: "public/Images/nonbrewbite/jasmine.jpg",
    details:
      "A refreshing green tea infused with the delicate fragrance of jasmine flowers, providing a light floral character and clean finish.",
  },

  {
    name: "Peppermint",
    description:
      "Refreshing herbal tea with a cool peppermint flavor and naturally invigorating aroma.",
    price: "₱120.00",
    icon: "🌱",
    image: "public/Images/nonbrewbite/peppermint.jpg",
    details:
      "A refreshing herbal tea featuring the naturally cool and invigorating flavor of peppermint, perfect for a crisp and refreshing drink.",
  },

  {
    name: "Espresso Tonic Alternative",
    description:
      "A refreshing espresso-inspired drink combining sparkling tonic water with bright and citrusy flavors.",
    price: "₱165.00",
    icon: "🥤",
    image: "public/Images/nonbrewbite/espressoTonicAlternative.jpg",
    details:
      "A lively and refreshing beverage combining sparkling tonic water with espresso-inspired flavors and bright citrus notes.",
  },

  {
    name: "Berry-Hibiscus Fizz",
    description:
      "A vibrant sparkling beverage combining juicy berry flavors with floral hibiscus and refreshing fizz.",
    price: "₱155.00",
    icon: "🍓",
    image: "public/Images/nonbrewbite/berryHibiscusFizz.jpg",
    details:
      "A colorful sparkling beverage that combines sweet berry flavors with floral hibiscus and refreshing carbonation.",
  },

  {
    name: "Citrus Mint Spritz",
    description:
      "A refreshing sparkling drink featuring bright citrus flavors balanced with cool and aromatic mint.",
    price: "₱150.00",
    icon: "🍊",
    image: "public/Images/nonbrewbite/citrusMintSpritz.jpg",
    details:
      "A refreshing sparkling drink combining bright citrus flavors with cool aromatic mint for a crisp and invigorating taste.",
  },

  {
    name: "Artisanal Hot Chocolate",
    description:
      "Rich and velvety hot chocolate crafted with premium cocoa and finished with a creamy texture.",
    price: "₱160.00",
    icon: "🍫",
    image: "public/Images/nonbrewbite/artisanalHotChocolate.jpg",
    details:
      "A rich and velvety chocolate beverage crafted from premium cocoa, creating a smooth and comforting drink with a deep chocolate flavor.",
  },

  {
    name: "Iced Peach Oolong",
    description:
      "Refreshing oolong tea infused with sweet peach flavors and served chilled over ice.",
    price: "₱145.00",
    icon: "🍑",
    image: "public/Images/nonbrewbite/IcePeachOolong.jpg",
    details:
      "A chilled oolong tea infused with sweet peach flavors, creating a fruity, refreshing, and aromatic beverage served over ice.",
  },

  {
    name: "Lemon Passionfruit",
    description:
      "A bright and tropical beverage combining zesty lemon with sweet and tangy passionfruit.",
    price: "₱145.00",
    icon: "🍋",
    image: "public/Images/nonbrewbite/lemonPassionFruit.jpg",
    details:
      "A bright tropical beverage combining refreshing lemon with sweet and tangy passionfruit for a vibrant fruity experience.",
  },

  {
    name: "Lychee Green Tea",
    description:
      "Refreshing green tea blended with sweet lychee for a delicate floral and fruity flavor.",
    price: "₱150.00",
    icon: "🍈",
    image: "public/Images/nonbrewbite/lichee.jpg",
    details:
      "A refreshing green tea blended with sweet lychee, producing a delicate combination of fruity sweetness and subtle floral notes.",
  },

  {
    name: "Sparkling Water",
    description:
      "Crisp and refreshing carbonated water, perfect for cleansing the palate and staying refreshed.",
    price: "₱95.00",
    icon: "💧",
    image: "public/Images/nonbrewbite/Sparkling.jpg",
    details:
      "Crisp and refreshing carbonated water served chilled, providing a clean and refreshing option throughout your café experience.",
  },

  {
    name: "Kombucha",
    description:
      "Naturally fermented tea with a lightly tangy and refreshing flavor and gentle carbonation.",
    price: "₱180.00",
    icon: "🧃",
    image: "public/Images/nonbrewbite/kombucha.jpg",
    details:
      "A naturally fermented tea beverage with a lightly tangy flavor and gentle carbonation, offering a refreshing alternative to traditional drinks.",
  },

  {
    name: "Fresh Cold-Pressed Juices",
    description:
      "Freshly prepared juices made from carefully selected fruits and vegetables for a naturally vibrant drink.",
    price: "₱175.00",
    icon: "🥕",
    image: "public/Images/nonbrewbite/freshColdPressedJuices.jpg",
    details:
      "Freshly prepared cold-pressed juices made from carefully selected fruits and vegetables, offering naturally vibrant flavors and refreshing taste.",
  },
];

function NonBrewBite({
  onBack,
  onLogin,
}: NonBrewBiteProps) {

  // Keeps track of which product is expanded
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  // Stores the quantity of each product
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  // Toggle Learn More
  const toggleProduct = (name: string) => {
    setSelectedProduct(
      selectedProduct === name ? null : name
    );
  };

  // Increase quantity
  const increaseQuantity = (name: string) => {
    setQuantities((previous) => ({
      ...previous,
      [name]: (previous[name] || 1) + 1,
    }));
  };

  // Decrease quantity
  const decreaseQuantity = (name: string) => {
    setQuantities((previous) => ({
      ...previous,
      [name]: Math.max((previous[name] || 1) - 1, 1),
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


      {/* ================= MAIN CONTENT ================= */}
      <main className="max-w-7xl mx-auto px-6 py-16">

        {/* ================= PAGE HEADING ================= */}
        <div className="text-center mb-16">

          <p className="text-amber-700 font-semibold uppercase tracking-widest">
            Bit & Brew Café
          </p>

          <h2 className="text-5xl font-bold text-amber-950 mt-3">
            Non-Brewed Bites
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto mt-5">
            Discover our refreshing teas, specialty beverages, chocolate
            drinks, juices, and other handcrafted refreshments.
          </p>

        </div>


        {/* ================= PRODUCTS ================= */}
        <section>

          <div className="text-center mb-12">

            <h2 className="text-4xl font-bold text-amber-900">
              Our Beverages
            </h2>

            <p className="text-gray-600 mt-3">
              Explore refreshing and delicious alternatives to brewed coffee.
            </p>

          </div>


          {/* ================= 4 CARDS PER ROW ================= */}
          {/* items-start prevents other cards from stretching */}
          {/* ================= 4 CARDS PER ROW ================= */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">

            {nonBrewBite.map((product) => {

              const isExpanded =
                selectedProduct === product.name;

              const quantity =
                quantities[product.name] || 1;

              return (

                <div
                  key={product.name}
                  className={`
          bg-white rounded-3xl shadow-lg p-8 text-center
          transition-all duration-300
          hover:-translate-y-2 hover:shadow-2xl
          flex flex-col
          w-full
          ${isExpanded ? "h-auto" : "h-[500px]"}
          ${isExpanded ? "ring-2 ring-amber-600" : ""}
        `}
                >

                  {/* ================= IMAGE ================= */}
                  <div className="w-24 h-24 mx-auto rounded-full bg-amber-100 overflow-hidden flex items-center justify-center shrink-0">

                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />

                  </div>


                  {/* ================= PRODUCT NAME ================= */}
                  <h3 className="text-xl font-bold text-amber-900 mt-6 h-[56px] flex items-center justify-center">

                    {product.name}

                  </h3>


                  {/* ================= DESCRIPTION ================= */}
                  <p className="text-gray-600 mt-4 leading-7 h-[84px] flex items-center justify-center">

                    {product.description}

                  </p>


                  {/* ================= PRICE ================= */}
                  <div className="h-[40px] mt-4 flex items-center justify-center">

                    <p className="text-amber-700 font-bold text-lg">

                      {product.price}

                    </p>

                  </div>


                  {/* ================= LEARN MORE ================= */}
                  <div className="mt-auto pt-4">

                    <button
                      type="button"
                      onClick={() => toggleProduct(product.name)}
                      className="
              px-7 py-3
              bg-amber-700 text-white
              rounded-full font-semibold
              hover:bg-amber-800
              transition
              mx-auto
            "
                    >
                      {isExpanded ? "Show Less" : "Learn More"}
                    </button>

                  </div>


                  {/* ================= EXPANDED INFORMATION ================= */}
                  {isExpanded && (

                    <div className="mt-6 pt-5 border-t border-amber-100">

                      <h4 className="font-bold text-amber-900">
                        About this Beverage
                      </h4>


                      <p className="text-gray-600 text-sm leading-6 mt-3">
                        {product.details}
                      </p>


                      {/* ================= QUANTITY ================= */}
                      <div className="mt-5">

                        <p className="text-sm font-semibold text-gray-700 mb-2">
                          Quantity
                        </p>


                        <div className="flex items-center justify-center gap-4">

                          <button
                            type="button"
                            onClick={() =>
                              decreaseQuantity(product.name)
                            }
                            className="w-9 h-9 rounded-full bg-amber-100 text-amber-900 font-bold text-lg hover:bg-amber-200 transition"
                          >
                            −
                          </button>


                          <span className="w-8 text-center font-bold text-amber-900">
                            {quantity}
                          </span>


                          <button
                            type="button"
                            onClick={() =>
                              increaseQuantity(product.name)
                            }
                            className="w-9 h-9 rounded-full bg-amber-100 text-amber-900 font-bold text-lg hover:bg-amber-200 transition"
                          >
                            +
                          </button>

                        </div>

                      </div>


                      {/* ================= ORDER NOW ================= */}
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

export default NonBrewBite;