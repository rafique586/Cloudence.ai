import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Solutions from "./components/Solutions";
import MultiCloud from "./components/MultiCloud";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Solutions />
        <MultiCloud />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
