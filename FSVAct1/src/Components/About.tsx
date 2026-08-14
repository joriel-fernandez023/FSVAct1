function About() {
  return (
    <section
      id="about"
      className="py-20 bg-amber-900 text-white"
    >
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* ================= IMAGE ================= */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80"
            alt="Coffee"
            className="w-full rounded-2xl shadow-xl"
          />
        </div>

        {/* ================= CONTENT ================= */}
        <div>
          <h2 className="text-5xl font-bold mb-6">
            Why Choose Us?
          </h2>

          <p className="text-lg leading-8">
            We serve premium-quality coffee made from freshly roasted beans.
            Our skilled baristas craft every cup with passion, delivering
            a cozy café experience that keeps customers coming back.
          </p>

          <button
            type="button"
            className="mt-8 bg-white text-amber-900 px-8 py-3 rounded-full hover:bg-gray-200 transition"
          >
            Read More
          </button>
        </div>

      </div>
    </section>
  );
}

export default About;