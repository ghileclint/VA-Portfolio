import Navbar from "./components/Navbar/Navbar";
import Hero from "./Features/Hero/Hero";
import Services from "./Features/Services/Services";
import Tools from "./Features/Tools/Tools";
import Work from "./Features/Work/Work";
import WhyMe from "./Features/WhyMe/WhyMe";
import Certifications from "./Features/Certifications/Certifications";
import Contact from "./Features/Contact/Contact";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Tools />
        <Work />
        <WhyMe />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
