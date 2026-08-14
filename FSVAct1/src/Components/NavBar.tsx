type NavbarProps = {
  onLogin: () => void;
};

function Navbar({ onLogin }: NavbarProps) {
  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <h1 className="text-2xl font-bold text-amber-900">
          Bit & Brew Café
        </h1>

        <div className="flex items-center gap-6">

          <a
            href="#home"
            className="text-gray-700 font-semibold hover:text-amber-800"
          >
            Home
          </a>

          <a
            href="#features"
            className="text-gray-700 font-semibold hover:text-amber-800"
          >
            Features
          </a>

          <a
            href="#about"
            className="text-gray-700 font-semibold hover:text-amber-800"
          >
            About
          </a>

          <a
            href="#contact"
            className="text-gray-700 font-semibold hover:text-amber-800"
          >
            Contact
          </a>

          {/* ADDED LOGIN BUTTON */}
          <button
            type="button"
            onClick={onLogin}
            className="px-5 py-2.5 bg-amber-800 text-white rounded-full font-semibold hover:bg-amber-900 transition"
          >
            Login
          </button>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;