function Contact() {
  return (
    <section
      id="contact"
      className="bg-amber-950 text-white py-20"
    >

      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-4xl font-bold">
          Contact Us
        </h2>

        <p className="mt-5">
          We'd love to hear from you.
        </p>

        <div className="mt-10 grid md:grid-cols-3 gap-8">

          <div>
            <h3 className="font-bold text-xl">📍 Address</h3>
            <p>6767 Rene Baterbonia Street</p>
            <p>Brgy. Adili,</p>
            <p>Biringan City</p>
          </div>

          <div>
            <h3 className="font-bold text-xl">📞 Phone</h3>
            <p>+63 912 345 6789</p>
            <p>+63 900 676 1000</p>
            
          </div>

          <div>
            <h3 className="font-bold text-xl">✉ Email</h3>
            <p>maysalangwapa@email.com</p>
          </div>

        </div>

        <button className="mt-10 bg-amber-600 px-8 py-3 rounded-full hover:bg-amber-700 transition">
          Send Message
        </button>

      </div>

    </section>
  );
}

export default Contact;