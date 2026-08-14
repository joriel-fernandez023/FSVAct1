import Navbar from "../Components/NavBar";
import Hero from "../Components/Hero";
import Features from "../Components/Features";
import About from "../Components/About";
import Contact from "../Components/Contact";

type HomeProps = {
  onOrder: () => void;
  onLogin: () => void;
};

function Home({ onOrder, onLogin }: HomeProps) {
  return (
    <div className="min-h-screen bg-amber-50">

      <Navbar onLogin={onLogin} />

      <Hero onOrder={onOrder} />

      <Features />

      <About />

      <Contact />

    </div>
  );
}

export default Home;