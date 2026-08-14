import { useState } from "react";

import Home from "./pages/Home";
import Order from "./pages/Order";
import Login from "./Components/Login";

import CoffeeData from "./data/coffeeData";
import SnackData from "./data/snackData";
import NonBrewBite from "./data/nonBrewBite";
import RetailMerch from "./data/retailMerch";

type Page =
  | "home"
  | "order"
  | "login"
  | "coffee"
  | "snacks"
  | "nonBrew"
  | "retail";

function App() {
  /* =========================================================
     CURRENT PAGE
  ========================================================= */

  const [page, setPage] = useState<Page>("home");

  /* =========================================================
     LOGIN STATUS
  ========================================================= */

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  /* =========================================================
     GO TO LOGIN
  ========================================================= */

  const goToLogin = () => {
    setPage("login");
  };

  /* =========================================================
     LOGIN SUCCESS
  ========================================================= */

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setPage("home");
  };

  /* =========================================================
     GO TO ORDER PAGE
  ========================================================= */

  const handleOrder = () => {
    setPage("order");
  };

  /* =========================================================
     ORDER NOW FUNCTION
     
     If user is NOT logged in:
     → Go to Login page

     If user IS logged in:
     → Continue with order action
  ========================================================= */

  const handleOrderNow = () => {
    if (!isLoggedIn) {
      setPage("login");
      return;
    }

    // You can replace this later with your actual order/cart function.
    alert("You are logged in. You can now place your order.");
  };

  return (
    <>

      {/* =====================================================
          HOME
      ===================================================== */}

      {page === "home" && (
        <Home
          onOrder={handleOrder}
          onLogin={goToLogin}
        />
      )}


      {/* =====================================================
          LOGIN
      ===================================================== */}

      {page === "login" && (
        <Login
          onBack={() => setPage("home")}
          onLoginSuccess={handleLoginSuccess}
        />
      )}


      {/* =====================================================
          ORDER
      ===================================================== */}

      {page === "order" && (
        <Order
          onBack={() => setPage("home")}
          onViewCoffee={() => setPage("coffee")}
          onViewSnacks={() => setPage("snacks")}
          onViewProducts={() => setPage("nonBrew")}
          onViewRetail={() => setPage("retail")}
          onLogin={goToLogin}
        />
      )}


      {/* =====================================================
          COFFEE
      ===================================================== */}

      {page === "coffee" && (
        <CoffeeData
          onBack={() => setPage("order")}
          onLogin={goToLogin}
        />
      )}


      {/* =====================================================
          SNACKS
      ===================================================== */}

      {page === "snacks" && (
        <SnackData
          onBack={() => setPage("order")}
          onLogin={goToLogin}
        />
      )}


      {/* =====================================================
          NON-BREWED BITES
      ===================================================== */}

      {page === "nonBrew" && (
        <NonBrewBite
          onBack={() => setPage("order")}
          onLogin={goToLogin}
        />
      )}


      {/* =====================================================
          RETAIL MERCH
      ===================================================== */}

      {page === "retail" && (
        <RetailMerch
          onBack={() => setPage("order")}
          onLogin={goToLogin}
          onOrderNow={handleOrderNow}
          isLoggedIn={isLoggedIn}
        />
      )}

    </>
  );
}

export default App;