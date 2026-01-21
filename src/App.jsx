import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Projects from "./components/Projects";
import FAQ from "./components/FAQ";
import About from "./components/About";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <div className="relative min-h-screen bg-black/40">
      <Navbar />
      <Hero />
      <About />
      <Services />
      {/* <Projects /> */}
      <FAQ />
      <ContactUs />
      <Footer />
    </div>
    </>
  );
}
