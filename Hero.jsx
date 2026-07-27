import { heroBg1, heroBg2, heroBg3 } from '../assets/images.js';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__bg">
        <div className="hero__bg-img" style={{ backgroundImage: `url(${heroBg3})` }} />
        <div className="hero__bg-img" style={{ backgroundImage: `url(${heroBg2})` }} />
        <div className="hero__bg-img" style={{ backgroundImage: `url(${heroBg1})` }} />
      </div>
      <div className="hero__overlay" />
      <div className="hero__content section">
        <h1>MARUTI NANDAN ENGINEERING WORKS</h1>
        <p>Trusted partner for fabrication, machining and custom engineering solutions.</p>
      </div>
    </section>
  );
}
