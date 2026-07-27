import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import ServiceCards from './components/ServiceCards.jsx';
import About from './components/About.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import Industries from './components/Industries.jsx';
import Gallery from './components/Gallery.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <ServiceCards />
      <About />
      <WhyChooseUs />
      <Industries />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}
