import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Stats from "./components/Stats/Stats";
import Benefits from "./components/Benefits/Benefits";
import Curriculum from "./components/Curriculum/Curriculum";
import Pricing from "./components/Pricing/Pricing";
import FAQ from "./components/FAQ/FAQ";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Benefits />
      <Curriculum />
      <Pricing />
      <FAQ />
      <Footer />
    </>
  );
}

export default App;