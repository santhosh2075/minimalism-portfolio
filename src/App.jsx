import { useState } from "react";
import ScrollProgress from "./components/ScrollProgress";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeaturedProject from "./components/FeaturedProject";
import Journey from "./components/Journey";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
  {!loaded ? (
    <Loader onFinish={() => setLoaded(true)} />
  ) : (
    <>
    <ScrollProgress/>
    <Navbar />
      <Hero />

      <FeaturedProject />
      <Journey/>
      <About />
      <Contact/>
      <Footer/>
    </>
  )}
</>
  );
}

export default App;