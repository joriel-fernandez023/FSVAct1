type LoginProps = {
  onBack: () => void;
  onLoginSuccess: () => void;
};

function Login({
  onBack,
  onLoginSuccess,
}: LoginProps) {

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    localStorage.setItem("isLoggedIn", "true");

    onLoginSuccess();
  };

  return (
    <div className="min-h-screen bg-amber-50 flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">

        <div className="text-center mb-8">

          <p className="text-amber-700 font-semibold uppercase tracking-widest">
            Bit & Brew Café
          </p>

          <h1 className="text-4xl font-bold text-amber-950 mt-3">
            Welcome Back
          </h1>

          <p className="text-gray-600 mt-3">
            Login to continue ordering from our café.
          </p>

        </div>

        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email
            </label>

            <input
              type="email"
              required
              placeholder="Enter your email"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              required
              placeholder="Enter your password"
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-amber-800 text-white rounded-full font-semibold hover:bg-amber-900 transition"
          >
            Login
          </button>

        </form>

        <button
          type="button"
          onClick={onBack}
          className="w-full mt-4 py-3 border border-amber-800 text-amber-800 rounded-full font-semibold hover:bg-amber-50 transition"
        >
          ← Back
        </button>

      </div>

    </div>
  );
}

export default Login; 