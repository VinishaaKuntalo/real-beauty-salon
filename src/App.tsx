import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { Services } from "./components/sections/Services";
import { CurlyHair } from "./components/sections/CurlyHair";
import { WhyChooseUs } from "./components/sections/WhyChooseUs";
import { Gallery } from "./components/sections/Gallery";
import { Testimonials } from "./components/sections/Testimonials";
import { About } from "./components/sections/About";
import { LocationContact } from "./components/sections/LocationContact";

function App() {
  return (
    <div className="font-sans text-espresso">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <CurlyHair />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <About />
        <LocationContact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
