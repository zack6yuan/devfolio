import Hero from "./components/hero";
import About from "./components/about";
import Work from "./components/work";
import Toolkit from "./components/toolkit";
import Contact from "./components/contact";
import Footer from "./components/footer";
import Effects from "./components/effects";

export default function Home() {
  return (
    <>
      <Effects />
      <main>
        <Hero />
        <About />
        <Work />
        <Toolkit />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
